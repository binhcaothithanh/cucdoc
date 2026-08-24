<?php
defined('BASEPATH') or exit('No direct script access allowed');
class Profile extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->model('Profile_model');
        $this->load->model('Service_model');
        $this->load->helper('jwt'); // Load helper JWT chung
        header('Content-Type: application/json; charset=utf-8');
    }

    // Lấy thông tin Profile cá nhân: GET /api/profile/get
    public function get()
    {
        $user_data = validate_request_token(); // Gọi trực tiếp từ helper chung
        $user_id = isset($user_data['id']) ? $user_data['id'] : null;

        $profile = $this->Profile_model->get_profile_by_user_id($user_id);
        if ($profile) {
            echo json_encode(array('status' => true, 'data' => $profile));
        } else {
            echo json_encode(array('status' => false, 'message' => 'Không tìm thấy profile.'));
        }
    }

    // Cập nhật Profile: POST /api/profile/update
    public function update()
    {
        $user_data = validate_request_token();
        $user_id = isset($user_data['id']) ? $user_data['id'] : null;

        $input = json_decode(trim(file_get_contents('php://input')), true) ?: $this->input->post();

        $this->Profile_model->update_profile($user_id, array(
            'full_name' => isset($input['full_name']) ? $input['full_name'] : '',
            'bio' => isset($input['bio']) ? $input['bio'] : '',
            'address' => isset($input['address']) ? $input['address'] : ''
        ));

        if (isset($input['availability_status'])) {
            $this->Profile_model->update_availability($user_id, $input['availability_status']);
        }

        echo json_encode(array('status' => true, 'message' => 'Cập nhật thành công!'));
    }

    // Lấy danh sách dịch vụ của provider: GET /api/profile/services
    public function services()
    {
        $user_data = validate_request_token();
        $provider_id = isset($user_data['id']) ? $user_data['id'] : null;
        // die('provider id ' .  $provider_id);
        $list = $this->Service_model->get_services_by_provider($provider_id);
        echo json_encode(array('status' => true, 'data' => $list));
    }

    // Thêm hoặc Cập nhật Dịch vụ kèm Upload Image
    public function save_service_with_image()
    {
        $user_data = validate_request_token();
        $provider_id = isset($user_data['id']) ? $user_data['id'] : null;

        $service_id  = $this->input->post('service_id');
        $title       = $this->input->post('title');
        $price       = $this->input->post('price');
        $description = $this->input->post('description');
        $status      = $this->input->post('status');

        if (empty($provider_id) || empty($title)) {
            echo json_encode(array('status' => false, 'message' => 'Thiếu thông tin bắt buộc hoặc lỗi xác thực token.'));
            return;
        }

        $upload_image_name = null;

        if (!empty($_FILES['image']['name'])) {
            $upload_path = '/var/www/html/mc.com/public/assets/images/service/';

            if (!is_dir($upload_path)) {
                mkdir($upload_path, 0755, TRUE);
            }

            $original_name = $_FILES['image']['name'];
            $file_ext = pathinfo($original_name, PATHINFO_EXTENSION);
            $safe_name = 'srv_' . time() . '_' . uniqid() . '.' . strtolower($file_ext);

            $config['upload_path']   = $upload_path;
            $config['allowed_types'] = 'gif|jpg|png|jpeg|webp';
            $config['file_name']     = $safe_name;
            $config['max_size']      = 5120;

            $this->load->library('upload', $config);
            $this->upload->initialize($config);

            if ($this->upload->do_upload('image')) {
                $upload_data = $this->upload->data();
                $upload_image_name = $upload_data['file_name'];
            } else {
                echo json_encode(array('status' => false, 'message' => $this->upload->display_errors('', '')));
                return;
            }
        }

        if (empty($service_id)) {
            // --- TẠO MỚI ---
            $data_insert = array(
                'provider_id' => $provider_id,
                'title'       => $title,
                'price'       => $price,
                'description' => $description,
                'images'      => $upload_image_name // Sử dụng đường dẫn hoàn chỉnh có kèm tên file đã được rename
            );
            $new_id = $this->Service_model->create_service($data_insert);
            if ($new_id) {
                // Lấy lại toàn bộ thông tin dịch vụ vừa tạo để trả về client
                $created_service = $this->Service_model->get_service_by_id($new_id);
                echo json_encode(array(
                    'status' => true,
                    'message' => 'Tạo dịch vụ thành công!',
                    'data' => $created_service
                ));
            } else {
                echo json_encode(array('status' => false, 'message' => 'Lỗi khi lưu vào database.'));
            }
        } else {
            // --- CẬP NHẬT ---
            $existing_service = $this->Service_model->get_service_by_id($service_id);
            if (!$existing_service || $existing_service['status'] === 'locked') {
                echo json_encode(array('status' => false, 'message' => 'Dịch vụ này không tồn tại hoặc đã bị khóa.'));
                return;
            }

            if ($existing_service['provider_id'] != $provider_id) {
                echo json_encode(array('status' => false, 'message' => 'Bạn không có quyền chỉnh sửa dịch vụ này!'));
                return;
            }

            $data_update = array(
                'title'       => $title,
                'price'       => $price,
                'description' => $description,
                'status'      => $status
            );

            if ($upload_image_name) {
                $data_update['images'] = $upload_image_name;
            }

            $res = $this->Service_model->update_service($service_id, $data_update);
            if ($res) {
                // Lấy lại toàn bộ thông tin dịch vụ sau khi update để trả về client
                $updated_service = $this->Service_model->get_service_by_id($service_id);
                echo json_encode(array(
                    'status' => true,
                    'message' => 'Cập nhật dịch vụ thành công!',
                    'data' => $updated_service
                ));
            } else {
                echo json_encode(array('status' => false, 'message' => 'Không thể cập nhật dịch vụ.'));
            }
        }
    }

    // API Xóa dịch vụ: POST /api/profile/delete_service hoặc DELETE /api/profile/delete_service
    // API Xóa dịch vụ: POST /api/profile/delete_service
    public function delete_service()
    {
        $user_data = validate_request_token();
        $provider_id = isset($user_data['id']) ? $user_data['id'] : null;

        $input = json_decode(trim(file_get_contents('php://input')), true);
        $service_id = isset($input['service_id']) ? $input['service_id'] : $this->input->post('service_id');

        if (empty($provider_id) || empty($service_id)) {
            echo json_encode(array('status' => false, 'message' => 'Thiếu thông tin định danh hoặc mã dịch vụ.'));
            return;
        }

        // 1. Lấy thông tin dịch vụ và kiểm tra quyền sở hữu
        $existing_service = $this->Service_model->get_service_by_id($service_id);
        if (!$existing_service) {
            echo json_encode(array('status' => false, 'message' => 'Dịch vụ không tồn tại.'));
            return;
        }

        if ($existing_service['provider_id'] != $provider_id) {
            echo json_encode(array('status' => false, 'message' => 'Bạn không có quyền thao tác trên dịch vụ này!'));
            return;
        }

        // 2. Kiểm tra xem dịch vụ này đã từng được ai đặt (book) lịch chưa
        $this->load->model('Booking_model');
        $has_been_booked = $this->Booking_model->has_bookings($service_id);
        
        if ($has_been_booked) {
            // --- TRƯỜNG HỢP ĐÃ CÓ BOOKING: CHỈ ĐỔI TRẠNG THÁI SANG DISABLE ---
            $update_res = $this->Service_model->update_service($service_id, array('status' => 'disabled'));
            if ($update_res) {
                echo json_encode(array(
                    'status' => true,
                    'message' => 'Dịch vụ này đã có khách đặt trước đây nên không thể xóa vĩnh viễn. Hệ thống đã tự động chuyển sang trạng thái Tạm ngưng (Disabled).',
                    'action_type' => 'disabled',
                    'data' => array('id' => $service_id, 'status' => 'disabled')
                ));
            } else {
                echo json_encode(array('status' => false, 'message' => 'Không thể cập nhật trạng thái dịch vụ.'));
            }
        } else {
            // --- TRƯỜNG HỢP CHƯA AI BOOK: XÓA VĨNH VIỄN + XÓA LUÔN FILE ẢNH ---

            // Tiến hành xóa file ảnh vật lý trên server nếu có tồn tại
            if (!empty($existing_service['images'])) {
                // Đường dẫn tuyệt đối tới file ảnh trên server
                // Giả sử đường dẫn lưu trong DB là '/assets/images/service/srv_xxx.jpg'
                $file_path = '/var/www/html/mc.com/public' . $existing_service['images'];
                if (file_exists($file_path)) {
                    @unlink($file_path); // Xóa file vật lý, dùng @ để tránh warning nếu lỗi phân quyền
                }
            }

            // Xóa bản ghi trong database
            $deleted = $this->Service_model->delete_service($service_id);
            if ($deleted) {
                echo json_encode(array(
                    'status' => true,
                    'message' => 'Đã xóa vĩnh viễn dịch vụ và dọn dẹp hình ảnh thành công!',
                    'action_type' => 'deleted',
                    'data' => array('id' => $service_id)
                ));
            } else {
                echo json_encode(array('status' => false, 'message' => 'Lỗi khi xóa dịch vụ khỏi cơ sở dữ liệu.'));
            }
        }
    }
}
