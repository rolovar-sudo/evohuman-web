<?php
// Entrega los protocolos, sus conexiones y los episodios solo a quien tiene sesión y correo confirmado.
require __DIR__ . '/comun.php';
$in = entrada();
$cfg = configuracion();
sesion($cfg, $in['token'] ?? null);
$datos = $cfg['carpeta'] . '/evohuman-protocolos.json';
if (!is_readable($datos)) { error_log('EvoHuman: falta privado/evohuman-protocolos.json'); fallo(503, 'La plataforma todavía no está activa.'); }
readfile($datos);
