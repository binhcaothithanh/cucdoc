<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Profile_model extends My_Model
{
    public function __construct()
    {
        parent::__construct();
        $this->table_name = 'profiles';
    }

    // public function get_profile_by_user_id($user_id)
    // {
    //     return $this->db->select('
    //             profiles.*,
    //             users.status,
    //             users.role,
    //             users.phone,
    //             users.debt_balance,
    //             COALESCE(user_settings.allow_booking, 1) AS allow_booking,
    //             COALESCE(user_settings.hide_phone, 0) AS hide_phone
    //         ', false)
    //         ->from('profiles')
    //         ->join('users', 'users.id = profiles.user_id')
    //         ->join('user_settings', 'user_settings.user_id = users.id', 'left')
    //         ->where('profiles.user_id', (int) $user_id)
    //         ->limit(1)
    //         ->get()
    //         ->row_array();
    // }
    // public function update_profile($user_id, $data)
    // {
    //     if (array_key_exists('allow_booking', $data)) {
    //         $account = $this->db->select('role')->from('users')->where('id', (int) $user_id)->limit(1)->get()->row_array();
    //         if (!$account || $account['role'] !== 'provider') return FALSE;
    //     }
    //     $allowed = array('full_name', 'avatar_url', 'bio', 'bank_name',
    //         'bank_account_number', 'bank_account_holder', 'address', 'lat', 'lng');
    //     $profile_data = array();
    //     foreach ($allowed as $field) {
    //         if (array_key_exists($field, $data)) $profile_data[$field] = $data[$field];
    //     }
    //
    //     $this->db->trans_begin();
    //     if (!empty($profile_data)) {
    //         $this->db->where('user_id', (int) $user_id)->update($this->table_name, $profile_data);
    //         if ($this->db->trans_status() === FALSE) {
    //             $this->db->trans_rollback();
    //             return FALSE;
    //         }
    //     }
    //
    //     if (array_key_exists('allow_booking', $data)) {
    //         $setting = $this->db->get_where('user_settings', array('user_id' => (int) $user_id))->row_array();
    //         if ($setting) {
    //             $this->db->where('user_id', (int) $user_id)->update('user_settings', array('allow_booking' => (int) $data['allow_booking']));
    //         } else {
    //             $this->db->insert('user_settings', array('user_id' => (int) $user_id, 'allow_booking' => (int) $data['allow_booking']));
    //         }
    //     }
    //
    //     if ($this->db->trans_status() === FALSE) {
    //         $this->db->trans_rollback();
    //         return FALSE;
    //     }
    //     $this->db->trans_commit();
    //     return TRUE;
    // }

    // Public profile intentionally excludes bank details and respects phone privacy.
    public function get_public_profile($user_id)
    {
        $user = $this->db->select('u.id, u.role, u.status, u.created_at, p.full_name, p.avatar_url,
                p.bio, p.address, p.lat, p.lng,
                CASE WHEN COALESCE(us.hide_phone, 0) = 1 THEN NULL ELSE u.phone END AS phone,
                COALESCE(us.allow_booking, 1) AS allow_booking', FALSE)
            ->from('users u')
            ->join('profiles p', 'p.user_id = u.id', 'left')
            ->join('user_settings us', 'us.user_id = u.id', 'left')
            ->where('u.id', (int) $user_id)
            ->limit(1)->get()->row_array();

        if (!$user) return NULL;

        $services = array();
        if ($user['role'] === 'provider' && $user['status'] !== 'banned') {
            $services = $this->db->select('id, provider_id, title, description, price, duration, image, status, created_at, updated_at')
                ->from('services')->where('provider_id', (int) $user_id)
                ->where('status', 'active')->order_by('created_at', 'DESC')
                ->get()->result_array();
        }
        return array('user' => $user, 'services' => $services);
    }

    public function get_profile_by_user_id($user_id)
    {
        $this->db->select('
            p.id,
            p.user_id,
            p.full_name,
            p.avatar_url,
            p.bio,
            p.bank_name,
            p.bank_account_number,
            p.bank_account_holder,
            p.address,
            p.lat,
            p.lng,
            p.updated_at,
            u.phone,
            u.role,
            u.status,
            u.debt_balance
        ');
        $this->db->from('profiles p');
        $this->db->join('users u', 'u.id = p.user_id', 'left');
        $this->db->where('p.user_id', (int) $user_id);
        $row = $this->db->get()->row_array();

        return $row ?: NULL;
    }

    public function update_profile($user_id, $data)
    {
        if (empty($data)) {
            return FALSE;
        }
        $data['updated_at'] = date('Y-m-d H:i:s');
        return $this->db
            ->where('user_id', (int) $user_id)
            ->update('profiles', $data);
    }

    public function update_user_status($user_id, $status)
    {
        return $this->db
            ->where('id', (int) $user_id)
            ->update('users', array(
                'status'     => $status,
                'updated_at' => date('Y-m-d H:i:s'),
            ));
    }

    public function update_avatar($user_id, $avatar_url)
    {
        return $this->update_profile((int) $user_id, array(
            'avatar_url' => $avatar_url,
        ));
    }

    public function get_user_by_id($user_id)
    {
        return $this->db
            ->select('id, phone, password_hash, role, status, debt_balance')
            ->where('id', (int) $user_id)
            ->get('users')
            ->row_array();
    }

    public function update_password($user_id, $new_password)
    {
        return $this->db
            ->where('id', (int) $user_id)
            ->update('users', array(
                'password_hash' => password_hash($new_password, PASSWORD_BCRYPT),
                'updated_at'    => date('Y-m-d H:i:s'),
            ));
    }

}
