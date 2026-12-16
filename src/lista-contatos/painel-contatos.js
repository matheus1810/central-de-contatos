import { __, sprintf } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';
import { useState, useEffect } from '@wordpress/element';
import { PanelBody } from '@wordpress/components';

export default function PainelContatos( { quantidade, ordenacao } ) {
	const [ contatos, setContatos ] = useState( [] );

	useEffect( () => {
		apiFetch( {
			path: addQueryArgs( '/central-de-contatos/v1/contatos', {
				quantidade,
				ordenacao,
			} ),
		} ).then( ( response ) => {
			setContatos( response );
		} );
	}, [ quantidade, ordenacao ] );

	return (
		<PanelBody
			title={ __( 'Painel de Contatos', 'central-de-contatos' ) }
			initialOpen={ true }
		>
			<p>
				{ sprintf(
					/* translators: %d: Number of contacts found. */
					__( 'Contatos encontrados: %d', 'central-de-contatos' ),
					contatos.length
				) }
			</p>
			<ul>
				{ contatos.map( ( i ) => {
					return <li key={ i.id }>{ i.nome }</li>;
				} ) }
			</ul>
		</PanelBody>
	);
}
