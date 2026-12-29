<?php
$baseDomain = 'https://rw6ase.narod.ru';
$targetUrl = isset($_GET['u']) ? $_GET['u'] : $baseDomain . '/';

if (strpos($targetUrl, $baseDomain) !== 0) {
    $targetUrl = $baseDomain . '/' . ltrim($targetUrl, '/');
}

$ch = curl_init($targetUrl);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_USERAGENT => 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36'
]);
$html = curl_exec($ch);
$effectiveUrl = curl_getinfo($ch, CURLINFO_EFFECTIVE_URL) ?: $targetUrl;
curl_close($ch);

if (!$html) die('Не удалось загрузить страницу');

// Определяем и приводим кодировку к UTF-8
if (preg_match('/charset=["\']?windows-1251/i', $html)) {
    $html = mb_convert_encoding($html, 'UTF-8', 'Windows-1251');
    $html = preg_replace('/windows-1251/i', 'utf-8', $html);
}

// Базовый путь для картинок и скриптов
$baseDir = preg_replace('#/[^/]*$#', '/', $effectiveUrl);
$self = htmlspecialchars($_SERVER['PHP_SELF']);

// Переписываем ссылки href так, чтобы навигация шла через наш скрипт
$html = preg_replace_callback('/href=(["\'])([^"\'#]+)\1/i', function ($m) use ($baseDir, $baseDomain, $self) {
    $href = trim($m[2]);
    if (preg_match('/^(mailto:|javascript:|tel:)/i', $href)) return $m[0];
    if (preg_match('/\.(jpg|jpeg|gif|png|pdf|djvu|zip|rar)$/i', $href)) {
        $abs = (strpos($href, 'http') === 0) ? $href : $baseDir . ltrim($href, '/');
        return 'href="' . $abs . '" target="_blank"';
    }
    if (strpos($href, 'http') !== 0) {
        $href = ($href[0] === '/') ? $baseDomain . $href : $baseDir . $href;
    }
    if (strpos($href, $baseDomain) === 0) {
        return 'href="' . $self . '?u=' . urlencode($href) . '"';
    }
    return $m[0];
}, $html);

// Мобильные стили для чтения
$mobileHead = '<base href="' . $baseDir . '">' .
    '<meta name="viewport" content="width=device-width, initial-scale=1">' .
    '<style>
      body { margin: 0 !important; padding: 12px !important; background: #f7f5f0 !important; color: #1a1a1a !important; font-family: sans-serif !important; font-size: 16px !important; line-height: 1.5 !important; }
      table, tbody, tr, td, th { display: block !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; height: auto !important; padding: 4px 0 !important; border: none !important; }
      img { max-width: 100% !important; height: auto !important; border-radius: 6px; }
      font, p, div, span, li { font-size: 16px !important; line-height: 1.5 !important; width: auto !important; }
      a { color: #0b57d0 !important; text-decoration: none !important; display: inline-block; padding: 5px 0; }
      hr { border: none; border-top: 1px solid #ddd; margin: 12px 0; }
    </style>';

$html = preg_replace('/<head[^>]*>/i', '$0' . $mobileHead, $html, 1);
header('Content-Type: text/html; charset=utf-8');
echo $html;
