import { dogs } from './dogs.js'
import { initFilters, updateActiveDot } from './modules/filtersModal.js'
import { applyFilters } from './modules/filterLogic.js'
import { createSmallCard } from './modules/cardFactory.js'
import { getDogs, getMedia } from './modules/wpApi.js'
import { getShelters } from './modules/wpApi.js'

const emptyCardsContainerInfo = document.querySelector('.archive-dog__empty-cards-container-info')
const archiveDogContainer = document.querySelector('.archive-dog__cards-container')

const likedSelected = document.querySelector('.archive-dog__liked')

const buttonsSwitch = document.querySelectorAll('.button-switch')

async function init() {
	const dogs = await getDogs()
	const shelters = await getShelters()

	function getDogsByMode() {
		if (!likedSelected) return
		const isLiked = likedSelected.classList.contains('selected')
		const mode = isLiked ? 'liked' : 'rejected'
		const storageKey = isLiked ? 'likedDogs' : 'rejectedDogs'
		let choosedIds = []
		try {
			choosedIds = JSON.parse(localStorage.getItem(storageKey)) || []
		} catch (error) {
			console.error('Błąd odczytu localstorage', error)
		}

		localStorage.setItem('archiveMode', mode)

		return {
			mode,
			choosedTypeDogs: dogs.filter(dog => choosedIds.includes(dog.id)),
		}
	}

	async function renderArchiveDogs(dogData) {
		const promises = dogData.map(dog => getMedia(dog.id))
		const imagesPerDog = await Promise.all(promises)
		if (!archiveDogContainer) return
		const smallCards = document.createDocumentFragment()
		dogData.forEach((rdog, index) => {
			smallCards.appendChild(createSmallCard(rdog, imagesPerDog[index]))
		})
		archiveDogContainer.innerHTML = ''
		archiveDogContainer.appendChild(smallCards)
	}

	function updateUI(filteredList, fullList, mode) {
		archiveDogContainer.innerHTML = ''
		const dogData = getDogsByMode()
		if (fullList.length === 0) {
			emptyCardsContainerInfo.innerHTML = `
		<p class="archive-dog__empty">Tutaj pojawią się pieski, które zostały ${
			dogData.mode === 'liked' ? 'polubione' : 'odrzucone'
		}</p>
		`
			return
		}

		if (filteredList.length === 0) {
			emptyCardsContainerInfo.innerHTML = `
		<p class="archive-dog__empty">Brak piesków dla zastosowanych filtrów</p>
		`
			return
		}

		emptyCardsContainerInfo.innerHTML = ''
		renderArchiveDogs(filteredList)
	}

	function renderArchive() {
		if (!emptyCardsContainerInfo || !archiveDogContainer) return
		const dogData = getDogsByMode()
		if (!dogData) return
		let savedFilters = {}
		try {
			savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
		} catch (error) {
			console.error('Błąd odczytu localstorage', error)
		}

		const dogsToRender = Object.values(savedFilters).some(val => val !== null && val !== '')
			? applyFilters(dogData.choosedTypeDogs, savedFilters, shelters)
			: dogData.choosedTypeDogs

		updateUI(dogsToRender, dogData.choosedTypeDogs, dogData.mode)
	}

	buttonsSwitch?.forEach(btn => {
		btn.addEventListener('click', () => {
			buttonsSwitch?.forEach(b => {
				b.classList.remove('selected')
			})
			btn.classList.add('selected')
			renderArchive()
		})
	})

	renderArchive()

	initFilters(
		filteredDogs => {
			if (!emptyCardsContainerInfo || !archiveDogContainer) return
			const dogData = getDogsByMode()
			updateUI(filteredDogs, dogData.choosedTypeDogs, dogData.mode)
		},
		() => {
			const data = getDogsByMode()
			return data?.choosedTypeDogs ?? []
		},
		() => shelters,
	)
}

init()
updateActiveDot()
