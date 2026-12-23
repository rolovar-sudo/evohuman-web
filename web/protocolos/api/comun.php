<?php
// Lo que comparten contenido.php y coach.php: configuración privada, sesión de Firebase y topes de uso.
// La configuración vive FUERA de la carpeta pública: /home/<usuario-cpanel>/privado/evohuman.php (ver INSTALAR.md).
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'comun.php') { http_response_code(404); exit; }
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function fallo(int $codigo, string $mensaje): void {
    http_response_code($codigo);
    echo json_encode(['error' => $mensaje], JSON_UNESCAPED_UNICODE);
    exit;
}

function configuracion(): array {
    $dir = __DIR__;
    for ($i = 0; $i < 6; $i++) {
        $dir = dirname($dir);
        if (is_readable("$dir/privado/evohuman.php")) {
            $c = include "$dir/privado/evohuman.php";
            if (is_array($c) && !empty($c['proyecto'])) { $c['carpeta'] = "$dir/privado"; return $c; }
        }
    }
    error_log('EvoHuman: falta privado/evohuman.php');
    fallo(503, 'La plataforma todavía no está activa.');
}

function entrada(): array {
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fallo(405, 'Petición no válida.');
    $crudo = (string)file_get_contents('php://input', false, null, 0, 60001);
    if (strlen($crudo) > 60000) fallo(413, 'El mensaje es demasiado largo.');
    $in = json_decode($crudo, true);
    if (!is_array($in)) fallo(400, 'Petición no válida.');
    return $in;
}

function b64u(string $s): string {
    return (string)base64_decode(strtr($s, '-_', '+/') . str_repeat('=', (4 - strlen($s) % 4) % 4));
}

/** Comprueba el token de Firebase (RS256, certificados públicos de Google) y devuelve uid y correo. */
function sesion(array $cfg, $token): array {
    $mal = fn() => fallo(401, 'Tu sesión venció. Recarga la página y entra de nuevo.');
    $p = is_string($token) ? explode('.', $token) : [];
    if (count($p) !== 3) $mal();
    $h = json_decode(b64u($p[0]), true);
    $c = json_decode(b64u($p[1]), true);
    if (!is_array($h) || !is_array($c) || ($h['alg'] ?? '') !== 'RS256' || !is_string($h['kid'] ?? null)) $mal();
    $cache = $cfg['carpeta'] . '/evohuman-certs.json';
    $certs = is_readable($cache) && filemtime($cache) > time() - 3600 ? json_decode((string)file_get_contents($cache), true) : null;
    if (empty($certs[$h['kid']])) {
        $ch = curl_init('https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com');
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10]);
        $crudo = curl_exec($ch);
        $certs = curl_getinfo($ch, CURLINFO_HTTP_CODE) === 200 ? json_decode((string)$crudo, true) : null;
        if ($certs) @file_put_contents($cache, $crudo, LOCK_EX);
    }
    if (empty($certs[$h['kid']])) $mal();
    $ahora = time();
    if (openssl_verify("$p[0].$p[1]", b64u($p[2]), $certs[$h['kid']], OPENSSL_ALGO_SHA256) !== 1
        || ($c['aud'] ?? '') !== $cfg['proyecto']
        || ($c['iss'] ?? '') !== 'https://securetoken.google.com/' . $cfg['proyecto']
        || ($c['exp'] ?? 0) < $ahora || ($c['iat'] ?? PHP_INT_MAX) > $ahora + 60
        || !is_string($c['sub'] ?? null) || $c['sub'] === '') $mal();
    if (($c['email_verified'] ?? false) !== true) fallo(403, 'Confirma tu correo antes de entrar.');
    $correo = strtolower((string)($c['email'] ?? ''));
    $invitados = array_map('strtolower', $cfg['invitados'] ?? []);
    if ($invitados && !in_array($correo, $invitados, true)) fallo(403, 'Tu cuenta está creada, pero por ahora es un piloto con invitación. Te avisaremos cuando abra.');
    return ['uid' => $c['sub'], 'correo' => $correo];
}

/** Suma un uso a cada contador si ninguno llegó a su tope. Devuelve el nombre del que lo impide, o null. Si no puede contar, no deja pasar. */
function toma_cupos(array $cfg, array $topes): ?string {
    $f = @fopen($cfg['carpeta'] . '/evohuman-cupos.json', 'c+');
    if (!$f || !flock($f, LOCK_EX)) return 'fallo';
    $hoy = gmdate('Y-m-d');
    $d = json_decode((string)stream_get_contents($f), true);
    if (!is_array($d) || ($d['dia'] ?? '') !== $hoy) $d = ['dia' => $hoy, 'n' => []];
    $lleno = null;
    foreach ($topes as $k => $t) if (($d['n'][$k] ?? 0) >= $t) { $lleno = $k; break; }
    if ($lleno === null) {
        foreach ($topes as $k => $t) $d['n'][$k] = ($d['n'][$k] ?? 0) + 1;
        rewind($f); ftruncate($f, 0);
        if (fwrite($f, json_encode($d)) === false) $lleno = 'fallo';
        fflush($f);
    }
    flock($f, LOCK_UN); fclose($f);
    return $lleno;
}

/**
 * Lee los protocolos privados. Los archivos anteriores al 23-dic-2026 tienen siete pilares (7 = La persona):
 * aquí se pasan a ocho, en el orden del modelo (5 = Salud y vitalidad, 8 = La persona), sin tener que volver a subir el archivo.
 */
function protocolos(array $cfg): ?array {
    $d = json_decode((string)@file_get_contents($cfg['carpeta'] . '/evohuman-protocolos.json'), true);
    if (!is_array($d) || empty($d['nodos'])) return null;
    if (($d['pilares'] ?? 7) < 8) {
        $salud = ['caminar', 'fuerza', 'cardio', 'movilidad', 'horario', 'cafeina', 'ventana', 'alcohol', 'reales', 'agua', 'verduras', 'proteina', 'grasas', 'fermentados', 'pescado'];
        foreach ($d['nodos'] as &$n) $n['g'] = in_array($n['id'], $salud, true) ? 5 : ($n['g'] >= 5 ? $n['g'] + 1 : $n['g']);
        unset($n);
        $d['pilares'] = 8;
    }
    return $d;
}
