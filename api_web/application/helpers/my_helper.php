<?php

function convert_id($id) {
    $id = '00000000' . $id;
    return substr($id, -5, 5);
}

function check_order($order) {
    if ($order['status'] != 'success' && $order['status'] != 'fail') {
        return true;
    }
    return false;
}

function check_is_export($order) {
    if ($order['status'] != 'shipping' && $order['status'] != 'success' && $order['status'] != 'fail') {
        return false;
    }
    return true;
}

/**
 * Resize and compress an image in-place to save storage.
 *
 * @param string $file_path
 * @param int $max_width
 * @param int $max_height
 * @param int $quality
 * @param bool $convert_to_jpg
 * @return array ['success' => bool, 'path' => string, 'filename' => string]
 */
function resize_uploaded_image($file_path, $max_width = 1200, $max_height = 1600, $quality = 78, $convert_to_jpg = true) {
    if (empty($file_path) || !file_exists($file_path)) {
        return array('success' => false, 'path' => $file_path, 'filename' => basename((string)$file_path));
    }

    if (!extension_loaded('gd')) {
        return array('success' => false, 'path' => $file_path, 'filename' => basename($file_path));
    }

    $info = @getimagesize($file_path);
    if (!$info || empty($info[0]) || empty($info[1]) || empty($info['mime'])) {
        return array('success' => false, 'path' => $file_path, 'filename' => basename($file_path));
    }

    list($orig_w, $orig_h) = $info;
    $mime = $info['mime'];

    switch ($mime) {
        case 'image/jpeg':
            $src = @imagecreatefromjpeg($file_path);
            break;
        case 'image/png':
            $src = @imagecreatefrompng($file_path);
            break;
        case 'image/webp':
            $src = function_exists('imagecreatefromwebp') ? @imagecreatefromwebp($file_path) : false;
            break;
        default:
            return array('success' => false, 'path' => $file_path, 'filename' => basename($file_path));
    }

    if (!$src) {
        return array('success' => false, 'path' => $file_path, 'filename' => basename($file_path));
    }

    $scale = min($max_width / $orig_w, $max_height / $orig_h, 1);
    $new_w = max(1, (int) round($orig_w * $scale));
    $new_h = max(1, (int) round($orig_h * $scale));

    $dst = imagecreatetruecolor($new_w, $new_h);

    $path_info = pathinfo($file_path);
    $dir = $path_info['dirname'];
    $base_name = $path_info['filename'];
    $ext = strtolower(isset($path_info['extension']) ? $path_info['extension'] : '');

    if ($convert_to_jpg) {
        // Fill white background so transparent PNGs/WEBPs do not turn black as JPG
        $white = imagecolorallocate($dst, 255, 255, 255);
        imagefilledrectangle($dst, 0, 0, $new_w, $new_h, $white);
        imagecopyresampled($dst, $src, 0, 0, 0, 0, $new_w, $new_h, $orig_w, $orig_h);

        $new_path = $dir . DIRECTORY_SEPARATOR . $base_name . '.jpg';
        $saved = imagejpeg($dst, $new_path, $quality);

        imagedestroy($src);
        imagedestroy($dst);

        if (!$saved) {
            return array('success' => false, 'path' => $file_path, 'filename' => basename($file_path));
        }

        if ($new_path !== $file_path && file_exists($file_path)) {
            @unlink($file_path);
        }

        clearstatcache(true, $new_path);
        return array(
            'success'  => true,
            'path'     => $new_path,
            'filename' => basename($new_path),
        );
    }

    // Keep original format if $convert_to_jpg === false
    if ($mime === 'image/png' || $mime === 'image/webp') {
        imagealphablending($dst, false);
        imagesavealpha($dst, true);
        $transparent = imagecolorallocatealpha($dst, 0, 0, 0, 127);
        imagefilledrectangle($dst, 0, 0, $new_w, $new_h, $transparent);
    }

    imagecopyresampled($dst, $src, 0, 0, 0, 0, $new_w, $new_h, $orig_w, $orig_h);

    $saved = false;
    if ($mime === 'image/jpeg') {
        $saved = imagejpeg($dst, $file_path, $quality);
    } elseif ($mime === 'image/png') {
        // PNG compression is 0-9 (higher = smaller file, slower)
        $png_level = max(0, min(9, (int) round((100 - $quality) / 11)));
        $saved = imagepng($dst, $file_path, $png_level);
    } elseif ($mime === 'image/webp' && function_exists('imagewebp')) {
        $saved = imagewebp($dst, $file_path, $quality);
    }

    imagedestroy($src);
    imagedestroy($dst);
    clearstatcache(true, $file_path);

    return array(
        'success'  => (bool) $saved,
        'path'     => $file_path,
        'filename' => $ext ? ($base_name . '.' . $ext) : basename($file_path),
    );
}
