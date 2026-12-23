<?php
// Cuántas veces se abrió cada guía, por día. Solo con la clave de conteo; aquí está su huella, no la clave.
require __DIR__ . '/comun.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
const HUELLA = '011e41262a4b153ff0e12cce4369828bf989c6f334b830d7b5f45d65b6f5ee1b';
if (!is_string($_GET['k'] ?? null) || !hash_equals(HUELLA, hash('sha256', $_GET['k']))) { http_response_code(404); exit('{}'); }
$archivo = archivo_conteo();
$crudo = $archivo && is_file($archivo) ? (string)file_get_contents($archivo) : '';
echo $archivo ? ($crudo === '' ? '{}' : $crudo) : '{"error":"sin carpeta privado"}';
