<?php

defined('ABSPATH') || exit;

if( ! class_exists('CC_Rest')){
    class CC_Rest {

    public function __construct(){
        add_action('rest_api_init' , [$this, 'register_routes']);
    }

    public function register_routes(){
       register_rest_route(
            'central-de-contatos/v1',
            '/contatos',
            array(
                'methods'             => WP_REST_Server::READABLE,
                'callback'            => [$this, 'listar'],
                'permission_callback' => '__return_true', //Provisório para seção 2

            )
        );
        
    }

    public function listar( WP_REST_Request $request){

        
        return rest_ensure_response(CC_Lista::consultar());

    }

}


}