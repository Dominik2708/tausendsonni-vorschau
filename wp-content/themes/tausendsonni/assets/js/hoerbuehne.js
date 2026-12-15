document.querySelectorAll( '.hoerbuehne' ).forEach( ( stage ) => {
	const sync = () => {
		const text = stage.querySelector( '.waveform-text' );
		if ( ! text ) {
			return;
		}
		const current = stage.querySelector( '.wp-block-playlist-track__button[aria-current="true"]' );
		const opening = current?.closest( '.wp-block-playlist-track' )?.dataset.intro || '';
		let intro = text.querySelector( '.hoerbuehne__intro' );
		if ( ! opening ) {
			intro?.remove();
			return;
		}
		if ( ! intro ) {
			intro = document.createElement( 'p' );
			intro.className = 'hoerbuehne__intro';
			text.append( intro );
		}
		if ( intro.textContent !== opening ) {
			intro.textContent = opening;
		}
	};

	new MutationObserver( sync ).observe( stage, {
		subtree: true,
		childList: true,
		attributes: true,
		attributeFilter: [ 'aria-current' ],
	} );
	sync();
} );
