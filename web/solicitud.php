<?php
// Recibe el formulario de contacto de index.html y la lista de espera de rewire/ y los envía por correo.
// No guarda nada en el servidor. Destino: hola@evohumanscience.com (cámbialo en $DESTINO).
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

$DESTINO   = 'hola@evohumanscience.com';
$REMITENTE = 'web@evohumanscience.com'; // debe ser del mismo dominio para que el correo no caiga en spam

function responder($ok, $error = '', $codigo = 200) {
    http_response_code($codigo);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}
function campo($k, $max) {
    $v = isset($_POST[$k]) ? trim((string)$_POST[$k]) : '';
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') responder(false, 'metodo', 405);
if (campo('sitio_web', 50) !== '') responder(true); // trampa para bots: se finge éxito

$nombre   = campo('nombre', 80);
$apellido = campo('apellido', 80);
$correo   = campo('correo', 160);
$whatsapp = campo('whatsapp', 40);
$rol      = campo('rol', 80);
$interes  = campo('interes', 80);
$pais     = campo('pais', 60);
$mensaje  = campo('mensaje', 2000);
$idioma   = campo('idioma', 20);

if ($nombre === '' || $apellido === '' || !filter_var($correo, FILTER_VALIDATE_EMAIL)) responder(false, 'datos', 400);

// Límite sencillo: 5 envíos por IP cada hora
$dir = sys_get_temp_dir() . '/evohuman-' . md5(__DIR__);
if (!is_dir($dir)) @mkdir($dir, 0700);
$marca = $dir . '/' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
$hist = @json_decode(@file_get_contents($marca), true) ?: [];
$hist = array_values(array_filter($hist, fn($t) => $t > time() - 3600));
if (count($hist) >= 5) responder(false, 'limite', 429);
$hist[] = time();
@file_put_contents($marca, json_encode($hist), LOCK_EX);

$una_linea = fn($s) => str_replace("\n", ' ', $s);
$cuerpo = "Nueva solicitud desde evohumanscience.com\n\n"
        . "Nombre: " . $una_linea("$nombre $apellido") . "\n"
        . "Correo: $correo\n"
        . "WhatsApp: " . $una_linea($whatsapp) . "\n"
        . "País: " . $una_linea($pais) . "\n"
        . "Rol: " . $una_linea($rol) . "\n"
        . "Le interesa: " . $una_linea($interes) . "\n"
        . "Escribe desde la web en: " . $una_linea($idioma) . "\n\n"
        . "Mensaje:\n$mensaje\n";
$asunto = '=?UTF-8?B?' . base64_encode((strpos($interes, 'Rewire, lista') === 0 ? 'Lista de espera Rewire: ' : 'Solicitud EvoHuman: ') . $una_linea("$nombre $apellido")) . '?=';
$cabeceras = "From: EvoHuman <$REMITENTE>\r\n"
           . "Reply-To: $correo\r\n"
           . "MIME-Version: 1.0\r\n"
           . "Content-Type: text/plain; charset=UTF-8\r\n";

if (!@mail($DESTINO, $asunto, $cuerpo, $cabeceras, '-f' . $REMITENTE)) responder(false, 'correo', 500);
responder(true);
