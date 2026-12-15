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
                    'args'                => array(
                        'quantidade' => array(
                            'type'        => 'integer',
                            'default'     => 5,
                            'minimum'     => 1,
                            'maximum'     => 50,
                            'description' => __( 'Quantidade de contatos da lista', 'central-de-contatos' ),
                        ),
                        'ordenacao'  => array(
                            'type'        => 'string',
                            'default'     => 'title',
                            'enum'        => array( 'title', 'date' ),
                            'description' => __( 'Ordenação da lista de contatos', 'central-de-contatos' ),
                        ),
                    ),
                )
            );
        }

        public function listar( WP_REST_Request $request ) {
            $params = array(
                'quantidade' => $request->get_param( 'quantidade' ),
                'ordenacao'  => $request->get_param( 'ordenacao' ),
            );

            return rest_ensure_response( CC_Lista::consultar( $params ) );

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
