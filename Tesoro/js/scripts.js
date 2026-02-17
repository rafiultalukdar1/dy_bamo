$(document).ready(function() {	

	// Scroll to Top
	$(".scrolltotop").click(function(){
        $("html").animate({"scrollTop" : "0px"}, 1200)
    });
    jQuery(window).scroll(function(){
        var upto = jQuery(window).scrollTop();
        if(upto > 500) {
            jQuery('.scrolltotop').fadeIn(700);
        } else {
            jQuery('.scrolltotop').fadeOut(700);
        }
    });

    // wow js hook -----------
    new WOW().init();

    // Menu Accordion
    $(".mobile-sidebar-items a").click(function (e) {
        e.preventDefault(); 
        const isActive = $(this).hasClass("active");
        $(".mobile-sidebar-items a").removeClass("active").find("i").removeClass("rotate");
        $(".mobile-sidebar-items .mobile-sub-menu").slideUp(400);
        if (!isActive) {
            $(this).addClass("active").find("i").addClass("rotate");
            $(this).next(".mobile-sub-menu").slideDown(400);
        }
    })

    // Owl-carousel
    $("#owl-csel1").owlCarousel({ 
        items: 1,
        autoplay: true,
        autoplayTimeout: 5000,
        startPosition: 0,
        loop: true,
        dots: true,
        nav: true,
        navText: [
            '<img src="images/left-angel.png" alt="">',
            '<img src="images/right-angel.png" alt="">',
        ],
    });

    $("#owl-csel2").owlCarousel({ 
        items: 5,
        margin: 55,
        autoplay: true,
        autoplayTimeout: 2200,
        startPosition: 0,
        loop: true,
        responsive: {
            375: {
                items: 2,
                margin: 15,
            },
            576: {
                items: 3,
                margin: 30,
            },
            768: {
                items: 4,
                margin: 45,
            },
            992: {
                items: 5,
            }
        }
    });
      
    $("#owl-csel3").owlCarousel({ 
        items: 4,
        margin: 36,
        autoplay: true,
        autoplayTimeout: 3200,
        startPosition: 0,
        loop: true,
        responsive: {
            375: {
                items: 2,
                margin: 15,
                nav: true,
                navText: [
                    '<img src="images/win-larrow.png" alt="">',
                    '<img src="images/win-rarrow.png" alt="">',
                ],
                
            },
            576: {
                items: 2,
                nav: true,
                navText: [
                    '<img src="images/win-larrow.png" alt="">',
                    '<img src="images/win-rarrow.png" alt="">',
                ],
            },
            768: {
                items: 3,
            },
            992: {
                items: 3,
            },
            1200: {
                items: 4,
            }
        }
    });


    // timer
    let totalSeconds = (2 * 86400) + (6 * 3600) + (5 * 60) + 30;
    function updateCountdown() {
        if (totalSeconds <= 0) return clearInterval(interval);
        let days = String(Math.floor(totalSeconds / 86400)).padStart(2, "0");
        let hours = String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, "0");
        let minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
        let seconds = String(totalSeconds % 60).padStart(2, "0");
        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;
        totalSeconds--;
    }
    const interval = setInterval(updateCountdown, 1000);
    updateCountdown();













	


	
		
});
