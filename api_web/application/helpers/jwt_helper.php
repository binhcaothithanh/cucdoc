<?php

use Firebase\JWT\JWT;
use Firebase\JWT\Key;

function generate_jwt_token($user)
{
    // var_dump($user); // Debug: In ra thông tin user để kiểm tra
    // die;
    $key = 'your_secret_key';
    
    $payload = [
        'iss' => 'http://localhost',
        'iat' => time(),
        'exp' => time() + (3600 * 24 * 7),
        'id' => $user['id'],
        'phone' => $user['phone']
    ];
    return JWT::encode($payload, $key, 'HS256');
}

function decode_jwt_token($token)
{
    if (!$token) {
        throw new Exception("JWT token is missing.");
    }
    $secret_key = 'your_secret_key';
    return JWT::decode($token, new Key($secret_key, 'HS256'));
}

function verify_jwt_token($token)
{
    $key = 'your_secret_key';
    return JWT::decode($token, new Key($key, 'HS256'));
}

function get_bearer_token($headers)
{
    if (isset($headers['Authorization'])) {
        $matches = [];
        if (preg_match('/Bearer\s(\S+)/', $headers['Authorization'], $matches)) {
            return $matches[1];
        }
    }
    return null;
}

/**
 * Hàm dùng chung cho mọi Controller để lấy thông tin user từ Token gửi lên trong Header
 */
function validate_request_token()
{
    $CI = &get_instance();
    $headers = $CI->input->request_headers();
    $token = get_bearer_token($headers);

    if (!$token) {
        echo json_encode(array('status' => false, 'message' => 'Không tìm thấy Token xác thực (Unauthorized).'));
        exit;
    }

    try {
        $decoded = verify_jwt_token($token);
        return (array)$decoded;
    } catch (Exception $e) {
        echo json_encode(array('status' => false, 'message' => 'Token không hợp lệ hoặc đã hết hạn: ' . $e->getMessage()));
        exit;
    }
}
