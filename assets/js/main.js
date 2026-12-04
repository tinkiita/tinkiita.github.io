/*
	Telephasic by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var	$window = $(window),
		$body = $('body');

	// Breakpoints.
		breakpoints({
			normal:    [ '1081px',  '1280px'  ],
			narrow:    [ '821px',   '1080px'  ],
			narrower:  [ '737px',   '820px'   ],
			mobile:    [ '481px',   '736px'   ],
			mobilep:   [ null,      '480px'   ]
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Dropdowns.
		$('#nav > ul').dropotron({
			mode: 'fade',
			speed: 300,
			alignment: 'center',
			noOpenerFade: true
		});

	// Nav.

		// Button.
			$(
				'<div id="navButton">' +
					'<a href="#navPanel" class="toggle"></a>' +
				'</div>'
			)
				.appendTo($body);

		// Panel.
			$(
				'<div id="navPanel">' +
					'<nav>' +
						'<a href="index.html" class="link depth-0">Home</a>' +
						$('#nav').navList() +
					'</nav>' +
				'</div>'
			)
				.appendTo($body)
				.panel({
					delay: 500,
					hideOnClick: true,
					resetScroll: true,
					resetForms: true,
					side: 'top',
					target: $body,
					visibleClass: 'navPanel-visible'
				});

})(jQuery);


jQuery(function($) {

    var $track = $('.games-track');

    if (!$track.length) {
        return;
    }

   
// ==========================================
// 1. CARRUSEL GENERAL DE JUEGOS
// ==========================================

function moveCarousel(direction) {

    // No mover el carrusel en móvil.
    if (window.innerWidth <= 700) return;

    var track = $track[0];
    var firstCard = track.querySelector('.game-card');

    if (!firstCard) return;

    // Ancho real de una tarjeta.
    var cardWidth = firstCard.getBoundingClientRect().width;

    // Espacio real entre tarjetas.
    var styles = window.getComputedStyle(track);
    var gap = parseFloat(styles.columnGap) || 0;

    // Desplazamiento de una tarjeta.
    var distance = cardWidth + gap;

    track.scrollBy({
        left: direction * distance,
        behavior: 'smooth'
    });
}

// Flecha derecha.
$('.games-next').on('click', function(event) {
    event.preventDefault();
    moveCarousel(1);
});

// Flecha izquierda.
$('.games-prev').on('click', function(event) {
    event.preventDefault();
    moveCarousel(-1);
});
