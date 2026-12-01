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



// Carrusel de la sección "MIS JUEGOS".
jQuery(function($) {

    var $track = $('.games-track');
    var $next = $('.games-next');
    var $prev = $('.games-prev');

    // Comprobar que existe el carrusel en la página.
    if (!$track.length) {
        return;
    }

    function moveCarousel(direction) {

        var $firstCard = $track.find('.game-card').first();

        if (!$firstCard.length) {
            return;
        }

        // Anchura de una tarjeta + separación entre tarjetas.
        var cardWidth = $firstCard.outerWidth();
        var gap = parseFloat($track.css('column-gap')) || 0;
        var distance = cardWidth + gap;

        $track[0].scrollBy({
            left: direction * distance,
            behavior: 'smooth'
        });
    }

    // Flecha derecha: siguiente juego.
    $next.on('click', function() {
        moveCarousel(1);
    });

    // Flecha izquierda: juego anterior.
    $prev.on('click', function() {
        moveCarousel(-1);
    });

});
