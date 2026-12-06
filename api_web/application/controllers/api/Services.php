<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Services extends CI_Controller
{
    public function __construct()
    {
        parent::__construct();
        $this->load->model('Service_model');
        $this->output->set_content_type('application/json', 'utf-8');
    }

    public function detail()
    {
        $service_id = (int) $this->input->get('service_id');
        if ($service_id <= 0) {
            return $this->output->set_status_header(400)->set_output(json_encode(array(
                'status' => FALSE, 'message' => 'service_id không hợp lệ.'
            ), JSON_UNESCAPED_UNICODE));
        }
        $service = $this->Service_model->get_service_detail($service_id);
        if (!$service) {
            return $this->output->set_status_header(404)->set_output(json_encode(array(
                'status' => FALSE, 'message' => 'Dịch vụ không tồn tại hoặc không được công khai.'
            ), JSON_UNESCAPED_UNICODE));
        }
        return $this->output->set_output(json_encode(array(
            'status' => TRUE, 'data' => $service
        ), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
    }
}
