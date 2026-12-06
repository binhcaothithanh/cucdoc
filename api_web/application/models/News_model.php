<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class News_model extends CI_Model {

    public function __construct() {
        parent::__construct();
        $this->load->database();
    }

    // Lấy danh sách bài post của chính user đó (cho tab ProfileWall)
    public function get_posts_by_author($user_id, $limit = 10, $offset = 0) {
        $this->db->select('id, user_id, title, content as description, images, created_at, status, service_id');
        $this->db->from('news');
        $this->db->where('user_id', $user_id);
        $this->db->order_by('created_at', 'DESC');
        $this->db->limit((int)$limit, (int)$offset);
        return $this->db->get()->result_array();
    }

    // Tạo bài post mới
    public function create_post($data) {
        return $this->db->insert('news', $data);
    }
}
