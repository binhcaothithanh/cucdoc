<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Bookings extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->model('Booking_model');
        $this->load->helper(array('jwt', 'file', 'my'));
        header('Content-Type: application/json; charset=utf-8');
    }

    private function respond($success, $message, $data = null)
    {
        $out = array('status' => (bool)$success, 'message' => $message);
        if ($data !== null) $out['data'] = $data;
        echo json_encode($out, JSON_UNESCAPED_UNICODE);
    }

    private function input_data()
    {
        $raw = trim(file_get_contents('php://input'));
        if ($raw !== '') {
            $json = json_decode($raw, true);
            if (is_array($json)) return $json;
        }
        return $this->input->post(NULL, true) ?: array();
    }

    private function auth_user()
    {
        $user = validate_request_token();
        if (!is_array($user) || empty($user['id'])) return null;
        return $user;
    }

    private function valid_id($value)
    {
        return filter_var($value, FILTER_VALIDATE_INT) !== false && (int)$value > 0;
    }

    /** Store receipts outside the public web root. DB stores only the generated filename. */
    // private function upload_payment_bill()
    // {
    //     if (empty($_FILES['bill_image']['name'])) return array('success' => true, 'filename' => null);
    //
    //     $directory =FCPATH . 'assets/images/booking_payments/';
    //     // $relative = 'assets/images/service/';
    //
    //     if (!is_dir($directory) && !mkdir($directory, 0750, true) && !is_dir($directory)) {
    //         return array('success' => false, 'message' => 'Không thể tạo thư mục lưu biên lai.');
    //     }
    //
    //     $config = array(
    //         'upload_path' => $directory,
    //         'allowed_types' => 'jpg|jpeg|png|webp',
    //         'max_size' => 5120,
    //         'encrypt_name' => true,
    //         'remove_spaces' => true,
    //         'detect_mime' => true,
    //         'mod_mime_fix' => true
    //     );
    //     $this->load->library('upload');
    //     $this->upload->initialize($config, true);
    //     if (!$this->upload->do_upload('bill_image')) {
    //         return array('success' => false, 'message' => strip_tags($this->upload->display_errors('', '')));
    //     }
    //     $uploaded = $this->upload->data();
    //     return array('success' => true, 'filename' => $uploaded['file_name']);
    // }

    private function upload_payment_bill()
    {
        if (empty($_FILES['bill_image']['name'])) {
            return array('success' => true, 'filename' => null);
        }

        $directory = rtrim(FCPATH, '/\\') . DIRECTORY_SEPARATOR . 'assets/images/booking_payments/';

        if (!is_dir($directory) && !@mkdir($directory, 0750, true) && !is_dir($directory)) {
            return array('success' => false, 'message' => 'Không thể tạo thư mục lưu biên lai.');
        }

        $config = array(
            'upload_path'   => $directory,
            'allowed_types' => 'jpg|jpeg|png|webp',
            'max_size'      => 5120,
            'encrypt_name'  => true,
            'remove_spaces' => true,
            'detect_mime'   => true,
            'mod_mime_fix'  => true,
        );

        $this->load->library('upload');
        $this->upload->initialize($config, true);

        if (!$this->upload->do_upload('bill_image')) {
            return array('success' => false, 'message' => strip_tags($this->upload->display_errors('', '')));
        }

        $uploaded = $this->upload->data();
        $resized = resize_uploaded_image($uploaded['full_path'], 1200, 1600, 78, true);

        // Return the actual filename on disk (handles .jpg extension change when resized)
        $final_filename = !empty($resized['filename']) ? $resized['filename'] : $uploaded['file_name'];

        return array(
            'success'  => true,
            'filename' => $final_filename,
        );
    }

    public function create()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực người dùng.');
        if (!isset($user['role']) || $user['role'] !== 'customer') return $this->respond(false, 'Chỉ Customer mới được tạo đơn dịch vụ.');

        $input = $this->input_data();
        $service_id = isset($input['service_id']) ? $input['service_id'] : null;
        if (!$this->valid_id($service_id)) return $this->respond(false, 'service_id không hợp lệ.');

        $result = $this->Booking_model->create_instant_booking((int)$user['id'], (int)$service_id,
            isset($input['note']) ? trim($input['note']) : null);
        if (empty($result['success'])) return $this->respond(false, $result['message']);

        $data = array(
            'booking_id' => $result['booking_id'],
            'status' => 'pending',
            'provider_status' => $result['provider_status'],
            'provider_busy_warning' => $result['provider_busy_warning']
        );
        return $this->respond(true, $result['message'], $data);
    }

    public function provider_list()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        if ($user['role'] !== 'provider') return $this->respond(false, 'Chỉ Provider mới được xem danh sách đơn nhận.');

        $status = $this->input->get('status', true) ?: 'pending';
        $allowed = array('all','pending','accepted','in_progress','awaiting_payment','payment_submitted','payment_disputed','completed','rejected','cancelled');
        if (!in_array($status, $allowed, true)) return $this->respond(false, 'Bộ lọc trạng thái không hợp lệ.');
        return $this->respond(true, 'Success', $this->Booking_model->get_provider_bookings((int)$user['id'], $status));
    }

    public function customer_list()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        if ($user['role'] !== 'customer') return $this->respond(false, 'Chỉ Customer mới được xem lịch sử đặt dịch vụ.');
        return $this->respond(true, 'Success', $this->Booking_model->get_customer_bookings((int)$user['id']));
    }

    public function detail()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        $booking_id = $this->input->get('booking_id', true);
        if (!$this->valid_id($booking_id)) return $this->respond(false, 'booking_id không hợp lệ.');

        $booking = $this->Booking_model->get_booking_detail_full((int)$booking_id);
        if (!$booking) return $this->respond(false, 'Không tìm thấy đơn dịch vụ.');
        if ((int)$booking['customer_id'] !== (int)$user['id'] && (int)$booking['provider_id'] !== (int)$user['id']) {
            return $this->respond(false, 'Bạn không có quyền xem đơn này.');
        }
        // Chỉ Customer của đơn mới được xem thông tin ngân hàng, và chỉ khi đến bước thanh toán.
        if ($user['role'] !== 'customer' || (int)$booking['customer_id'] !== (int)$user['id'] ||
            !in_array($booking['status'], array('awaiting_payment','payment_submitted','payment_disputed'), true)) {
            unset($booking['bank_name'], $booking['bank_account_number'], $booking['bank_account_holder']);
        }
        if ($this->input->get('view_bill') === '1') {
            if (empty($booking['bill_image'])) return $this->respond(false, 'Đơn này không có ảnh biên lai.');
            $file = FCPATH . 'assets/images/booking_payments/' . basename($booking['bill_image']);
            if (!is_file($file)) return $this->respond(false, 'Không tìm thấy ảnh biên lai.');
            $mime = function_exists('get_mime_by_extension') ? get_mime_by_extension(pathinfo($file, PATHINFO_EXTENSION)) : 'application/octet-stream';
            if (strpos($mime, 'image/') !== 0) return $this->respond(false, 'Tệp biên lai không hợp lệ.');
            header('Content-Type: ' . $mime);
            header('Content-Length: ' . filesize($file));
            header('Cache-Control: private, no-store, max-age=0');
            readfile($file);
            exit;
        }
        return $this->respond(true, 'Success', $booking);
    }

    /** Existing route retained. Actions are constrained by role and state machine. */
    public function update_status()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        $input = $this->input_data();
        $booking_id = isset($input['booking_id']) ? $input['booking_id'] : null;
        $action = isset($input['status']) ? $input['status'] : (isset($input['action']) ? $input['action'] : null);
        if (!$this->valid_id($booking_id)) return $this->respond(false, 'booking_id không hợp lệ.');

        if ($action === 'accepted') {
            if ($user['role'] !== 'provider') return $this->respond(false, 'Chỉ Provider mới được chấp nhận đơn.');
            $result = $this->Booking_model->provider_accept_booking((int)$booking_id, (int)$user['id']);
        } elseif ($action === 'in_progress') {
            if ($user['role'] !== 'provider') return $this->respond(false, 'Chỉ Provider mới được bắt đầu dịch vụ.');
            $result = $this->Booking_model->provider_start_booking((int)$booking_id, (int)$user['id']);
        } elseif ($action === 'rejected') {
            if ($user['role'] !== 'provider') return $this->respond(false, 'Chỉ Provider mới được từ chối đơn.');
            $ok = $this->Booking_model->reject_booking((int)$booking_id, (int)$user['id']);
            $result = array('success' => $ok, 'message' => $ok ? 'Đã từ chối đơn.' : 'Không thể từ chối đơn ở trạng thái hiện tại.');
        } elseif ($action === 'payment_submitted') {
            if ($user['role'] !== 'customer') return $this->respond(false, 'Chỉ Customer mới được gửi thông tin thanh toán.');
            $method = isset($input['payment_method']) ? $input['payment_method'] : '';
            $amount = isset($input['actual_amount']) ? $input['actual_amount'] : null;
            $upload = $this->upload_payment_bill();
            if (empty($upload['success'])) return $this->respond(false, $upload['message']);
            $result = $this->Booking_model->customer_submit_payment((int)$booking_id, (int)$user['id'], $method, $amount,
                isset($input['note']) ? trim($input['note']) : null, $upload['filename']);
            if (empty($result['success']) && !empty($upload['filename'])) {
                @unlink(FCPATH . 'assets/images/booking_payments/' . basename($upload['filename']));
            }
        } else {
            return $this->respond(false, 'Hành động không hợp lệ. Các trạng thái không được phép cập nhật trực tiếp.');
        }
        return $this->respond(!empty($result['success']), $result['message']);
    }

    /** Existing URL retained for compatibility; Provider is the actor who completes the work. */
    public function customer_finish()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        if ($user['role'] !== 'provider') return $this->respond(false, 'Chỉ Provider mới được đánh dấu hoàn thành dịch vụ.');
        $input = $this->input_data();
        $booking_id = isset($input['booking_id']) ? $input['booking_id'] : null;
        if (!$this->valid_id($booking_id)) return $this->respond(false, 'booking_id không hợp lệ.');
        $result = $this->Booking_model->provider_complete_booking((int)$booking_id, (int)$user['id']);
        if (empty($result['success'])) return $this->respond(false, $result['message']);

        $booking = $this->Booking_model->get_booking_detail_full((int)$booking_id);
        if ($booking) {
            // Bank details are intentionally returned only after work is completed and payment is due.
            $data = array(
                'booking_id' => $booking['id'],
                'status' => $booking['status'],
                'total_price' => $booking['total_price']
            );
            return $this->respond(true, $result['message'], $data);
        }
        return $this->respond(true, $result['message']);
    }

    public function provider_confirm_payment()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        if ($user['role'] !== 'provider') return $this->respond(false, 'Chỉ Provider mới được xác nhận thanh toán.');
        $input = $this->input_data();
        $booking_id = isset($input['booking_id']) ? $input['booking_id'] : null;
        if (!$this->valid_id($booking_id)) return $this->respond(false, 'booking_id không hợp lệ.');
        $result = $this->Booking_model->provider_confirm_payment((int)$booking_id, (int)$user['id']);
        return $this->respond(!empty($result['success']), $result['message']);
    }

    public function cancel_booking()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        if (!in_array($user['role'], array('customer','provider'), true)) return $this->respond(false, 'Vai trò không hợp lệ.');
        $input = $this->input_data();
        $booking_id = isset($input['booking_id']) ? $input['booking_id'] : null;
        $reason_code = isset($input['reason_code']) ? $input['reason_code'] : '';
        if (!$this->valid_id($booking_id) || $reason_code === '') return $this->respond(false, 'Thiếu booking_id hoặc reason_code.');
        $result = $this->Booking_model->cancel_booking((int)$booking_id, (int)$user['id'], $user['role'], $reason_code,
            isset($input['note']) ? trim($input['note']) : null);
        return $this->respond(!empty($result['success']), $result['message']);
    }

    public function report_issue()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(false, 'Lỗi xác thực.');
        if (!in_array($user['role'], array('customer','provider'), true)) return $this->respond(false, 'Vai trò không hợp lệ.');
        $input = $this->input_data();
        $booking_id = isset($input['booking_id']) ? $input['booking_id'] : null;
        $report_type = isset($input['report_type']) ? $input['report_type'] : 'other';
        $reason_code = isset($input['reason_code']) ? trim($input['reason_code']) : '';
        if (!$this->valid_id($booking_id) || $reason_code === '') return $this->respond(false, 'Thiếu booking_id hoặc reason_code.');
        $result = $this->Booking_model->report_issue((int)$booking_id, (int)$user['id'], $user['role'], $report_type,
            $reason_code, isset($input['note']) ? trim($input['note']) : null, null);
        return $this->respond(!empty($result['success']), $result['message']);
    }
}
