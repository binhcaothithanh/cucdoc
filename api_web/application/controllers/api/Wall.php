<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Wall extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->model('Wall_model');
        $this->load->helper('jwt');
        $this->output->set_content_type('application/json', 'utf-8');
    }

    private function respond($success, $message, $data = NULL, $http_code = 200)
    {
        $out = array('status' => (bool) $success, 'message' => $message);
        if ($data !== NULL) $out['data'] = $data;
        return $this->output->set_status_header($http_code)
            ->set_output(json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }

    private function auth_user()
    {
        $user = validate_request_token();
        return (is_array($user) && !empty($user['id'])) ? $user : NULL;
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

    public function feed()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
        $page = max(1, (int) $this->input->get('page'));
        $limit = (int) $this->input->get('limit');
        if ($limit <= 0) $limit = 10;
        $limit = min(50, $limit);
        $offset = ($page - 1) * $limit;
        // Keep the existing response shape: data is the feed array.
        return $this->respond(TRUE, 'Success', $this->Wall_model->get_news_feed((int) $user['id'], $limit, $offset));
    }

    public function create_post()
    {
        $user = $this->auth_user();
        if (!$user) return $this->respond(FALSE, 'Lỗi xác thực.', NULL, 401);
        if ($user['role'] !== 'provider') return $this->respond(FALSE, 'Chỉ Provider mới được đăng bài gắn với dịch vụ.', NULL, 403);
        if (isset($user['status']) && $user['status'] === 'banned') return $this->respond(FALSE, 'Tài khoản đang bị hạn chế.', NULL, 403);

        $input = $this->input_data();
        $service_id = isset($input['service_id']) ? (int) $input['service_id'] : 0;
        $content = isset($input['content']) ? trim((string) $input['content']) : '';
        $title = isset($input['title']) ? trim((string) $input['title']) : '';
        if ($service_id <= 0 || $content === '') return $this->respond(FALSE, 'Cần có service_id và content.', NULL, 400);
        if ($title === '') $title = function_exists('mb_substr') ? mb_substr($content, 0, 250, 'UTF-8') : substr($content, 0, 250);
        if (strlen($title) > 255) return $this->respond(FALSE, 'Tiêu đề tối đa 255 ký tự.', NULL, 400);

        $image_path = NULL;
        if (!empty($_FILES['image']['name'])) {
            $relative = 'assets/images/news/';
            $directory = FCPATH . $relative;
            if (!is_dir($directory) && !mkdir($directory, 0755, TRUE) && !is_dir($directory)) {
                return $this->respond(FALSE, 'Không thể tạo thư mục lưu ảnh bài đăng.', NULL, 500);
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
                return $this->respond(FALSE, strip_tags($this->upload->display_errors('', '')), NULL, 400);
            }
            $image_path = $relative . $this->upload->data('file_name');
        }

        $post_id = $this->Wall_model->create_post(array(
            'author_id' => (int) $user['id'],
            'service_id' => $service_id,
            'title' => $title,
            'content' => $content,
            'image' => $this->upload->data('file_name')
        ));
        if (!$post_id) {
            if ($image_path && is_file(FCPATH . $image_path)) @unlink(FCPATH . $image_path);
            return $this->respond(FALSE, 'Không thể đăng bài. Hãy kiểm tra dịch vụ có thuộc tài khoản của bạn và đang active.', NULL, 400);
        }
        return $this->respond(TRUE, 'Đăng bài thành công.', array('id' => $post_id));
    }
}
