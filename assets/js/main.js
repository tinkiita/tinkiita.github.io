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

        var $firstCard = $track.find('.game-card').first();

        if (!$firstCard.length) return;

        var cardWidth = $firstCard.outerWidth();
        var gap = parseFloat($track.css('column-gap')) || 0;

        $track[0].scrollBy({
            left: direction * (cardWidth + gap),
            behavior: 'smooth'
        });
    }

    $('.games-next').on('click', function() {
        moveCarousel(1);
    });

    $('.games-prev').on('click', function() {
        moveCarousel(-1);
    });


    // ==========================================
    // 2. GALERÍAS INDIVIDUALES
    // ==========================================

    $('.game-image-wrapper').each(function() {

        var $wrapper = $(this);
        var images = [];

        try {
            images = JSON.parse(
                $wrapper.attr('data-images') || '[]'
            );
        } catch (error) {
            console.error('Error al leer las imágenes:', error);
        }

        var $img = $wrapper.find('.game-image').first();

        if (!images.length) {
            images = [$img.attr('src')];
        }

        var currentIndex = images.indexOf($img.attr('src'));

        if (currentIndex < 0) {
            currentIndex = 0;
            $img.attr('src', images[0]);
        }

        var $leftArrow = $wrapper.find('.game-image-prev');
        var $rightArrow = $wrapper.find('.game-image-next');

        // Ocultar flechas si solo hay una imagen.
        if (images.length <= 1) {
            $leftArrow.hide();
            $rightArrow.hide();
        }

        function showImage(index) {

            currentIndex = (index + images.length) % images.length;

            $img.attr('src', images[currentIndex]);
        }

        $leftArrow.on('click', function(event) {
            event.preventDefault();
            event.stopPropagation();

            showImage(currentIndex - 1);
        });

        $rightArrow.on('click', function(event) {
            event.preventDefault();
            event.stopPropagation();

            showImage(currentIndex + 1);
        });

    });

});

document.addEventListener('DOMContentLoaded', function () {

    const track = document.querySelector('.games-track');
    const nextButton = document.querySelector('.games-next');
    const prevButton = document.querySelector('.games-prev');

    // Comprobar que existen los elementos
    if (!track || !nextButton || !prevButton) {
        return;
    }

    // Calcular cuánto debe desplazarse el carrusel
    function moveCarousel(direction) {

        const firstCard = track.querySelector('.game-card');

        if (!firstCard) return;

        const cardWidth = firstCard.getBoundingClientRect().width;

        const styles = window.getComputedStyle(track);
        const gap = parseFloat(styles.columnGap) || 0;

        track.scrollBy({
            left: direction * (cardWidth + gap),
            behavior: 'smooth'
        });

    }

    // Flecha derecha
    nextButton.addEventListener('click', function () {
        moveCarousel(1);
    });

    // Flecha izquierda
    prevButton.addEventListener('click', function () {
        moveCarousel(-1);
    });

});
