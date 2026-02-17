$(document).ready(function () {
    const $carousel = $("#owl-csel1");

    $carousel.owlCarousel({
        items: 2,
        autoplayTimeout: 3000,
        startPosition: 0,
        rtl: false,
        margin: 50,
        nav: true,
        loop: false,
        center: true,
		navText: [
			'<i class="fa-solid fa-chevron-left"></i>',
			'<i class="fa-solid fa-chevron-right"></i>'
		],
        responsive: {
            0: {
                items: 2,
            },
            576: {
                items: 2,
            },
			992: {
				items: 2
			},
			1200: {
				items: 3
			}
        },
    });

    

});
