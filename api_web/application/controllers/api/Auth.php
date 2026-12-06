<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Auth extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->model('User_model');
        $this->load->model('Profile_model');
        $this->load->helper('jwt');
        $this->output->set_content_type('application/json', 'utf-8');
    }

    private function get_request_data()
    {
        $raw = trim(file_get_contents('php://input'));
        if ($raw !== '') {
            $json = json_decode($raw, true);
            if (json_last_error() === JSON_ERROR_NONE && is_array($json)) {
                return $json;
            }
        }

        $post = $this->input->post(NULL, TRUE);
        if (is_array($post) && !empty($post)) {
            return $post;
        }

        $get = $this->input->get(NULL, TRUE);
        return is_array($get) ? $get : array();
    }

    private function respond($status, $message, $data = NULL, $http_code = 200)
    {
        $response = array('status' => (bool) $status, 'message' => $message);
        if ($data !== NULL) {
            $response['data'] = $data;
        }
        return $this->output
            ->set_status_header($http_code)
            ->set_output(json_encode($response, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    // POST /api/auth/register
    public function register()
    {
        $input = $this->get_request_data();
        $phone = isset($input['phone']) ? trim((string) $input['phone']) : '';
        // Do not trim passwords: whitespace can be part of a valid password.
        $password = isset($input['password']) ? (string) $input['password'] : '';
        $role = isset($input['role']) ? strtolower(trim((string) $input['role'])) : 'customer';
        $full_name = isset($input['full_name']) ? trim((string) $input['full_name']) : '';

        if ($phone === '' || $password === '') {
            return $this->respond(FALSE, 'Số điện thoại và mật khẩu không được để trống.', NULL, 400);
        }
        if (!preg_match('/^[0-9+(). -]{7,20}$/', $phone)) {
            return $this->respond(FALSE, 'Số điện thoại không hợp lệ.', NULL, 400);
        }
        if (strlen($password) < 8) {
            return $this->respond(FALSE, 'Mật khẩu phải có ít nhất 8 ký tự.', NULL, 400);
        }
        if (!in_array($role, array('customer', 'provider'), TRUE)) {
            return $this->respond(FALSE, 'Loại tài khoản không hợp lệ.', NULL, 400);
        }
        if ($this->User_model->check_phone_exists($phone)) {
            return $this->respond(FALSE, 'Số điện thoại này đã được đăng ký tài khoản khác.', NULL, 409);
        }

        $user_id = $this->User_model->register_user(array(
            'phone' => $phone,
            'password_hash' => password_hash($password, PASSWORD_BCRYPT),
            'role' => $role,
            'full_name' => $full_name !== '' ? $full_name : 'Người dùng mới'
        ));

        if (!$user_id) {
            // The unique index is the final protection against concurrent registrations.
            if ($this->User_model->check_phone_exists($phone)) {
                return $this->respond(FALSE, 'Số điện thoại này đã được đăng ký tài khoản khác.', NULL, 409);
            }
            return $this->respond(FALSE, 'Không thể tạo tài khoản lúc này.', NULL, 500);
        }

        return $this->respond(TRUE, 'Đăng ký tài khoản thành công!', array(
            'user_id' => (int) $user_id,
            'phone' => $phone,
            'role' => $role,
            'status' => 'available'
        ), 201);
    }

    // POST /api/auth/login
    public function login()
    {
        $input = $this->get_request_data();
        $phone = isset($input['phone']) ? trim((string) $input['phone']) : '';
        $password = isset($input['password']) ? (string) $input['password'] : '';

        if ($phone === '' || $password === '') {
            return $this->respond(FALSE, 'Vui lòng nhập số điện thoại và mật khẩu.', NULL, 400);
        }

        $user_temp = $this->User_model->get_user_by_phone($phone);
        if (!$user_temp || empty($user_temp['password_hash']) || !password_verify($password, $user_temp['password_hash'])) {
            return $this->respond(FALSE, 'Số điện thoại hoặc mật khẩu không chính xác.', NULL, 401);
        }

        $user = $this->Profile_model->get_profile_by_user_id($user_temp['id']);


        // A banned Provider may still log in to see the suspension notice;
        // booking/search permissions are enforced by their respective APIs.
        $jwt = generate_jwt_token($user_temp);
        unset($user['password_hash']);

        return $this->respond(TRUE, 'Đăng nhập thành công!', array_merge($user, [
            'access_token' => $jwt]
        ));

/*
$payload = array_merge($user, [
   'iss' => 'http://localhost',
   'iat' => time(),
   'exp' => time() + (3600 * 24 * 7)
]);

*/

    }

    // GET /api/auth/me
    public function me()
    {
        $token_user = validate_request_token();
        $user_id = isset($token_user['id']) ? (int) $token_user['id'] : 0;
        if ($user_id <= 0) {
            return $this->respond(FALSE, 'Không tìm thấy thông tin định danh.', NULL, 401);
        }

        $user = $this->User_model->get_user_by_id($user_id);
        if (!$user) {
            return $this->respond(FALSE, 'Người dùng không tồn tại.', NULL, 404);
        }
        unset($user['password_hash']);
        return $this->respond(TRUE, 'Success', $user);
    }

    // POST /api/auth/updatestatus
    // User may manually choose available/busy only. Banned is platform-controlled.
    public function updatestatus()
    {
        $token_user = validate_request_token();
        $user_id = isset($token_user['id']) ? (int) $token_user['id'] : 0;
        if ($user_id <= 0) {
            return $this->respond(FALSE, 'Không tìm thấy thông tin định danh.', NULL, 401);
        }

        $input = $this->get_request_data();
        $new_status = isset($input['status']) ? strtolower(trim((string) $input['status'])) : '';
        if (!in_array($new_status, array('available', 'busy'), TRUE)) {
            return $this->respond(FALSE, 'Trạng thái chỉ được phép là available hoặc busy. Trạng thái banned do hệ thống quản lý.', NULL, 400);
        }

        $result = $this->User_model->update_provider_availability($user_id, $new_status);
        if ($result === 'not_provider') {
            return $this->respond(FALSE, 'Chỉ tài khoản Provider mới được thay đổi trạng thái nhận việc.', NULL, 403);
        }
        if ($result === 'banned') {
            return $this->respond(FALSE, 'Tài khoản đang bị hạn chế và không thể thay đổi trạng thái.', NULL, 403);
        }
        if ($result === 'active_booking') {
            return $this->respond(FALSE, 'Bạn không thể tự thay đổi trạng thái khi đang có Booking được chấp nhận hoặc đang thực hiện.', NULL, 409);
        }
        if ($result !== TRUE) {
            return $this->respond(FALSE, 'Cập nhật trạng thái thất bại.', NULL, 500);
        }

        return $this->respond(TRUE, 'Cập nhật trạng thái thành công.', array('status' => $new_status));
    }
}
