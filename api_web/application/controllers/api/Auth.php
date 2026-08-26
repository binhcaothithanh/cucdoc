<?php
defined('BASEPATH') or exit('No direct script access allowed');

class Auth extends CI_Controller
{

    public function __construct()
    {

        parent::__construct();
        // die('goto /api/auth/construct of AUth.php');
        $this->load->model('User_model');
        $this->load->helper('jwt');

        // Thiết lập header trả về chuẩn JSON RESTful
        header('Content-Type: application/json; charset=utf-8');
    }
    public function index() {}

    // API Đăng ký: POST /api/auth/register
    public function register()
    {
        // die('goto /api/auth/register');
        // Lấy dữ liệu dạng JSON hoặc Form-data gửi lên
        $input = json_decode(trim(file_get_contents('php://input')), true);
        if (empty($input)) {
            $input = $this->input->post() ?: $this->input->get();
        }

        // if (!$input) {
        //     $input = $this->input->post();
        // }

        $phone = isset($input['phone']) ? trim($input['phone']) : '';
        $password = isset($input['password']) ? trim($input['password']) : '';
        $role = isset($input['role']) ? trim($input['role']) : 'customer'; // customer hoặc provider
        $full_name = isset($input['full_name']) ? trim($input['full_name']) : '';

        // Validate cơ bản ở tầng Code
        if (empty($phone) || empty($password)) {
            echo json_encode(array(
                'status' => false,
                'message' => 'Số điện thoại và mật khẩu không được để trống.'
            ));
            return;
        }

        // Kiểm tra SĐT đã tồn tại chưa (Đúng ý bạn là check ở code trước khi insert)
        $existing_user = $this->User_model->check_phone_exists($phone);
        if ($existing_user) {
            echo json_encode(array(
                'status' => false,
                'message' => 'Số điện thoại này đã được đăng ký tài khoản khác.'
            ));
            return;
        }

        // Mã hóa mật khẩu bằng Bcrypt chuẩn bảo mật
        $password_hash = password_hash($password, PASSWORD_BCRYPT);

        $data_insert = array(
            'phone' => $phone,
            'password_hash' => $password_hash,
            'role' => ($role === 'provider') ? 'provider' : 'customer',
            'full_name' => $full_name
        );

        $user_id = $this->User_model->register_user($data_insert);

        if ($user_id) {
            echo json_encode(array(
                'status' => true,
                'message' => 'Đăng ký tài khoản thành công!',
                'data' => array(
                    'user_id' => $user_id,
                    'phone' => $phone,
                    'role' => $data_insert['role']
                )
            ));
        } else {
            echo json_encode(array(
                'status' => false,
                'message' => 'Lỗi hệ thống, không thể tạo tài khoản lúc này.'
            ));
        }
    }

    // API Đăng nhập: POST /api/auth/login
    public function login()
    {
        $input = json_decode(trim(file_get_contents('php://input')), true);
        if (empty($input)) {
            $input = $this->input->post() ?: $this->input->get();
        }

        // if (!$input) {
        //     $input = $this->input->post();
        // }

        $phone = isset($input['phone']) ? trim($input['phone']) : '';
        $password = isset($input['password']) ? trim($input['password']) : '';

        if (empty($phone) || empty($password)) {
            echo json_encode(array(
                'status' => false,
                'message' => 'Vui lòng nhập số điện thoại và mật khẩu.'
            ));
            return;
        }

        // Tìm user theo số điện thoại
        $user = $this->User_model->get_user_by_phone($phone);
        // var_dump($user); // Debug: In ra thông tin user để kiểm tra
        // die;
        if (!$user) {
            echo json_encode(array(
                'status' => false,
                'message' => 'Số điện thoại hoặc mật khẩu không chính xác.'
            ));
            return;
        }

        // Kiểm tra trạng thái tài khoản có bị khóa không
        if ($user['status'] === 'locked') {
            echo json_encode(array(
                'status' => false,
                'message' => 'Tài khoản của bạn đã bị khóa do nợ phí dịch vụ quá hạn.'
            ));
            return;
        }

        // Xác thực mật khẩu Bcrypt
        if (!password_verify($password, $user['password_hash'])) {
            echo json_encode(array(
                'status' => false,
                'message' => 'Số điện thoại hoặc mật khẩu không chính xác.'
            ));
            return;
        }

        // Tạo một Access Token đơn giản (hoặc tích hợp JWT sau)
        $jwt = generate_jwt_token($user);


        echo json_encode(array(
            'status' => true,
            'message' => 'Đăng nhập thành công!',
            'data' => array(
                'user_id' => $user['id'],
                'phone' => $user['phone'],
                'role' => $user['role'],
                'debt_balance' => $user['debt_balance'],
                'status' => $user['status'],
                'access_token' => $jwt,
            )
        ));
    }

    public function me()
    {
        $user_data = validate_request_token(); // Lấy thông tin từ token đã định nghĩa trong helper
        $user_id = isset($user_data['id']) ? $user_data['id'] : null;

        if (!$user_id) {
            echo json_encode(array('status' => false, 'message' => 'Không tìm thấy thông tin định danh.'));
            return;
        }

        $user = $this->User_model->get_user_by_id($user_id); // Hàm lấy user theo ID trong Model của bạn
        if ($user) {
            // Loại bỏ password_hash trước khi trả về cho client
            unset($user['password_hash']);
            echo json_encode(array(
                'status' => true,
                'data' => $user
            ));
        } else {
            echo json_encode(array('status' => false, 'message' => 'Người dùng không tồn tại.'));
        }
    }

    public function updatestatus()
    {
        $user_data = validate_request_token(); // Lấy thông tin từ token
        $user_id = isset($user_data['id']) ? $user_data['id'] : null;

        if (!$user_id) {
            echo json_encode(array('status' => false, 'message' => 'Không tìm thấy thông tin định danh.'));
            return;
        }

        // Lấy dữ liệu từ request body
        $input = json_decode(trim(file_get_contents('php://input')), true);
        if (empty($input)) {
            $input = $this->input->post() ?: $this->input->get();
        }
        // var_dump($input['status']); // Debug: In ra dữ liệu nhận được từ client
        // die;
        $new_status = isset($input['status']) ? trim($input['status']) : null;

        // 1. Chỉ cho phép user tự chuyển đổi giữa 'active' và 'offline'
        // Không cho phép user tự đổi sang 'busy' (do hệ thống tự gán) hay 'ban' (do Admin)
        $allowed_statuses = ['active', 'offline'];

        if (!$new_status || !in_array($new_status, $allowed_statuses)) {
            echo json_encode(array(
                'status' => false,
                'message' => 'Trạng thái không hợp lệ. Bạn chỉ có thể chuyển đổi giữa Hoạt động (active) hoặc Ngoại tuyến (offline).'
            ));
            return;
        }

        // (Tùy chọn) Kiểm tra nếu trong DB user hiện tại đang ở trạng thái 'busy' hoặc 'ban' thì chặn không cho đổi
        $current_user = $this->User_model->get_user_by_id($user_id);
        if ($current_user && in_array($current_user['status'], ['busy', 'ban'])) {
            echo json_encode(array(
                'status' => false,
                'message' => 'Tài khoản đang ở trạng thái Bận hoặc bị Khóa, không thể thay đổi trạng thái lúc này.'
            ));
            return;
        }

        // Cập nhật trạng thái người dùng
        $update_result = $this->User_model->update_user_status($user_id, $new_status);

        if ($update_result) {
            echo json_encode(array(
                'status' => true,
                'message' => 'Cập nhật trạng thái thành công.',
                'data' => array('status' => $new_status)
            ));
        } else {
            echo json_encode(array(
                'status' => false,
                'message' => 'Cập nhật trạng thái thất bại.'
            ));
        }
    }
}
