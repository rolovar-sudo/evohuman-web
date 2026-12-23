<?php
// Coach de hábitos: junta las reglas, el catálogo y los datos de la persona, y pregunta a Claude.
// No guarda la conversación: la guarda la propia persona en su espacio de Firestore.
require __DIR__ . '/comun.php';
$in = entrada();
$cfg = configuracion();
$yo = sesion($cfg, $in['token'] ?? null);
if (strlen((string)($cfg['anthropic_key'] ?? '')) < 20) fallo(503, 'El coach todavía no está activo.');

$corta = fn($t, int $n) => mb_substr(trim((string)$t), 0, $n);
$turnos = [];
foreach (array_slice(is_array($in['turnos'] ?? null) ? $in['turnos'] : [], -9) as $t) {
    if (is_array($t) && is_string($t['texto'] ?? null)) $turnos[] = [($t['de'] ?? '') === 'yo' ? 'Persona' : 'Coach', $corta($t['texto'], 2500)];
}
$ultimo = array_pop($turnos);
if (!$ultimo || $ultimo[0] !== 'Persona' || $ultimo[1] === '') fallo(400, 'Escribe tu pregunta.');
$datos = json_encode(is_array($in['datos'] ?? null) ? $in['datos'] : new stdClass(), JSON_UNESCAPED_UNICODE);
if (strlen($datos) > 12000) fallo(413, 'Hay demasiados datos en esta pregunta.');

$base = json_decode((string)@file_get_contents($cfg['carpeta'] . '/evohuman-protocolos.json'), true);
$reglas = @file_get_contents(__DIR__ . '/coach.txt');
if (!$base || !$reglas) fallo(503, 'El coach todavía no está activo.');

$lleno = toma_cupos($cfg, ['p:' . hash('sha256', $yo['uid']) => (int)($cfg['tope_persona'] ?? 20), 'todos' => (int)($cfg['tope_dia'] ?? 200)]);
if ($lleno === 'fallo') fallo(503, 'El coach no está disponible ahora. Prueba en unos minutos.');
if ($lleno !== null) fallo(429, $lleno === 'todos' ? 'El coach llegó a su límite de hoy. Vuelve mañana.' : 'Llegaste al máximo de mensajes de hoy. Vuelve mañana.');

const PILARES = ['Liderazgo', 'Propósito, claridad y confianza', 'Diseño del trabajo', 'Conexión humana', 'Entorno e infraestructura', 'Cambio con sentido humano', 'Integración humano-IA', 'La persona'];
$catalogo = [];
foreach ($base['nodos'] as $i => $n) {
    $une = [];
    foreach ($base['lazos'] as $l) if (count($une) < 4 && ($l['a'] === $i || $l['b'] === $i)) $une[] = $base['nodos'][$l['a'] === $i ? $l['b'] : $l['a']]['n'];
    $catalogo[] = implode(' | ', array_filter([$n['id'], $n['n'], PILARES[$n['g']], $n['h'], 'evidencia: ' . ($n['e'] ?: 'sin revisar'), $n['c'] ? 'cuidado: ' . $n['c'] : '', 'se une con: ' . implode(', ', $une)]));
}
$previo = implode("\n", array_map(fn($t) => "$t[0]: $t[1]", $turnos)) ?: '(empieza ahora)';
$peticion = [
    'model' => $cfg['modelo'] ?? 'claude-opus-5-6',
    'max_tokens' => 4000,
    'system' => [['type' => 'text', 'text' => $reglas . "\n\nCATÁLOGO\n" . implode("\n", $catalogo), 'cache_control' => ['type' => 'ephemeral']]],
    'messages' => [['role' => 'user', 'content' => "DATOS\n$datos\n\nCONVERSACIÓN HASTA AHORA\n$previo\n\nMENSAJE DE LA PERSONA\n$ultimo[1]"]],
    'output_config' => ['effort' => 'low', 'format' => ['type' => 'json_schema', 'schema' => [
        'type' => 'object', 'additionalProperties' => false, 'required' => ['respuesta', 'proponer'],
        'properties' => ['respuesta' => ['type' => 'string'], 'proponer' => ['type' => 'array', 'items' => ['type' => 'string']]],
    ]]],
    'fallbacks' => 'default',
];
$ch = curl_init($cfg['api'] ?? 'https://api.anthropic.com/v1/messages');
curl_setopt_array($ch, [
    CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 75,
    CURLOPT_HTTPHEADER => ['content-type: application/json', 'x-api-key: ' . $cfg['anthropic_key'], 'anthropic-version: 2026-10-21', 'anthropic-beta: server-side-fallback-2026-07-01'],
    CURLOPT_POSTFIELDS => json_encode($peticion, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE),
]);
$crudo = curl_exec($ch);
$codigo = curl_getinfo($ch, CURLINFO_HTTP_CODE);
if ($codigo !== 200) { // al registro va el tipo de error, nunca lo que escribió la persona
    error_log('EvoHuman coach: ' . $codigo . ' ' . (json_decode((string)$crudo, true)['error']['type'] ?? curl_error($ch)));
    fallo($codigo === 429 || $codigo === 529 ? 429 : 502, 'El coach no pudo responder. Prueba en unos minutos.');
}
$r = json_decode((string)$crudo, true);
if (($r['stop_reason'] ?? '') === 'refusal') {
    echo json_encode(['respuesta' => 'Con esto no puedo ayudarte. Si tú u otra persona está en peligro, llama ahora al número de emergencias de tu país o a alguien de confianza.', 'proponer' => []], JSON_UNESCAPED_UNICODE);
    exit;
}
$texto = '';
foreach ($r['content'] ?? [] as $b) if (($b['type'] ?? '') === 'text') $texto .= $b['text'];
$sal = ($r['stop_reason'] ?? '') === 'end_turn' ? json_decode($texto, true) : null;
if (!is_array($sal) || !is_string($sal['respuesta'] ?? null)) fallo(502, 'El coach no pudo responder. Vuelve a intentarlo.');
$ids = array_column($base['nodos'], 'id');
$proponer = array_values(array_slice(array_filter((array)($sal['proponer'] ?? []), fn($i) => in_array($i, $ids, true)), 0, 3));
echo json_encode(['respuesta' => $sal['respuesta'], 'proponer' => $proponer], JSON_UNESCAPED_UNICODE);
