// import { shelters } from './shelters.js'
// import { dogs } from './dogs.js'
import { initFilters, updateActiveDot } from './modules/filtersModal.js'
import { applyFilters } from './modules/filterLogic.js'
import { createSmallCard } from './modules/cardFactory.js'
import { getDogs, getMedia } from './modules/wpApi.js'
import { getShelters } from './modules/wpApi.js'

// ---------------------------------------------

const shelterName = document.querySelector('.shelter__name')
const shelterImageHero = document.querySelector('.shelter__img')
const shelterContactContents = document.querySelectorAll('.contact-content')
const shelterContactItems = document.querySelectorAll('.shelter__contact-item')
const dogCardsContainer = document.querySelector('.dog-cards-container')

// const selectedShelterId = Number(localStorage.getItem('selectedShelterId'))

async function init() {
	let shelters = await getShelters()
	let dogs = await getDogs()

	const shelter = shelters.find(s => s.id === Number(singleShelterData.id))

	if (!shelter) {
		window.location.href = './archive-shelter.html'
		throw new Error('Shelter not found')
	}

	const shelterDogs = dogs.filter(dog => dog.author === shelter.author)

	const promises = shelterDogs.map(dog => getMedia(dog.id))

	const imagesPerDog = await Promise.all(promises)

	const imagesById = {}
	shelterDogs.forEach((dog, i) => {
		imagesById[dog.id] = imagesPerDog[i]
	})

	function renderShelterDogs(dogData) {
		if (!dogCardsContainer) return
		if (dogData.length === 0) {
			dogCardsContainer.innerHTML =
				shelterDogs.length === 0
					? `<p class="shelter__empty-dogs">To schronisko nie ma piesków</p>`
					: `<p class="shelter__empty-dogs">Brak piesków dla zastosowanych filtrów</p>`
			return
		}
		const smallCards = document.createDocumentFragment()
		dogData.forEach((sdog) => {
			smallCards.appendChild(
				createSmallCard(sdog, imagesById[sdog.id], {
					archiveMode: 'shelter',
					shelterId: shelter.author,
				}),
			)
		})
		dogCardsContainer.innerHTML = ''
		dogCardsContainer.appendChild(smallCards)
	}

	let savedFilters = {}
	try {
		savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
	} catch (error) {
		console.error('Błąd pobierania z localstorage', error)
	}

	const savedFiltersDogs = applyFilters(shelterDogs, savedFilters, shelters)

	Object.values(savedFilters).some(val => val !== null && val !== '')
		? renderShelterDogs(savedFiltersDogs)
		: renderShelterDogs(shelterDogs)

	initFilters(
		filteredDogs => {
			renderShelterDogs(filteredDogs)
		},
		() => shelterDogs,
		() => shelters,
	)
	updateActiveDot()
}

function initMap() {
	const mapEl = document.querySelector('.acf-map')
	if (!mapEl) return

	const markerEl = mapEl.querySelector('.marker')
	if (!markerEl) return

	const position = {
		lat: parseFloat(markerEl.dataset.lat),
		lng: parseFloat(markerEl.dataset.lng),
	}

	const map = new google.maps.Map(mapEl, {
		center: position,
		zoom: Number(mapEl.dataset.zoom) || 16,
	})

	new google.maps.Marker({ position, map })
}

initMap()

init()
