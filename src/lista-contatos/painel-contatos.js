import { __, sprintf } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';
import { useState, useEffect } from '@wordpress/element';
import { PanelBody, Spinner, Notice } from '@wordpress/components';

export default function PainelContatos( { quantidade, ordenacao } ) {
	const [ contatos, setContatos ] = useState( [] );
	const [ carregando, setCarregando ] = useState( true );
	const [ erro, setErro ] = useState( null );

	useEffect( () => {
		let ativo = true;
		console.log( 'efeito começou', quantidade );
		setCarregando( true );
		setErro( null );
		apiFetch( {
			path: addQueryArgs( '/central-de-contatos/v1/contatos', {
				quantidade,
				ordenacao,
			} ),
		} )
			.then( ( response ) => {
				console.log( 'resposta chegou', quantidade, 'ativo?', ativo );
				if ( ativo ) {
					setContatos( response );
				}
			} )
			.catch( ( error ) => {
				if ( ativo ) {
					setErro( error.message );
				}
			} )
			.finally( () => {
				if ( ativo ) {
					setCarregando( false );
				}
			} );

		return () => {
			console.log( 'limpeza', quantidade );
			ativo = false;
		};
	}, [ quantidade, ordenacao ] );

	return (
		<PanelBody
			title={ __( 'Painel de Contatos', 'central-de-contatos' ) }
			initialOpen={ true }
		>
			{ carregando && <Spinner /> }

			{ ! carregando && erro && (
				<Notice status="error" isDismissible={ false }>
					{ erro }
				</Notice>
			) }

			{ ! carregando && ! erro && contatos.length === 0 && (
				<p>
					{ __(
						'Nenhum contato cadastrado.',
						'central-de-contatos'
					) }
				</p>
			) }

			{ ! carregando && ! erro && contatos.length >= 1 && (
				<>
					<p>
						{ sprintf(
							/* translators: %d: Number of contacts found. */
							__(
								'Contatos encontrados: %d',
								'central-de-contatos'
							),
							contatos.length
						) }
					</p>

					<ul>
						{ contatos.map( ( i ) => {
							return <li key={ i.id }>{ i.nome }</li>;
						} ) }
					</ul>
				</>
			) }
		</PanelBody>
	);
}
