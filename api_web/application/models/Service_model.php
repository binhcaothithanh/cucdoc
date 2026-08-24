<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Service_model extends My_Model {

    public function __construct() {
        parent::__construct();
        $this->table_name = 'services';
    }
// Lấy thông tin dịch vụ theo ID
    public function get_service_by_id($service_id) {
        return $this->db->get_where($this->table_name, array('id' => $service_id))->row_array();
    }

    // Lấy danh sách dịch vụ của 1 provider
    public function get_services_by_provider($provider_id) {
        return $this->db->get_where($this->table_name, array('provider_id' => $provider_id))->result_array();
    }

    // Tạo mới dịch vụ
    public function create_service($data) {
        $this->db->insert($this->table_name, $data);
        return $this->db->insert_id();
    }

    // Cập nhật dịch vụ (Update)
    public function update_service($service_id, $data) {
        $this->db->where('id', $service_id);
        return $this->db->update($this->table_name, $data);
    }

    // Xóa vĩnh viễn dịch vụ (Delete)
    public function delete_service($service_id) {
        $this->db->where('id', $service_id);
        return $this->db->delete($this->table_name);
    }
}