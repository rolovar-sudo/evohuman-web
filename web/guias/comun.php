<?php
// Abrir y contar guías. Lo usan index.php y conteo.php.
if (basename($_SERVER['SCRIPT_FILENAME'] ?? '') === 'comun.php') { http_response_code(404); exit; }

const FORMA = '/^([a-z0-9]{2,30})-([a-z2-7]{16})$/'; // nombre y clave de 80 bits

function nombre(string $enlace): string {
    return preg_match(FORMA, $enlace, $m) ? $m[1] : '';
}

/** Descifra una guía ('guia') o su PDF ('pdf'). Devuelve null si el enlace no abre nada. */
function abrir(string $enlace, string $parte): ?string {
    if (nombre($enlace) === '') return null;
    // El nombre del archivo tampoco dice de qué guía se trata.
    $archivo = __DIR__ . '/datos/' . substr(hash('sha256', "archivo:$parte:$enlace"), 0, 24) . '.bin';
    $b = is_file($archivo) ? (string)file_get_contents($archivo) : '';
    if (strlen($b) < 29) return null;
    $claro = openssl_decrypt(substr($b, 28), 'aes-256-gcm', hash('sha256', "clave:$parte:$enlace", true), OPENSSL_RAW_DATA, substr($b, 0, 12), substr($b, 12, 16));
    return $claro === false ? null : $claro;
}

/** Archivo de conteo, fuera de la carpeta pública. Null si el servidor no tiene privado/. */
function archivo_conteo(): ?string {
    $dir = __DIR__;
    for ($i = 0; $i < 5; $i++) {
        $dir = dirname($dir);
        if (is_dir("$dir/privado") && is_writable("$dir/privado")) return "$dir/privado/evohuman-guias.json";
    }
    return null;
}

/** Suma una apertura al día. No guarda nada de la persona. Si no puede contar, la guía se abre igual. */
function contar(string $enlace, string $parte): void {
    // Instagram y otros abren el enlace solos para la vista previa: eso no es una lectura.
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') return;
    if (preg_match('/bot|crawl|spider|preview|facebookexternalhit|meta-external|whatsapp|curl|python/i', $_SERVER['HTTP_USER_AGENT'] ?? 'bot')) return;
    $archivo = archivo_conteo();
    $f = $archivo ? @fopen($archivo, 'c+') : false;
    if (!$f) return;
    if (flock($f, LOCK_EX)) {
        $crudo = (string)stream_get_contents($f);
        $d = $crudo === '' ? [] : json_decode($crudo, true);
        if (is_array($d)) { // un archivo dañado no se pisa
            $n = nombre($enlace);
            $hoy = gmdate('Y-m-d');
            $d[$n][$parte][$hoy] = ($d[$n][$parte][$hoy] ?? 0) + 1;
            rewind($f);
            ftruncate($f, 0);
            fwrite($f, (string)json_encode($d));
        }
        flock($f, LOCK_UN);
    }
    fclose($f);
}
