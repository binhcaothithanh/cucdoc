<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Service_model extends My_Model
{
    public function __construct()
    {
        parent::__construct();
        $this->table_name = 'services';
    }

    public function get_service_by_id($service_id)
    {
        return $this->db->get_where($this->table_name, array('id' => (int) $service_id))->row_array();
    }

    public function get_services_by_provider($provider_id)
    {
        return $this->db->from($this->table_name)
            ->where('provider_id', (int) $provider_id)
            ->order_by('created_at', 'DESC')
            ->get()->result_array();
    }

    public function create_service($provider_id, $data)
    {
        $provider = $this->db->select('id, role, status')->from('users')
            ->where('id', (int) $provider_id)->limit(1)->get()->row_array();
        if (!$provider || $provider['role'] !== 'provider' || $provider['status'] === 'banned') {
            return FALSE;
        }

        $insert = array(
            'provider_id' => (int) $provider_id,
            'title' => $data['title'],
            'description' => isset($data['description']) ? $data['description'] : NULL,
            'price' => $data['price'],
            'duration' => isset($data['duration']) ? $data['duration'] : NULL,
            'image' => isset($data['image']) ? $data['image'] : NULL,
            'status' => isset($data['status']) ? $data['status'] : 'active'
        );
        if (!$this->db->insert($this->table_name, $insert)) return FALSE;
        return (int) $this->db->insert_id();
    }

    public function update_service($service_id, $provider_id, $data)
    {
        $provider = $this->db->select('id, role, status')->from('users')->where('id', (int) $provider_id)->limit(1)->get()->row_array();
        if (!$provider || $provider['role'] !== 'provider' || $provider['status'] === 'banned') return FALSE;
        $allowed = array('title', 'description', 'price', 'duration', 'image', 'status');
        $update = array();
        foreach ($allowed as $field) {
            if (array_key_exists($field, $data)) $update[$field] = $data[$field];
        }
        if (empty($update)) return FALSE;

        $this->db->where('id', (int) $service_id)
            ->where('provider_id', (int) $provider_id)
            ->where('status !=', 'locked');
        return $this->db->update($this->table_name, $update);
    }

    public function disable_service($service_id, $provider_id)
    {
        $provider = $this->db->select('id, role, status')->from('users')->where('id', (int) $provider_id)->limit(1)->get()->row_array();
        if (!$provider || $provider['role'] !== 'provider' || $provider['status'] === 'banned') return FALSE;
        $this->db->where('id', (int) $service_id)
            ->where('provider_id', (int) $provider_id)
            ->where('status !=', 'locked');
        return $this->db->update($this->table_name, array('status' => 'disabled'));
    }

    public function delete_service($service_id, $provider_id)
    {
        $provider = $this->db->select('id, role, status')->from('users')->where('id', (int) $provider_id)->limit(1)->get()->row_array();
        if (!$provider || $provider['role'] !== 'provider' || $provider['status'] === 'banned') return FALSE;
        $this->db->where('id', (int) $service_id)
            ->where('provider_id', (int) $provider_id)
            ->where('status !=', 'locked');
        return $this->db->delete($this->table_name);
    }


    /**
     * Atomically removes an unused service or disables one with booking history.
     * The service row lock prevents a concurrent booking from racing physical deletion.
     * Returns: array('success'=>bool, 'action'=>'deleted'|'disabled'|'error', 'message'=>string).
     */
    public function remove_or_disable_service($service_id, $provider_id)
    {
        $provider = $this->db->select('id, role, status')->from('users')
            ->where('id', (int) $provider_id)->limit(1)->get()->row_array();
        if (!$provider || $provider['role'] !== 'provider' || $provider['status'] === 'banned') {
            return array('success' => FALSE, 'action' => 'error', 'message' => 'Tài khoản không được phép thao tác dịch vụ.');
        }

        $this->db->trans_begin();
        $service = $this->db->query(
            'SELECT * FROM services WHERE id = ? AND provider_id = ? FOR UPDATE',
            array((int) $service_id, (int) $provider_id)
        )->row_array();
        if (!$service || $service['status'] === 'locked') {
            $this->db->trans_rollback();
            return array('success' => FALSE, 'action' => 'error', 'message' => 'Dịch vụ không tồn tại, không thuộc quyền sở hữu hoặc đang bị khóa.');
        }

        $booking = $this->db->query(
            'SELECT id FROM bookings WHERE service_id = ? LIMIT 1 FOR UPDATE',
            array((int) $service_id)
        )->row_array();

        if ($booking) {
            $this->db->where('id', (int) $service_id)->where('provider_id', (int) $provider_id)
                ->update($this->table_name, array('status' => 'disabled'));
            $action = 'disabled';
            $message = 'Dịch vụ đã có lịch sử Booking nên được chuyển sang disabled.';
        } else {
            // Keep associated posts as archived records rather than leaving active orphaned posts.
            $this->db->where('service_id', (int) $service_id)
                ->update('news', array('status' => 'archived'));
            $this->db->where('id', (int) $service_id)->where('provider_id', (int) $provider_id)
                ->delete($this->table_name);
            $action = 'deleted';
            $message = 'Đã xóa dịch vụ chưa từng được đặt.';
        }

        if ($this->db->trans_status() === FALSE) {
            $this->db->trans_rollback();
            return array('success' => FALSE, 'action' => 'error', 'message' => 'Không thể cập nhật dịch vụ.');
        }
        $this->db->trans_commit();
        return array('success' => TRUE, 'action' => $action, 'message' => $message, 'image' => $service['image']);
    }

    // public function get_service_detail($service_id)
    // {
    //     return $this->db->select('s.*, p.full_name AS provider_name, p.avatar_url AS provider_avatar,
    //             u.status AS provider_status, COALESCE(us.allow_booking, 1) AS allow_booking,
    //             CASE WHEN COALESCE(us.hide_phone, 0) = 1 THEN NULL ELSE u.phone END AS provider_phone')
    //         ->from('services s')
    //         ->join('users u', 'u.id = s.provider_id')
    //         ->join('profiles p', 'p.user_id = u.id', 'left')
    //         ->join('user_settings us', 'us.user_id = u.id', 'left')
    //         ->where('s.id', (int) $service_id)
    //         ->where('s.status', 'active')
    //         ->where('u.role', 'provider')
    //         ->where('u.status !=', 'banned')
    //         ->limit(1)->get()->row_array();
    // }

    public function get_service_detail($service_id)
    {
        return $this->db->select('
                s.*,
                p.full_name AS provider_name,
                p.avatar_url AS provider_avatar,
                u.status AS provider_status,
                COALESCE(us.allow_booking, 1) AS allow_booking,
                CASE
                    WHEN COALESCE(us.hide_phone, 0) = 1 THEN NULL
                    ELSE u.phone
                END AS provider_phone
            ', false)
            ->from('services s')
            ->join('users u', 'u.id = s.provider_id')
            ->join('profiles p', 'p.user_id = u.id', 'left')
            ->join('user_settings us', 'us.user_id = u.id', 'left')
            ->where('s.id', (int) $service_id)
            ->where('s.status', 'active')
            ->where('u.role', 'provider')
            ->where('u.status !=', 'banned')
            ->limit(1)
            ->get()
            ->row_array();
    }

    public function get_owned_service($service_id, $provider_id)
    {
        return $this->db->get_where($this->table_name, array(
            'id' => (int) $service_id,
            'provider_id' => (int) $provider_id
        ))->row_array();
    }
}
