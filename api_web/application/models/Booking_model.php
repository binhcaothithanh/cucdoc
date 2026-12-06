<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Booking_model extends My_Model
{
    public function __construct()
    {
        parent::__construct();
        $this->table_name = 'bookings';
    }

    private function now()
    {
        return date('Y-m-d H:i:s');
    }

    private function booking_for_update($booking_id)
    {
        return $this->db->query(
            'SELECT * FROM bookings WHERE id = ? FOR UPDATE',
            array($booking_id)
        )->row_array();
    }

    public function has_bookings($service_id)
    {
        return $this->db->where('service_id', $service_id)
            ->count_all_results($this->table_name) > 0;
    }

    /** Create a request using the current active service price as immutable snapshot. */
    public function create_instant_booking($customer_id, $service_id, $note = null)
    {
        $this->db->trans_begin();

        $service = $this->db->query(
            "SELECT s.*, u.role AS provider_role, u.status AS provider_status,
                    COALESCE(us.allow_booking, 1) AS allow_booking
             FROM services s
             INNER JOIN users u ON u.id = s.provider_id
             LEFT JOIN user_settings us ON us.user_id = u.id
             WHERE s.id = ? FOR UPDATE",
            array($service_id)
        )->row_array();

        if (!$service || $service['status'] !== 'active') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Dịch vụ không tồn tại hoặc đã tạm ngưng.');
        }
        if ($service['provider_role'] !== 'provider' || $service['provider_status'] === 'banned') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Provider hiện không thể nhận yêu cầu.');
        }
        if ((int)$service['allow_booking'] !== 1) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Provider đang tạm ngưng nhận yêu cầu mới.');
        }
        if ((int)$service['provider_id'] === (int)$customer_id) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Bạn không thể tự đặt dịch vụ của mình.');
        }

        $insert = array(
            'customer_id' => (int)$customer_id,
            'provider_id' => (int)$service['provider_id'],
            'service_id' => (int)$service_id,
            'status' => 'pending',
            'total_price' => $service['price'],
            'note' => $note
        );
        $ok = $this->db->insert($this->table_name, $insert);
        $booking_id = $this->db->insert_id();

        if (!$ok || !$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể tạo yêu cầu đặt dịch vụ.');
        }

        $this->db->trans_commit();
        return array(
            'success' => true,
            'message' => 'Đã gửi yêu cầu thành công.',
            'booking_id' => $booking_id,
            'provider_status' => $service['provider_status'],
            'provider_busy_warning' => $service['provider_status'] === 'busy'
        );
    }

    public function get_provider_booking_by_id($booking_id, $provider_id)
    {
        return $this->db->get_where($this->table_name, array(
            'id' => $booking_id,
            'provider_id' => $provider_id
        ))->row_array();
    }

    public function get_customer_booking_by_id($booking_id, $customer_id)
    {
        return $this->db->get_where($this->table_name, array(
            'id' => $booking_id,
            'customer_id' => $customer_id
        ))->row_array();
    }

    public function get_customer_bookings($customer_id)
    {
        $this->db->select('b.*, s.title AS service_title, s.image AS service_image,
            p.full_name AS provider_name, u.phone AS provider_phone, bp.payment_method,
            bp.actual_amount, bp.status AS payment_record_status, bp.bill_image');
        $this->db->from('bookings b');
        $this->db->join('services s', 's.id = b.service_id', 'left');
        $this->db->join('profiles p', 'p.user_id = b.provider_id', 'left');
        $this->db->join('users u', 'u.id = b.provider_id', 'left');
        $this->db->join('booking_payments bp', 'bp.booking_id = b.id', 'left');
        $this->db->where('b.customer_id', $customer_id);
        $this->db->order_by("FIELD(b.status, 'pending','accepted','in_progress','awaiting_payment','payment_submitted','payment_disputed','completed','rejected','cancelled')", '', false);
        $this->db->order_by('b.created_at', 'DESC');
        return $this->db->get()->result_array();
    }

    public function get_provider_bookings($provider_id, $status = 'pending')
    {
        $this->db->select('b.*, s.title AS service_title, s.image AS service_image,
            p.full_name AS customer_name, u.phone AS customer_phone,
            bp.payment_method, bp.actual_amount, bp.status AS payment_record_status, bp.bill_image');
        $this->db->from('bookings b');
        $this->db->join('services s', 's.id = b.service_id', 'left');
        $this->db->join('profiles p', 'p.user_id = b.customer_id', 'left');
        $this->db->join('users u', 'u.id = b.customer_id', 'left');
        $this->db->join('booking_payments bp', 'bp.booking_id = b.id', 'left');
        $this->db->where('b.provider_id', $provider_id);
        if ($status !== 'all') {
            $this->db->where('b.status', $status);
        }
        $this->db->order_by('b.created_at', 'DESC');
        return $this->db->get()->result_array();
    }

    /** Provider accepts a pending request. Accepting alone does not make provider busy. */
    public function provider_accept_booking($booking_id, $provider_id)
    {
        $this->db->trans_begin();
        // Lock Provider first: use the same lock order as manual availability updates.
        $provider = $this->db->query('SELECT id, role, status FROM users WHERE id = ? FOR UPDATE', array($provider_id))->row_array();
        $booking = $this->booking_for_update($booking_id);

        if (!$booking || (int)$booking['provider_id'] !== (int)$provider_id || $booking['status'] !== 'pending' ||
            !$provider || $provider['role'] !== 'provider' || $provider['status'] !== 'available') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Đơn không còn ở trạng thái chờ hoặc Provider hiện không sẵn sàng.');
        }

        $active = $this->db->query(
            "SELECT id FROM bookings WHERE provider_id = ? AND status IN ('accepted','in_progress') AND id <> ? LIMIT 1 FOR UPDATE",
            array($provider_id, $booking_id)
        )->row_array();
        if ($active) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Bạn đang có một đơn đang thực hiện.');
        }

        $this->db->where('id', $booking_id)->where('status', 'pending')->update($this->table_name, array(
            'status' => 'accepted', 'accepted_at' => $this->now()
        ));
        if ($this->db->affected_rows() !== 1 || !$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể chấp nhận đơn.');
        }
        $this->db->trans_commit();
        return array('success' => true, 'message' => 'Đã chấp nhận đơn. Khi bắt đầu làm dịch vụ, hãy chuyển sang Đang thực hiện.');
    }

    /** Provider starts work; this is the point at which availability becomes busy. */
    public function provider_start_booking($booking_id, $provider_id)
    {
        $this->db->trans_begin();
        // Lock Provider first to avoid lock-order inversion with Auth/updatestatus.
        $provider = $this->db->query('SELECT id, role, status FROM users WHERE id = ? FOR UPDATE', array($provider_id))->row_array();
        $booking = $this->booking_for_update($booking_id);
        if (!$booking || (int)$booking['provider_id'] !== (int)$provider_id || $booking['status'] !== 'accepted' ||
            !$provider || $provider['role'] !== 'provider' || $provider['status'] !== 'available') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể bắt đầu đơn này.');
        }
        $this->db->where('id', $booking_id)->where('status', 'accepted')->update($this->table_name, array(
            'status' => 'in_progress', 'started_at' => $this->now()
        ));
        $this->db->where('id', $provider_id)->update('users', array('status' => 'busy'));
        if (!$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể bắt đầu đơn.');
        }
        $this->db->trans_commit();
        return array('success' => true, 'message' => 'Đã bắt đầu thực hiện dịch vụ.');
    }

    /** Provider marks work complete. Provider is released before payment is submitted. */
    public function provider_complete_booking($booking_id, $provider_id)
    {
        $this->db->trans_begin();
        // Lock Provider first to keep a consistent lock order with manual status changes.
        $provider = $this->db->query('SELECT id, role, status FROM users WHERE id = ? FOR UPDATE', array($provider_id))->row_array();
        $booking = $this->booking_for_update($booking_id);
        if (!$provider || $provider['role'] !== 'provider' || !$booking || (int)$booking['provider_id'] !== (int)$provider_id || $booking['status'] !== 'in_progress') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Chỉ Provider của đơn đang thực hiện mới được hoàn thành dịch vụ.');
        }
        $this->db->where('id', $booking_id)->where('status', 'in_progress')->update($this->table_name, array(
            'status' => 'awaiting_payment', 'completed_at' => $this->now()
        ));
        $this->db->where('id', $provider_id)->where('status', 'busy')->update('users', array('status' => 'available'));
        if (!$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể hoàn thành đơn.');
        }
        $this->db->trans_commit();
        return array('success' => true, 'message' => 'Dịch vụ đã hoàn thành. Provider đã trở lại trạng thái sẵn sàng; Customer có thể thanh toán.');
    }

    /** Customer submits payment details; payment receipt is optional. */
    public function customer_submit_payment($booking_id, $customer_id, $payment_method, $actual_amount, $note = null, $bill_image = null)
    {
        $this->db->trans_begin();
        $booking = $this->booking_for_update($booking_id);
        if (!$booking || (int)$booking['customer_id'] !== (int)$customer_id || $booking['status'] !== 'awaiting_payment') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Đơn không thuộc về bạn hoặc chưa ở trạng thái chờ thanh toán.');
        }
        if (!in_array($payment_method, array('bank_transfer', 'cash'), true) || !is_numeric($actual_amount) || (float)$actual_amount <= 0) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Phương thức hoặc số tiền thanh toán không hợp lệ.');
        }
        $existing = $this->db->get_where('booking_payments', array('booking_id' => $booking_id))->row_array();
        if ($existing) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Đơn này đã có thông tin thanh toán.');
        }
        $ok = $this->db->insert('booking_payments', array(
            'booking_id' => $booking_id,
            'payment_method' => $payment_method,
            'actual_amount' => $actual_amount,
            'status' => 'submitted',
            'note' => $note,
            'bill_image' => $bill_image
        ));
        $this->db->where('id', $booking_id)->where('status', 'awaiting_payment')->update($this->table_name, array(
            'status' => 'payment_submitted', 'payment_submitted_at' => $this->now()
        ));
        if (!$ok || $this->db->affected_rows() !== 1 || !$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể lưu thông tin thanh toán.');
        }
        $this->db->trans_commit();
        return array('success' => true, 'message' => 'Đã gửi thông tin thanh toán cho Provider xác nhận.');
    }

    public function provider_confirm_payment($booking_id, $provider_id)
    {
        $this->db->trans_begin();
        $booking = $this->booking_for_update($booking_id);
        $payment = $this->db->get_where('booking_payments', array('booking_id' => $booking_id))->row_array();
        if (!$booking || (int)$booking['provider_id'] !== (int)$provider_id || $booking['status'] !== 'payment_submitted' ||
            !$payment || $payment['status'] !== 'submitted') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Chưa có khoản thanh toán cần xác nhận hoặc bạn không có quyền.');
        }
        $this->db->where('id', $payment['id'])->where('status', 'submitted')->update('booking_payments', array(
            'status' => 'confirmed', 'confirmed_at' => $this->now()
        ));
        $this->db->where('id', $booking_id)->where('status', 'payment_submitted')->update($this->table_name, array(
            'status' => 'completed', 'payment_confirmed_at' => $this->now()
        ));
        if (!$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể xác nhận thanh toán.');
        }
        $this->db->trans_commit();
        return array('success' => true, 'message' => 'Đã xác nhận nhận thanh toán. Đơn đã hoàn tất.');
    }

    public function reject_booking($booking_id, $provider_id)
    {
        $this->db->where('id', $booking_id)->where('provider_id', $provider_id)->where('status', 'pending');
        $this->db->update($this->table_name, array('status' => 'rejected'));
        return $this->db->affected_rows() === 1;
    }

    public function cancel_booking($booking_id, $user_id, $role, $reason_code, $note = null)
    {
        $this->db->trans_begin();
        // Provider cancellation may release availability, so lock actor before booking.
        $actor = $this->db->query('SELECT id, role, status FROM users WHERE id = ? FOR UPDATE', array((int) $user_id))->row_array();
        $booking = $this->booking_for_update($booking_id);
        if (!$actor || !$booking || !in_array($role, array('customer', 'provider'), true) || $actor['role'] !== $role) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không tìm thấy đơn hoặc quyền không hợp lệ.');
        }
        $is_customer = $role === 'customer' && (int)$booking['customer_id'] === (int)$user_id;
        $is_provider = $role === 'provider' && (int)$booking['provider_id'] === (int)$user_id;
        if (!$is_customer && !$is_provider) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Bạn không phải người tham gia đơn này.');
        }
        if (!in_array($booking['status'], array('pending', 'accepted', 'in_progress'), true)) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể hủy đơn ở trạng thái hiện tại.');
        }
        if ($is_customer && $booking['status'] === 'accepted') {
            $accepted_at = strtotime($booking['accepted_at']);
            if (!$accepted_at || time() < $accepted_at + 3600) {
                $this->db->trans_rollback();
                return array('success' => false, 'message' => 'Customer chỉ có thể hủy đơn đã được chấp nhận sau 1 giờ.');
            }
        }
        if ($is_customer && $booking['status'] === 'in_progress') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể tự hủy khi Provider đang thực hiện dịch vụ.');
        }
        if ($is_provider && $booking['status'] === 'pending') {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Đơn đang chờ cần được từ chối, không dùng chức năng hủy.');
        }

        $reason = $this->db->get_where('cancellation_reasons', array('code' => $reason_code, 'is_active' => 1))->row_array();
        if (!$reason || ((int)$reason['requires_note'] === 1 && trim((string)$note) === '')) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Lý do hủy không hợp lệ hoặc cần ghi chú bổ sung.');
        }

        $this->db->insert('booking_cancellations', array(
            'booking_id' => $booking_id,
            'cancelled_by' => $user_id,
            'cancelled_role' => $role,
            'cancellation_reason_id' => $reason['id'],
            'cancellation_note' => $note,
            'previous_status' => $booking['status']
        ));
        $this->db->where('id', $booking_id)->where('status', $booking['status'])->update($this->table_name, array('status' => 'cancelled'));
        if (!$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể lưu thông tin hủy đơn.');
        }
        if ($booking['status'] === 'in_progress') {
            $this->db->where('id', $booking['provider_id'])->where('status', 'busy')->update('users', array('status' => 'available'));
        }
        $this->db->trans_commit();
        return array('success' => true, 'message' => 'Đã hủy đơn.');
    }

    public function report_issue($booking_id, $user_id, $role, $report_type, $reason_code, $note = null, $evidence_path = null)
    {
        $this->db->trans_begin();
        $booking = $this->booking_for_update($booking_id);
        if (!$booking || !in_array($report_type, array('payment','service','cancellation','conduct','other'), true)) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Thông tin báo cáo không hợp lệ.');
        }
        $is_customer = $role === 'customer' && (int)$booking['customer_id'] === (int)$user_id;
        $is_provider = $role === 'provider' && (int)$booking['provider_id'] === (int)$user_id;
        if (!$is_customer && !$is_provider) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Bạn không phải người tham gia đơn này.');
        }
        $this->db->insert('booking_reports', array(
            'booking_id' => $booking_id,
            'reporter_id' => $user_id,
            'reporter_role' => $role,
            'report_type' => $report_type,
            'reason_code' => $reason_code,
            'note' => $note,
            'evidence_path' => $evidence_path
        ));
        if ($report_type === 'payment' && $booking['status'] === 'payment_submitted') {
            $this->db->where('booking_id', $booking_id)->where('status', 'submitted')->update('booking_payments', array('status' => 'disputed'));
            $this->db->where('id', $booking_id)->where('status', 'payment_submitted')->update($this->table_name, array('status' => 'payment_disputed'));
        }
        if (!$this->db->trans_status()) {
            $this->db->trans_rollback();
            return array('success' => false, 'message' => 'Không thể gửi báo cáo.');
        }
        $this->db->trans_commit();
        return array('success' => true, 'message' => 'Đã ghi nhận báo cáo để xem xét.');
    }

    public function get_booking_detail_full($booking_id)
    {
        $this->db->select('b.*, s.title AS service_title, s.description AS service_description, s.image AS service_image,
            cp.full_name AS customer_name, cu.phone AS customer_phone,
            pp.bank_name, pp.bank_account_number, pp.bank_account_holder,
            pp.full_name AS provider_name, pu.phone AS provider_phone,
            bp.payment_method, bp.actual_amount, bp.status AS payment_record_status, bp.note AS payment_note, bp.bill_image, bp.submitted_at, bp.confirmed_at');
        $this->db->from('bookings b');
        $this->db->join('services s', 's.id = b.service_id', 'left');
        $this->db->join('users cu', 'cu.id = b.customer_id', 'left');
        $this->db->join('profiles cp', 'cp.user_id = b.customer_id', 'left');
        $this->db->join('users pu', 'pu.id = b.provider_id', 'left');
        $this->db->join('profiles pp', 'pp.user_id = b.provider_id', 'left');
        $this->db->join('booking_payments bp', 'bp.booking_id = b.id', 'left');
        $this->db->where('b.id', $booking_id);
        return $this->db->get()->row_array();
    }
}
