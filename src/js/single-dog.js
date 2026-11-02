import { swiper, reinitSwiper } from './modules/swiper.js'
// import { dogs } from './dogs.js'
import { initFilters, updateActiveDot } from './modules/filtersModal.js'
import { applyFilters } from './modules/filterLogic.js'
import { newNotification } from './modules/notification.js'
import { getDogs } from './modules/wpApi.js'
import { getShelters } from './modules/wpApi.js'
import { getMedia } from './modules/wpApi.js'
import { getWalkModal } from './modules/walkRequest.js'



const swiperWrapper = document.querySelector('.swiper-wrapper')

const cardContent = document.querySelector('.dog-card__content')
const dogCard = document.querySelector('.dog-card')
const backward = document.querySelector('.dog-card__backward')
const cardsHeader = document.querySelector('.cards-header')

const dogName = document.querySelector('.dog-card__name')
const shortBio = document.querySelector('.dog-card__short-bio')
const titleCard = document.querySelector('.dog-card__title')
const dogTraits = document.querySelectorAll('.dog-card__trait')
const dogDescription = document.querySelector('.dog-card__description')

const mainPageLink = document.querySelector('.footer__link--main')

const likeDog = document.querySelector('.dog-card__like')
const rejectDog = document.querySelector('.dog-card__reject')

const getWalkButton = document.querySelector('.dog-card__get-walk')

const emptySingleDog = document.querySelector('.single-dog-empty')

let allDogsInContext = []
let currentDogs = []
let currentDogIndex = 0

if (
	!cardContent ||
	!dogCard ||
	!backward ||
	!emptySingleDog ||
	!dogName ||
	!shortBio ||
	!titleCard ||
	!dogDescription ||
	!swiperWrapper ||
	!likeDog ||
	!rejectDog
) {
	throw new Error('Brak wymaganych elementów DOM')
}

async function init() {
	try{

		let dogs = await getDogs()
		let shelters = await getShelters()

	// swiper
	cardContent.addEventListener('click', () => {
		dogCard.classList.add('active-dog-card')
		swiper.autoplay.stop()
		setTimeout(() => {
			swiper.updateSize()
			swiper.update()
		}, 400)
	})

	backward.addEventListener('click', () => {
		dogCard.classList.remove('active-dog-card')
		swiper.autoplay.start()
	})

	// usecase
	function showEndMessage(mode) {
		dogCard.style.display = 'none'
		if (allDogsInContext.length > 0 && currentDogs.length === 0) {
			emptySingleDog.textContent = 'Brak piesków dla zastosowanych filtrów'
			return
		}

		if (mode === 'liked') {
			emptySingleDog.textContent = 'Wszystkie polubione pieski zostały przejrzane'
		} else if (mode === 'rejected') {
			emptySingleDog.textContent = 'Wszystkie odrzucone pieski zostały przejrzane'
		} else if (mode === 'shelter') {
			emptySingleDog.textContent = 'Wszystkie pieski tego schroniska zostały przejrzane'
		} else {
			emptySingleDog.textContent = 'Brak nowych piesków do wyświetlania'
		}
	}

	// dogs

	function loadDogs() {
		const selectedDogIdRaw = localStorage.getItem('selectedDogId')
		const mode = localStorage.getItem('archiveMode')
		const selectedShelterId = Number(localStorage.getItem('selectedShelterId'))
		let liked = []
		let rejected = []
		try {
			liked = JSON.parse(localStorage.getItem('likedDogs')) || []
			rejected = JSON.parse(localStorage.getItem('rejectedDogs')) || []
		} catch (error) {
			console.error('Błąd pobierania z localstorage', error)
		}

		if (mode === 'liked') {
			allDogsInContext = dogs.filter(d => liked.includes(d.id))
			cardsHeader.textContent = 'Polubione pieski:'
		} else if (mode === 'rejected') {
			allDogsInContext = dogs.filter(d => rejected.includes(d.id))
			cardsHeader.textContent = 'Odrzucone pieski:'
		} else if (mode === 'shelter') {
			allDogsInContext = dogs.filter(d => d.author === selectedShelterId)
			cardsHeader.textContent = 'Pieski schroniska:'
		} else {
			const excluded = [...rejected, ...liked].map(Number)
			allDogsInContext = dogs.filter(d => !excluded.includes(d.id))
			cardsHeader.textContent = 'Nowe pieski:'
		}

		let savedFilters = {}
		try {
			savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
		} catch (error) {
			console.error('Błąd pobierania z localstorage', error)
		}

		if (Object.values(savedFilters).some(val => val !== null && val !== '')) {
			currentDogs = applyFilters(allDogsInContext, savedFilters, shelters)
		} else {
			currentDogs = [...allDogsInContext]
		}

		if (selectedDogIdRaw !== null) {
			const selectedDogId = Number(selectedDogIdRaw)
			const index = currentDogs.findIndex(d => d.id === selectedDogId)
			if (index !== -1) {
				currentDogIndex = index
			}
			localStorage.removeItem('selectedDogId')
		}
	}

	async function renderDog() {
		const mode = localStorage.getItem('archiveMode') 
		const dog = currentDogs[currentDogIndex]
		if (!dog) {
			showEndMessage(mode)
			return
		}

		dogCard.style.display = ''
		emptySingleDog.textContent = ''

		dogName.textContent = (dog.title.rendered || 'Brak nazwy') + ' ' + (dog.acf.age || '')
		shortBio.textContent = dog.acf.short_desc || 'Brak opisu'
		titleCard.textContent = (dog.title.rendered || 'Brak nazwy') + ' ' + (dog.acf.age || '')
		if (dogTraits.length >= 3) {
			dogTraits[0].textContent = dog.acf.size || '-'
			dogTraits[1].textContent = dog.acf.weight ? dog.acf.weight + 'kg' : '-'
			dogTraits[2].textContent = dog.acf.gender || '-'
		}
		dogDescription.textContent = dog.acf.description || 'Brak opisu'

		swiperWrapper.innerHTML = ''
		const fragment = document.createDocumentFragment()

		const images = await getMedia(dog.id)

		if (images?.length > 0) {
			images.forEach(img => {
				const slide = document.createElement('div')
				slide.classList.add('swiper-slide')
				const image = document.createElement('img')
				image.classList.add('dog-card__image')
				
				image.src = img.media_details.sizes['dog-discover']?.source_url || img.source_url
				image.alt = dog.title.rendered

				slide.appendChild(image)
				fragment.appendChild(slide)
			})
		} else {
			const slide = document.createElement('div')
			slide.classList.add('swiper-slide')
			slide.style.backgroundColor = '#000'
			fragment.appendChild(slide)
		}

		swiperWrapper.appendChild(fragment)

		reinitSwiper()

		// tutaj zapis shelterid do localstorage
		if (dog.author || dog.author == 0) {
			localStorage.setItem('selectedShelterId', dog.author)
		} else {
			throw new Error('Dog doesnt have assigned shelter id')
		}
	}

	initFilters(
		filteredDogs => {
			currentDogs = filteredDogs
			currentDogIndex = 0
			renderDog()
		},
		() => allDogsInContext,
		() => shelters
	)

	// action Like/rejectDog

	function handleAction(type) {
		const dog = currentDogs[currentDogIndex]
		if (!dog) return

		let liked = []
		let rejected = []
		try {
			liked = JSON.parse(localStorage.getItem('likedDogs')) || []
			rejected = JSON.parse(localStorage.getItem('rejectedDogs')) || []
		} catch (error) {
			console.error('Błąd pobierania z localstorage', error)
		}

		if (type === 'like') {
			const updatedRejected = rejected.filter(id => id !== dog.id)
			if (!liked.includes(dog.id)) liked.push(dog.id)

			localStorage.setItem('likedDogs', JSON.stringify(liked))
			localStorage.setItem('rejectedDogs', JSON.stringify(updatedRejected))
		} else {
			const updatedLiked = liked.filter(id => id !== dog.id)
			if (!rejected.includes(dog.id)) rejected.push(dog.id)

			localStorage.setItem('likedDogs', JSON.stringify(updatedLiked))
			localStorage.setItem('rejectedDogs', JSON.stringify(rejected))
		}
		const mode = localStorage.getItem('archiveMode')
		if (mode === 'liked') {
			if (type === 'reject') {
				currentDogIndex = 0
			} else {
				currentDogIndex++
			}
		} else if (mode === 'rejected') {
			if (type === 'like') {
				currentDogIndex = 0
			} else {
				currentDogIndex++
			}
		} else if (mode === 'shelter') {
			currentDogIndex++
		} else {
			currentDogIndex = 0
		}

		loadDogs()
		renderDog()
	}

	likeDog.addEventListener('click', () => {
		handleAction('like')
		newNotification(
			'Polubiono pieska!',
			'Polubione psy możesz przeglądać w archiwum psów (guzik z ikonką pieska na dole strony)',
			true
		)
	})
	rejectDog.addEventListener('click', () => handleAction('reject'))

	mainPageLink.addEventListener('click', () => {
		localStorage.setItem('archiveMode', 'newDogs')
		currentDogIndex = 0
		loadDogs()
		renderDog()
	})
	const incomingDogId = localStorage.getItem('selectedDogId')
	if (incomingDogId === null) {
		localStorage.setItem('archiveMode', 'newDogs')
		localStorage.removeItem('selectedShelterId')
	}
	loadDogs()
	renderDog()
	updateActiveDot()
	getWalkModal(() => currentDogs[currentDogIndex])

		
	} catch (error){
		console.error('błąd przy połączeniu z bazą danych', error)
	}
	
	
}

init()
