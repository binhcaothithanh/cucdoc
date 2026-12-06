<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Profile extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->model('Profile_model');
        $this->load->model('Service_model');
        $this->load->helper('jwt', 'my');
        $this->output->set_content_type('application/json', 'utf-8');
    }

    private function respond($success, $message, $data = NULL, $http_code = 200)
    {
        $out = array('status' => (bool) $success, 'message' => $message);
        if ($data !== NULL) $out['data'] = $data;
        return $this->output->set_status_header($http_code)
            ->set_output(json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    private function input_data()
    {
        $raw = trim(file_get_contents('php://input'));
        if ($raw !== '') {
            $json = json_decode($raw, TRUE);
            if (json_last_error() === JSON_ERROR_NONE && is_array($json)) return $json;
        }
        $post = $this->input->post(NULL, TRUE);
        return is_array($post) ? $post : array();
    }

    private function auth_user()
    {
        $user = validate_request_token();
        // echo('<pre>');
        // var_dump($user);
        // die;
        return (is_array($user) && !empty($user['id'])) ? $user : NULL;
    }

    private function upload_service_image()
    {
        if (empty($_FILES['image']['name'])) return array('success' => TRUE, 'path' => NULL);
        $relative = 'assets/images/service/';
        $directory = FCPATH . $relative;
        if (!is_dir($directory) && !mkdir($directory, 0755, TRUE) && !is_dir($directory)) {
            return array('success' => FALSE, 'message' => 'Không thể tạo thư mục lưu ảnh dịch vụ.');
        }
        $config = array(
            'upload_path' => $directory,
            'allowed_types' => 'jpg|jpeg|png|gif|webp',
            'max_size' => 5120,
            'encrypt_name' => TRUE,
            'detect_mime' => TRUE,
            'mod_mime_fix' => TRUE
        );
        $this->load->library('upload');
        $this->upload->initialize($config, TRUE);
        if (!$this->upload->do_upload('image')) {
            return array('success' => FALSE, 'message' => strip_tags($this->upload->display_errors('', '')));
        }
        $file = $this->upload->data('file_name');
        //
        // var_dump($file);
        // die;
        //
        return array('success' => TRUE, 'path' => $file);
    }

    private function encode_image_list($new_path, $old_json = NULL)
    {
        $images = array();
        if ($new_path) return json_encode(array($new_path), JSON_UNESCAPED_SLASHES);
        if ($old_json) {
            $decoded = json_decode($old_json, TRUE);
            if (is_array($decoded)) $images = $decoded;
            elseif (is_string($old_json) && $old_json !== '') $images = array($old_json);
        }
        return empty($images) ? NULL : json_encode(array_values($images), JSON_UNESCAPED_SLASHES);
    }

    private function remove_service_images($images_json)
    {
        if (!$images_json) return;
        $images = json_decode($images_json, TRUE);
        if (!is_array($images)) $images = array($images_json);
        foreach ($images as $path) {
            if (!is_string($path) || strpos($path, 'assets/images/service/') !== 0) continue;
            $full = FCPATH . $path;
            if (is_file($full)) @unlink($full);
        }
    }

    public function get()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
        $profile = $this->Profile_model->get_profile_by_user_id((int) $user['id']);
        if (!$profile) return $this->respond(FALSE, 'Không tìm thấy profile.', NULL, 404);
        return $this->respond(TRUE, 'Success', $profile);
    }

    // public function update()
    // {
    //     $user = $this->auth_user();
    //     if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
    //     $input = $this->input_data();
    //     $data = array();
    //     foreach (array('full_name', 'bio', 'address', 'bank_name', 'bank_account_number', 'bank_account_holder') as $field) {
    //         if (array_key_exists($field, $input)) $data[$field] = trim((string) $input[$field]);
    //     }
    //     if (array_key_exists('lat', $input)) {
    //         if ($input['lat'] !== '' && (!is_numeric($input['lat']) || (float) $input['lat'] < -90 || (float) $input['lat'] > 90)) {
    //             return $this->respond(FALSE, 'Vĩ độ không hợp lệ.', NULL, 400);
    //         }
    //         $data['lat'] = ($input['lat'] === '') ? NULL : $input['lat'];
    //     }
    //     if (array_key_exists('lng', $input)) {
    //         if ($input['lng'] !== '' && (!is_numeric($input['lng']) || (float) $input['lng'] < -180 || (float) $input['lng'] > 180)) {
    //             return $this->respond(FALSE, 'Kinh độ không hợp lệ.', NULL, 400);
    //         }
    //         $data['lng'] = ($input['lng'] === '') ? NULL : $input['lng'];
    //     }
    //     if (array_key_exists('allow_booking', $input)) {
    //         if (!in_array((string) $input['allow_booking'], array('0', '1'), TRUE)) {
    //             return $this->respond(FALSE, 'allow_booking chỉ nhận 0 hoặc 1.', NULL, 400);
    //         }
    //         $data['allow_booking'] = (int) $input['allow_booking'];
    //     }
    //     if (empty($data)) return $this->respond(FALSE, 'Không có dữ liệu hợp lệ để cập nhật.', NULL, 400);
    //     if (!$this->Profile_model->update_profile((int) $user['id'], $data)) {
    //         return $this->respond(FALSE, 'Không thể cập nhật profile.', NULL, 500);
    //     }
    //     return $this->respond(TRUE, 'Cập nhật profile thành công.', $this->Profile_model->get_profile_by_user_id((int) $user['id']));
    // }

    public function services()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
        if ($user['role'] !== 'provider') return $this->respond(FALSE, 'Chỉ Provider mới có danh sách dịch vụ cá nhân.', NULL, 403);
        return $this->respond(TRUE, 'Success', $this->Service_model->get_services_by_provider((int) $user['id']));
    }

    // Existing create/update routes map to these wrappers; both share one implementation.
    public function create_service()
    {
        return $this->save_service_with_image(TRUE);
    }

    public function update_service()
    {
        return $this->save_service_with_image(FALSE);
    }

    private function save_service_with_image($force_create)
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
        if ($user['role'] !== 'provider') return $this->respond(FALSE, 'Chỉ Provider mới được quản lý dịch vụ.', NULL, 403);
        if (isset($user['status']) && $user['status'] === 'banned') return $this->respond(FALSE, 'Tài khoản đang bị hạn chế.', NULL, 403);

        $input = $this->input_data();
        $service_id = isset($input['service_id']) ? (int) $input['service_id'] : 0;
        if ($force_create && $service_id > 0) return $this->respond(FALSE, 'Endpoint tạo mới không nhận service_id.', NULL, 400);
        if (!$force_create && $service_id <= 0) return $this->respond(FALSE, 'Thiếu service_id cần cập nhật.', NULL, 400);

        $title = isset($input['title']) ? trim((string) $input['title']) : '';
        $price = isset($input['price']) ? $input['price'] : NULL;
        if ($title === '' || strlen($title) > 150 || !is_numeric($price) || (float) $price < 0) {
            return $this->respond(FALSE, 'Tên dịch vụ hoặc giá dịch vụ không hợp lệ.', NULL, 400);
        }
        $status = isset($input['status']) ? $input['status'] : 'active';
        if (!in_array($status, array('active', 'disabled'), TRUE)) {
            return $this->respond(FALSE, 'Provider chỉ được đặt dịch vụ ở trạng thái active hoặc disabled.', NULL, 400);
        }

        $existing = NULL;
        if (!$force_create) {
            $existing = $this->Service_model->get_owned_service($service_id, (int) $user['id']);
            if (!$existing) return $this->respond(FALSE, 'Dịch vụ không tồn tại hoặc bạn không có quyền chỉnh sửa.', NULL, 404);
            if ($existing['status'] === 'locked') return $this->respond(FALSE, 'Dịch vụ đang bị khóa và không thể chỉnh sửa.', NULL, 403);
        }

        $upload = $this->upload_service_image();
        if (empty($upload['success'])) return $this->respond(FALSE, $upload['message'], NULL, 400);
        $new_path = $upload['path'];
        $data = array(
            'title' => $title,
            'price' => number_format((float) $price, 2, '.', ''),
            'description' => isset($input['description']) ? trim((string) $input['description']) : NULL,
            'duration' => isset($input['duration']) ? trim((string) $input['duration']) : NULL,
            'status' => $status
        );
        // if ($new_path) $data['image'] = $this->encode_image_list($new_path);
        if ($new_path) $data['image'] = $new_path;

        if ($force_create) {
            if (!$new_path) $data['image'] = NULL;
            $id = $this->Service_model->create_service((int) $user['id'], $data);
            if (!$id) {
                if ($new_path && is_file(FCPATH . $new_path)) @unlink(FCPATH . $new_path);
                return $this->respond(FALSE, 'Không thể tạo dịch vụ.', NULL, 500);
            }
            return $this->respond(TRUE, 'Tạo dịch vụ thành công.', $this->Service_model->get_service_by_id($id));
        }

        $ok = $this->Service_model->update_service($service_id, (int) $user['id'], $data);
        if (!$ok) {
            if ($new_path && is_file(FCPATH . $new_path)) @unlink(FCPATH . $new_path);
            return $this->respond(FALSE, 'Không thể cập nhật dịch vụ.', NULL, 500);
        }
        if ($new_path && !empty($existing['image'])) $this->remove_service_images($existing['image']);
        return $this->respond(TRUE, 'Cập nhật dịch vụ thành công.', $this->Service_model->get_service_by_id($service_id));
    }

    public function delete_service()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
        if ($user['role'] !== 'provider') return $this->respond(FALSE, 'Chỉ Provider mới được thao tác dịch vụ.', NULL, 403);
        $input = $this->input_data();
        $service_id = isset($input['service_id']) ? (int) $input['service_id'] : (int) $this->input->post('service_id');
        if ($service_id <= 0) return $this->respond(FALSE, 'service_id không hợp lệ.', NULL, 400);

        $service = $this->Service_model->get_owned_service($service_id, (int) $user['id']);
        if (!$service) return $this->respond(FALSE, 'Dịch vụ không tồn tại hoặc bạn không có quyền thao tác.', NULL, 404);
        if ($service['status'] === 'locked') return $this->respond(FALSE, 'Dịch vụ đang bị khóa.', NULL, 403);

        $result = $this->Service_model->remove_or_disable_service($service_id, (int) $user['id']);
        if (empty($result['success'])) {
            return $this->respond(FALSE, $result['message'], NULL, 400);
        }
        if ($result['action'] === 'deleted') {
            $this->remove_service_images($result['image']);
        }
        return $this->respond(TRUE, $result['message'], array(
            'id' => $service_id,
            'status' => ($result['action'] === 'disabled') ? 'disabled' : NULL,
            'action_type' => $result['action']
        ));
    }

    public function public_profile()
    {
        $user_id = (int) $this->input->get('user_id');
        if ($user_id <= 0) return $this->respond(FALSE, 'user_id không hợp lệ.', NULL, 400);
        $result = $this->Profile_model->get_public_profile($user_id);
        if (!$result) return $this->respond(FALSE, 'Không tìm thấy thông tin người dùng.', NULL, 404);
        return $this->respond(TRUE, 'Success', $result);
    }





    // public function get()
    //     {
    //         $user = $this->auth_user();
    //         if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
    //
    //         $profile = $this->Profile_model->get_profile_by_user_id((int) $user['id']);
    //         if (!$profile) return $this->respond(FALSE, 'Không tìm thấy hồ sơ.', NULL, 404);
    //
    //         return $this->respond(TRUE, 'Lấy thông tin hồ sơ thành công.', $profile);
    //     }

        public function me()
        {
            return $this->get();
        }

        public function update()
        {
            $user = $this->auth_user();
            if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);

            $input = $this->input_data();
            $data = array();
            $has_user_update = FALSE;

            foreach (array('full_name', 'bio', 'address', 'bank_name', 'bank_account_number', 'bank_account_holder') as $field) {
                if (array_key_exists($field, $input)) {
                    $data[$field] = trim((string) $input[$field]);
                }
            }

            if (array_key_exists('lat', $input)) {
                if ($input['lat'] !== '' && (!is_numeric($input['lat']) || (float) $input['lat'] < -90 || (float) $input['lat'] > 90)) {
                    return $this->respond(FALSE, 'Vĩ độ không hợp lệ.', NULL, 400);
                }
                $data['lat'] = ($input['lat'] === '') ? NULL : $input['lat'];
            }

            if (array_key_exists('lng', $input)) {
                if ($input['lng'] !== '' && (!is_numeric($input['lng']) || (float) $input['lng'] < -180 || (float) $input['lng'] > 180)) {
                    return $this->respond(FALSE, 'Kinh độ không hợp lệ.', NULL, 400);
                }
                $data['lng'] = ($input['lng'] === '') ? NULL : $input['lng'];
            }

            if (array_key_exists('status', $input)) {
                $next_status = strtolower(trim((string) $input['status']));
                if (!in_array($next_status, array('available', 'busy'), TRUE)) {
                    return $this->respond(FALSE, 'Trạng thái chỉ nhận available hoặc busy.', NULL, 400);
                }
                $user_row = $this->Profile_model->get_user_by_id((int) $user['id']);
                if ($user_row && $user_row['status'] === 'banned') {
                    return $this->respond(FALSE, 'Tài khoản đang bị khóa.', NULL, 403);
                }
                if (!$this->Profile_model->update_user_status((int) $user['id'], $next_status)) {
                    return $this->respond(FALSE, 'Không thể cập nhật trạng thái hoạt động.', NULL, 500);
                }
                $has_user_update = TRUE;
            }

            if (empty($data) && !$has_user_update) {
                return $this->respond(FALSE, 'Không có dữ liệu hợp lệ để cập nhật.', NULL, 400);
            }

            if (!empty($data) && !$this->Profile_model->update_profile((int) $user['id'], $data)) {
                return $this->respond(FALSE, 'Không thể cập nhật profile.', NULL, 500);
            }

            return $this->respond(
                TRUE,
                'Cập nhật profile thành công.',
                $this->Profile_model->get_profile_by_user_id((int) $user['id'])
            );
        }

        public function upload_avatar()
        {
            $user = $this->auth_user();
            if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);

            if (empty($_FILES['avatar']['name'])) {
                return $this->respond(FALSE, 'Vui lòng chọn ảnh avatar.', NULL, 400);
            }

            $upload_dir = FCPATH . 'assets/images/avatars/';
            if (!is_dir($upload_dir)) {
                @mkdir($upload_dir, 0750, TRUE);
            }

            $file_name = 'avatar_' . (int) $user['id'] . '_' . time() . '.jpg';
            $target_path = $upload_dir . $file_name;

            $resized = resize_uploaded_image($_FILES['avatar']['tmp_name'], $target_path, 600, 600, 82);
            if (!$resized) {
                return $this->respond(FALSE, 'Không thể xử lý hoặc lưu ảnh avatar.', NULL, 500);
            }

            $relative_path = 'assets/images/avatars/' . $file_name;
            if (!$this->Profile_model->update_avatar((int) $user['id'], $relative_path)) {
                return $this->respond(FALSE, 'Không thể cập nhật avatar vào hồ sơ.', NULL, 500);
            }

            return $this->respond(
                TRUE,
                'Đổi avatar thành công.',
                $this->Profile_model->get_profile_by_user_id((int) $user['id'])
            );
        }

        public function change_password()
        {
            $user = $this->auth_user();
            if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);

            $input = $this->input_data();
            $current_password = isset($input['current_password']) ? (string) $input['current_password'] : '';
            $new_password = isset($input['new_password']) ? (string) $input['new_password'] : '';
            $confirm_password = isset($input['confirm_password']) ? (string) $input['confirm_password'] : '';

            if ($current_password === '' || $new_password === '') {
                return $this->respond(FALSE, 'Vui lòng nhập đầy đủ mật khẩu hiện tại và mật khẩu mới.', NULL, 400);
            }
            if (strlen($new_password) < 6) {
                return $this->respond(FALSE, 'Mật khẩu mới phải có ít nhất 6 ký tự.', NULL, 400);
            }
            if ($confirm_password !== '' && $new_password !== $confirm_password) {
                return $this->respond(FALSE, 'Xác nhận mật khẩu mới không khớp.', NULL, 400);
            }

            $auth_row = $this->Profile_model->get_user_by_id((int) $user['id']);
            if (!$auth_row || !password_verify($current_password, $auth_row['password_hash'])) {
                return $this->respond(FALSE, 'Mật khẩu hiện tại không đúng.', NULL, 400);
            }

            if (!$this->Profile_model->update_password((int) $user['id'], $new_password)) {
                return $this->respond(FALSE, 'Không thể đổi mật khẩu.', NULL, 500);
            }

            return $this->respond(TRUE, 'Đổi mật khẩu thành công.', NULL);
        }
}
