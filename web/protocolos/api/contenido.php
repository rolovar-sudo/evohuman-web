<?php
// Entrega los protocolos, sus conexiones y los episodios solo a quien tiene sesión y correo confirmado.
require __DIR__ . '/comun.php';
$in = entrada();
$cfg = configuracion();
sesion($cfg, $in['token'] ?? null);
$datos = protocolos($cfg);
if (!$datos) { error_log('EvoHuman: falta privado/evohuman-protocolos.json'); fallo(503, 'La plataforma todavía no está activa.'); }
echo json_encode($datos, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
