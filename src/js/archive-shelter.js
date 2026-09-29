// import { shelters } from './shelters.js'
import { initFilters, updateActiveDot } from './modules/filtersModal.js'
import { applyFilters } from './modules/filterLogic.js'
import { getShelters } from './modules/wpApi.js'

const sheltersContainer = document.querySelector('.archive-shelter__cards-container')

async function init() {
	try {
		let shelters = await getShelters()

		function renderShelters(shelterList) {
			if (!sheltersContainer) return
			sheltersContainer.innerHTML = ''
			const shelterCards = document.createDocumentFragment()
			shelterList.forEach(shelter => {

				
				const redirect = document.createElement('a')
				redirect.href = shelter.link
				// console.log(shelter.link + ' co za gówno');

				const card = document.createElement('article')
				card.classList.add('shelter-card')

				card.addEventListener('click', () => {
					localStorage.setItem('selectedShelterId', shelter.author)
				})
				if (shelter.acf.logo.sizes.small_cards) {
					const cardInterior = document.createElement('img')
					cardInterior.src = shelter.acf.logo.sizes.small_cards
					cardInterior.classList.add('shelter-card__img')
					cardInterior.alt = 'logo schroniska'
					card.appendChild(cardInterior)
				} else {
					const cardInterior = document.createElement('p')
					cardInterior.classList.add('hero-shelter-name')
					cardInterior.textContent = shelter.title.rendered
					card.appendChild(cardInterior)
				}

				redirect.appendChild(card)
				shelterCards.appendChild(redirect)
			})
			sheltersContainer.appendChild(shelterCards)
		}
		let savedFilters = {}

		try {
			savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
		} catch (error) {
			console.error('Błąd odczytu localstorage', error)
		}
		let sheltersToRender
		if (Object.values(savedFilters).some(val => val !== null && val !== '')) {
			sheltersToRender = applyFilters(shelters, savedFilters, shelters)
		} else {
			sheltersToRender = shelters
		}
		renderShelters(sheltersToRender)
		initFilters(
			filteredShelters => renderShelters(filteredShelters),
			() => shelters,
			() => shelters
		)
		updateActiveDot()
	} catch (error) {
		console.error('Bład pobierania danych z bazy danych', error)
	}
}

init()
