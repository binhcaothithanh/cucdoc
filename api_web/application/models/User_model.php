<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class User_model extends My_Model
{
    public function __construct()
    {
        parent::__construct();
        $this->table_name = 'users';
    }

    public function check_phone_exists($phone)
    {
        return $this->db->select('id')
            ->from($this->table_name)
            ->where('phone', $phone)
            ->limit(1)
            ->get()
            ->row_array();
    }

    // Creates the user, empty profile and default settings atomically.
    public function register_user($data)
    {
        $this->db->trans_begin();

        $this->db->insert($this->table_name, array(
            'phone' => $data['phone'],
            'password_hash' => $data['password_hash'],
            'role' => isset($data['role']) ? $data['role'] : 'customer',
            'status' => 'available',
            'debt_balance' => 0.00
        ));

        if ($this->db->affected_rows() !== 1) {
            $this->db->trans_rollback();
            return FALSE;
        }

        $user_id = (int) $this->db->insert_id();
        if ($user_id <= 0) {
            $this->db->trans_rollback();
            return FALSE;
        }

        $this->db->insert('profiles', array(
            'user_id' => $user_id,
            'full_name' => isset($data['full_name']) && $data['full_name'] !== '' ? $data['full_name'] : 'Người dùng mới'
        ));
        if ($this->db->affected_rows() !== 1) {
            $this->db->trans_rollback();
            return FALSE;
        }

        $this->db->insert('user_settings', array('user_id' => $user_id));
        if ($this->db->affected_rows() !== 1 || $this->db->trans_status() === FALSE) {
            $this->db->trans_rollback();
            return FALSE;
        }

        $this->db->trans_commit();
        return $user_id;
    }

    public function get_user_by_phone($phone)
    {
        return $this->db->get_where($this->table_name, array('phone' => $phone))->row_array();
    }

    public function get_user_by_id($user_id)
    {
        return $this->db->get_where($this->table_name, array('id' => (int) $user_id))->row_array();
    }

    // Atomic manual availability update. The DB is accessed only in this model.
    // Returns TRUE, 'not_provider', 'banned', 'active_booking', or FALSE.
    public function update_provider_availability($user_id, $new_status)
    {
        if (!in_array($new_status, array('available', 'busy'), TRUE)) {
            return FALSE;
        }

        $this->db->trans_begin();
        $user = $this->db->query(
            'SELECT id, role, status FROM users WHERE id = ? FOR UPDATE',
            array((int) $user_id)
        )->row_array();

        if (!$user || $user['role'] !== 'provider') {
            $this->db->trans_rollback();
            return 'not_provider';
        }
        if ($user['status'] === 'banned') {
            $this->db->trans_rollback();
            return 'banned';
        }

        $active_booking = $this->db->query(
            "SELECT id FROM bookings
             WHERE provider_id = ? AND status IN ('accepted', 'in_progress')
             LIMIT 1 FOR UPDATE",
            array((int) $user_id)
        )->row_array();

        if ($active_booking) {
            $this->db->trans_rollback();
            return 'active_booking';
        }

        $this->db->where('id', (int) $user_id);
        $ok = $this->db->update($this->table_name, array('status' => $new_status));
        if (!$ok || $this->db->trans_status() === FALSE) {
            $this->db->trans_rollback();
            return FALSE;
        }

        $this->db->trans_commit();
        return TRUE;
    }

    // Retained for internal/admin compatibility; callers must validate allowed status.
    public function update_user_status($user_id, $new_status)
    {
        if (!in_array($new_status, array('available', 'busy', 'banned'), TRUE)) {
            return FALSE;
        }
        $this->db->where('id', (int) $user_id);
        return $this->db->update($this->table_name, array('status' => $new_status));
    }
}
