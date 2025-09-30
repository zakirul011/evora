(function ($) {
	"use strict";

  //========== PRELOADER ==========>
	$(window).on('load', function (event) {
		$('.preloader').delay(500).fadeOut(500);
	});
  //========== PRELOADER// ==========>

  
  //========== CLONE MANU TO SIDEBAR ==========>
	const mainmenu = document.querySelectorAll('.mainmenu')
	mainmenu.forEach(wrap => {
		let linkUl = wrap.querySelector('ul')
		let sidebarMenu = document.querySelector('.sidebar-menu')
		sidebarMenu.appendChild(linkUl.cloneNode(true))
	});

	// sidebar menu clicking event
	const resBar = document.querySelectorAll(
		".humberger-bar, .sidebar-slide-overlay"
	);
	resBar.forEach((btn) => {
		btn.addEventListener("click", () => {
			sidebarMenuAction();
		});
	});
	function sidebarMenuAction() {
		for (let i = 0; i < resBar.length; i++) {
			resBar[i].classList.toggle("active");
		}
		document.querySelector(".sidebar-slide").classList.toggle("active");
	}
  //========== CLONE MANU TO SIDEBAR ==========>


  //========== STICKY HEADER, BACK TO TOP ==========>	
	const headerArea = document.querySelectorAll('.header-area')
	headerArea.forEach(area => { 
		let height;
		window.addEventListener('resize', ()=>{addHeaderHeight()})
		window.addEventListener('load', ()=>{addHeaderHeight()})
		function addHeaderHeight() {
			height = area.clientHeight
			document.documentElement.style.setProperty('--header-h', height + 'px')
		}
		window.addEventListener('scroll', ()=>{
			if (window.scrollY > height) {
					area.classList.add('sticky')
					setTimeout(() => {
						addHeaderHeight()
					}, 500);
			}else{
					area.classList.remove('sticky')
					setTimeout(() => {
						addHeaderHeight()
					}, 500);
			}
		})
	});
  //========== STICKY HEADER, BACK TO TOP// ==========>

  //========== MODAL// ==========>
  const modal = document.querySelectorAll('.modal');
  modal.forEach(wrap => {
		let trigger = document.querySelectorAll('.modal-open, .modal-close');
		trigger.forEach(btn => {
			btn.addEventListener('click', ()=>{
				wrap.classList.toggle('active');
			})
		});
  });
  //========== MODAL// ==========>

  //========== HERO SLIDER ==========>
	$('.hero-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		autoplay: true,
		autoplaySpeed: 10000,
		asNavFor: '.hero-text-slider',
		dots: false,
		fade: true,
		arrows: true,
		appendArrows: '.hero-controll .slick-contain',
		prevArrow: '<button type="button" class="slick-prev sq-icon"><i class="fa-regular fa-arrow-left"></i></button>',
		nextArrow: '<button type="button" class="slick-next sq-icon"><i class="fa-regular fa-arrow-right"></i></button>',
	});
	$('.hero-text-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		asNavFor: '.hero-slider',
		dots: false,
		fade: true,
		arrows: false,
	});
  //========== HERO SLIDER// ==========>

  //========== FEATURE SLIDER ==========>
	$('.feature-slider').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		dots: true,
		arrows: false,
	});
  //========== FEATURE SLIDER// ==========>

})(jQuery);