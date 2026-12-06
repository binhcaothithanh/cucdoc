<?php

defined('BASEPATH') OR exit('No direct script access allowed');

/*
  | -------------------------------------------------------------------------
  | URI ROUTING
  | -------------------------------------------------------------------------
  | This file lets you re-map URI requests to specific controller functions.
  |
  | Typically there is a one-to-one relationship between a URL string
  | and its corresponding controller class/method. The segments in a
  | URL normally follow this pattern:
  |
  |	example.com/class/method/id/
  |
  | In some instances, however, you may want to remap this relationship
  | so that a different class/function is called than the one
  | corresponding to the URL.
  |
  | Please see the user guide for complete details:
  |
  |	http://codeigniter.com/user_guide/general/routing.html
  |
  | -------------------------------------------------------------------------
  | RESERVED ROUTES
  | -------------------------------------------------------------------------
  |
  | There are three reserved routes:
  |
  |
  | This route indicates which controller class should be loaded if the
  | URI contains no data. In the above example, the "welcome" class
  | would be loaded.
  |
  |	$route['404_override'] = 'errors/page_missing';
  |
  | This route will tell the Router which controller/method to use if those
  | provided in the URL cannot be matched to a valid route.
  |
  |	$route['translate_uri_dashes'] = FALSE;

  | This is not exactly a route, but allows you to automatically route
  | controller and method names that contain dashes. '-' isn't a valid
  | class or method name character, so it requires translation.
  | When you set this option to TRUE, it will replace ALL dashes in the
  | controller and method URI segments.
  |
  | Examples:	my-controller/index	-> my_controller/index
  |		my-controller/my-method	-> my_controller/my_method
 */

 $route['default_controller'] = 'Home';
 $route['api/auth/register'] = 'api/auth/register';
 $route['api/auth/login'] = 'api/auth/login'; // t
 $route['api/auth/me'] = 'api/auth/me'; // t
 $route['api/auth/updatestatus'] = 'api/auth/updatestatus'; // t

 $route['api/profile/get'] = 'api/profile/get'; // t
 $route['api/profile/update'] = 'api/profile/update'; // t
 $route['api/profile/services'] = 'api/profile/services'; // t
 $route['api/profile/service/create'] = 'api/profile/create_service'; // t
 $route['api/profile/service/update'] = 'api/profile/update_service'; // t
 $route['api/profile/service/disable'] = 'api/profile/delete_service'; // t
 $route['api/profile/public_profile'] = 'api/profile/public_profile'; // t

 $route['api/wall/feed'] = 'api/wall/feed'; // t
 $route['api/wall/create_post'] = 'api/wall/create_post'; // t

 $route['api/services/detail'] = 'api/services/detail'; // t

 $route['api/bookings/create'] = 'api/Bookings/create'; // t
 $route['api/bookings/update_status'] = 'api/Bookings/update_status'; // t
 $route['api/bookings/provider_list'] = 'api/Bookings/provider_list'; // t
 $route['api/bookings/customer_list'] = 'api/Bookings/customer_list'; // t
 $route['api/bookings/cancel'] = 'api/Bookings/cancel_booking'; // t
 $route['api/bookings/detail'] = 'api/Bookings/detail'; // t
 $route['api/bookings/report_issue'] = 'api/Bookings/report_issue'; // t
 $route['api/bookings/provider_confirm_payment'] = 'api/Bookings/provider_confirm_payment'; // t
 $route['api/bookings/customer_finish'] = 'api/Bookings/customer_finish'; // t


$route['(:any).html'] = 'index/page/$1';
$route['test.html'] = 'index/test';
$route['404_override'] = '';
$route['translate_uri_dashes'] = FALSE;
