<?php
defined('BASEPATH') OR exit('No direct script access allowed');

class Home extends CI_Controller
{
    public function index()
    {
        $this->output
            ->set_content_type('application/json', 'utf-8')
            ->set_output(json_encode(array(
                'status' => true,
                'message' => 'API is running'
            )));
    }
}
