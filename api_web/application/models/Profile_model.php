<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Profile_model extends My_Model {

    public function __construct() {
        parent::__construct();
        $this->table_name = 'profiles';
    }

    // Lấy profile kèm theo thông tin trạng thái ban của user
    public function get_profile_by_user_id($user_id) {
        $this->db->select('profiles.*, users.status as user_status, users.role, users.phone, users.debt_balance');
        $this->db->from($this->table_name);
        $this->db->join('users', 'users.id = profiles.user_id');
        $this->db->where('profiles.user_id', $user_id);
        $query = $this->db->get();
        return $query->row_array();
    }

    // Cập nhật thông tin profile
    public function update_profile($user_id, $data) {
        $this->db->where('user_id', $user_id);
        return $this->db->update($this->table_name, $data);
    }

    // Cập nhật trạng thái availability (active, offline) - user tự chỉnh
    public function update_availability($user_id, $status) {
        $this->db->where('user_id', $user_id);
        return $this->db->update($this->table_name, array('availability_status' => $status));
    }
}