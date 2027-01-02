/**
 * Gutenberg block editor source for wm-salon-sovereign-hub.
 *
 * Uses WordPress core globals — zero external CDN or npm build dependencies.
 */
( function ( wp ) {
	'use strict';

	var registerBlockType = wp.blocks.registerBlockType;
	var el = wp.element.createElement;
	var Fragment = wp.element.Fragment;
	var __ = wp.i18n.__;
	var useBlockProps = wp.blockEditor.useBlockProps;
	var InspectorControls = wp.blockEditor.InspectorControls;
	var PanelBody = wp.components.PanelBody;
	var ServerSideRender = wp.serverSideRender;

	registerBlockType( 'wm/salon-stuhlmiete', {
		title: __( 'Stuhlmiete-Rechner', 'wm-salon-sovereign-hub' ),
		description: __( 'Berechnet die Umsatzaufteilung zwischen Saloninhaber und selbstständigem Stylisten.', 'wm-salon-sovereign-hub' ),
		category: 'widgets',
		icon: 'calculator',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/salon-stuhlmiete', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );

	registerBlockType( 'wm/salon-inci-checker', {
		title: __( 'Lokaler INCI-Prüfer', 'wm-salon-sovereign-hub' ),
		description: __( 'Prüft Kosmetik-Inhaltsstofflisten lokal ohne externe Anfragen gegen eine feste Stoffliste.', 'wm-salon-sovereign-hub' ),
		category: 'widgets',
		icon: 'search',
		attributes: {},
		supports: { html: false, align: [ 'wide', 'full' ] },
		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var blockProps = useBlockProps();
			return el(
				Fragment,
				null,
				el(
					'div',
					blockProps,
					el( ServerSideRender, { block: 'wm/salon-inci-checker', attributes: attributes } )
				)
			);
		},
		save: function () { return null; },
	} );
} )( window.wp );
