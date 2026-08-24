<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Booking_model extends My_Model {

    public function __construct() {
        parent::__construct();
        $this->table_name = 'bookings';
    }
/**
     * Kiểm tra xem dịch vụ này đã có bất kỳ đơn booking nào trong hệ thống hay chưa
     * @param int $service_id
     * @return boolean True nếu đã từng có người đặt, False nếu chưa từng có ai đặt
     */
    public function has_bookings($service_id) {
        // Giả sử bảng lưu các đơn đặt lịch tên là 'bookings' và có cột 'service_id'
        $this->db->where('service_id', $service_id);
        $this->db->from($this->table_name );
        $count = $this->db->count_all_results();
        
        return $count > 0;
    }
}