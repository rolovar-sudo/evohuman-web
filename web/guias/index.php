<?php
// Repositorio de guías de EvoHuman. Cada guía se abre solo con su enlace: /guias/?g=<nombre>-<clave>
// Los textos están cifrados en datos/ (este repositorio es público) y la clave viaja en el enlace. Ver LEEME.md.
require __DIR__ . '/comun.php';
header('X-Robots-Tag: noindex, nofollow, noarchive');
header('Referrer-Policy: no-referrer'); // el enlace no se filtra a los sitios de los estudios
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');

$enlace = is_string($_GET['g'] ?? null) ? strtolower(trim($_GET['g'])) : '';
if (isset($_GET['pdf'])) {
    $pdf = abrir($enlace, 'pdf');
    if ($pdf !== null) {
        contar($enlace, 'pdf');
        header('Content-Type: application/pdf');
        header('Content-Length: ' . strlen($pdf));
        header('Content-Disposition: inline; filename="EvoHuman-' . nombre($enlace) . '.pdf"');
        echo $pdf;
        exit;
    }
}
$guia = json_decode((string)abrir($enlace, 'guia'), true);
if ($guia) contar($enlace, 'guia');
else http_response_code($enlace === '' ? 200 : 404);
$e = fn($s) => htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= $guia ? $e($guia['titulo']) . ' · EvoHuman' : 'Guías · EvoHuman' ?></title>
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0E3B30">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="../apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="guias.css?v=1">
</head>
<body<?= $guia ? '' : ' class="cerrada"' ?>>
<header class="portada">
  <a class="marca" href="../" aria-label="EvoHuman, ir a la portada"><?php readfile(__DIR__ . '/logo.svg'); ?></a>
<?php if ($guia): ?>
  <h1><?= $guia['h1'] ?></h1>
  <p class="baja"><?= $e($guia['baja']) ?></p>
  <a class="boton" href="?g=<?= $e($enlace) ?>&amp;pdf">Descargar en PDF</a>
</header>
<main>
<?= $guia['cuerpo'] ?>
</main>
<footer>
  <p>¿Qué cambió en tu semana? Cuéntanos en <a href="https://www.instagram.com/evohuman_ow/">Instagram</a> o en <a href="https://www.linkedin.com/company/evohuman-organizational-wellness/">LinkedIn</a>.</p>
  <p>Contenido educativo. No reemplaza la atención de un profesional de la salud.</p>
</footer>
<?php else: ?>
  <h1>Guías</h1>
  <p class="baja"><?= $enlace === '' ? 'Cada guía se abre con su propio enlace.' : 'Este enlace no abre ninguna guía. Puede que se haya copiado incompleto.' ?> Para recibirlo, comenta la palabra que aparece en la publicación.</p>
  <a class="boton" href="https://www.instagram.com/evohuman_ow/">Ir a Instagram</a>
</header>
<?php endif ?>
</body>
</html>
