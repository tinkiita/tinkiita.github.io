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



// ======================================================
// CARRUSEL GENERAL DE MIS JUEGOS
// Y GALERÍAS INDIVIDUALES DE CADA JUEGO
// ======================================================

jQuery(function($) {

    var $track = $('.games-track');
    var $next = $('.games-next');
    var $prev = $('.games-prev');

    // Comprobar que existe la sección.
    if (!$track.length) {
        return;
    }

    // --------------------------------------------------
    // 1. CARRUSEL GENERAL: CAMBIAR DE JUEGO
    // --------------------------------------------------

    function moveCarousel(direction) {

        var $firstCard = $track.find('.game-card').first();

        if (!$firstCard.length) {
            return;
        }

        var cardWidth = $firstCard.outerWidth();
        var gap = parseFloat($track.css('column-gap')) || 0;
        var distance = cardWidth + gap;

        $track[0].scrollBy({
            left: direction * distance,
            behavior: 'smooth'
        });
    }

    $next.on('click', function() {
        moveCarousel(1);
    });

    $prev.on('click', function() {
        moveCarousel(-1);
    });


    // --------------------------------------------------
    // 2. GALERÍAS INDIVIDUALES DE CADA JUEGO
    // --------------------------------------------------

    $('.game-image-wrapper').each(function() {

        var $wrapper = $(this);

        // Obtener las imágenes de este juego.
        var images = [];

        try {
            images = JSON.parse(
                $wrapper.attr('data-images') || '[]'
            );
        } catch (error) {
            console.error('Error al leer las imágenes:', error);
        }

        var $img = $wrapper.find('.game-image').first();

        // Si no hay lista, conservar la imagen original.
        if (!images.length) {
            images = [$img.attr('src')];
        }

        // Índice de la imagen actual.
        var currentIndex = images.indexOf($img.attr('src'));

        if (currentIndex < 0) {
            currentIndex = 0;
            $img.attr('src', images[0]);
        }

        // Si solo hay una imagen, ocultar las flechas.
        var $leftArrow = $wrapper.find('.game-prev');
        var $rightArrow = $wrapper.find('.game-next');

        if (images.length <= 1) {
            $leftArrow.hide();
            $rightArrow.hide();
        }

        // Función para mostrar una imagen.
        function showImage(index) {

            currentIndex = (
                index + images.length
            ) % images.length;

            $img.attr('src', images[currentIndex]);
        }

        // Flecha izquierda: imagen anterior.
        $leftArrow.on('click', function(event) {

            event.preventDefault();
            event.stopPropagation();

            showImage(currentIndex - 1);

        });

        // Flecha derecha: imagen siguiente.
        $rightArrow.on('click', function(event) {

            event.preventDefault();
            event.stopPropagation();

            showImage(currentIndex + 1);

        });

    });

});
