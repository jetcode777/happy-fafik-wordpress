const swiperConfig = {
	direction: 'horizontal',
	loop: true,
	spaceBetween: 0,
	slidesPerView: 1,
	watchOverflow: true,

	pagination: {
		el: '.swiper-pagination',
	},
	autoplay: {
		delay: 5000,
		disableOnInteraction: false,
	},
}

export let swiper = new Swiper('.swiper', swiperConfig)
export function reinitSwiper() {
	swiper.destroy(true, true)
	swiper = new Swiper('.swiper', swiperConfig)
}
