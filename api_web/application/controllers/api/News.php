<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class News extends CI_Controller {

    public function __construct() {
        parent::__construct();
        $this->load->helper('jwt');

        $this->load->model('News_model');
        // Load thư viện response JSON nếu dùng REST API chuẩn
    }

    // API lấy bài viết của tôi: /api/news/my_posts?user_id=X
    public function my_posts() {
        // $user_id = $this->input->get('user_id'); 
        $user_data = validate_request_token();
        $user_id = isset($user_data['id']) ? $user_data['id'] : null;

        if (!$user_id) {
            echo json_encode(['status' => false, 'message' => 'Thiếu user_id']);
            return;
        }

        $posts = $this->News_model->get_posts_by_author($user_id);
        echo json_encode(['status' => true, 'data' => $posts]);
    }

    // API tạo bài viết mới: /api/news/create
    public function create() {
        // Logic nhận dữ liệu POST/FormData, upload ảnh và gọi News_model->create_post()
    }
}
