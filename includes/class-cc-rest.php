<?php

defined('ABSPATH') || exit;

if ( ! class_exists( 'CC_Rest' ) ) {
    class CC_Rest {

        public function __construct() {
            add_action( 'rest_api_init', [$this, 'register_routes'] );
        }

        public function register_routes() {
            register_rest_route(
                'central-de-contatos/v1',
                '/contatos',
                array(
                    'methods'             => WP_REST_Server::READABLE,
                    'callback'            => [$this, 'listar'],
                    'permission_callback' => [$this, 'pode_listar'],
                )
            );
        }

        public function listar( WP_REST_Request $request ) {

            return rest_ensure_response( CC_Lista::consultar() );

        }

        public function pode_listar() {
            if ( ! current_user_can( 'edit_posts' ) ) {
                return new WP_Error(
                    'cc_sem_permissao',
                    __( 'Usuário sem permissão', 'central-de-contatos' ),
                    array( 'status' => rest_authorization_required_code() )
                );
            }

            return true;

        }
    }
}
