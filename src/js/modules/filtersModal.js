import { getLocation, fetchSuggestions, userLocation } from './location.js'
import { debounce } from './utils.js'
import { applyFilters } from './filterLogic.js'

const filtersDot = document.querySelector('.active-filters')

let buttonState = 0
function changeBtnTask(button) {
	if (buttonState === 0) {
		button.textContent = 'zastosuj'
	} else if (buttonState === 1) {
		button.textContent = 'resetuj'
	}
}

export function updateActiveDot() {
	if (!filtersDot) return
	let savedFilters = {}
	try {
		savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}
	const hasActiveFilters = Object.values(savedFilters).some(
		val => val !== null && val !== '' && val !== 0 && val !== '0',
	)

	hasActiveFilters ? filtersDot.classList.add('is-active') : filtersDot.classList.remove('is-active')
}

export function initFilters(onFilter, currentSource, currentShelters) {
	//pobieranie settings
	const settingsBtn = document.querySelector('.header__btn--settings')
	const closeSettings = document.querySelector('.modal-settings__control')
	const settingsModal = document.querySelector('.modal-settings')
	// pobieranie filtrow
	const filterOptions = document.querySelectorAll('.modal-settings__option')
	const applySettings = document.querySelector('.modal-settings__apply')

	const minWeightInput = document.querySelector('#weight-min')
	const maxWeightInput = document.querySelector('#weight-max')
	const minAgeInput = document.querySelector('#age-min')
	const maxAgeInput = document.querySelector('#age-max')
	// pobieranie lokalizaji
	const distanceSelect = document.querySelector('.modal-settings__distance-btn')
	// pobieranie paska wyszukiwania
	const searchBar = document.querySelector('.search-bar__input')
	// pobieranie od lokalizacji
	const localizator = document.querySelector('.modal-settings__localizator')
	const label = document.querySelector('.modal-settings__localization')
	const suggestionsList = document.querySelector('.modal-settings__suggestions')

	if (!settingsBtn || !settingsModal) {
		return
	}

	let minWeight = null
	let maxWeight = null
	let minAge = null
	let maxAge = null
	let selectedSize = null
	let selectedGender = null
	let query = ''

	function blockDistanceSelect() {
		if (label.value === '') {
			distanceSelect.disabled = true
			distanceSelect.value = '0'
		} else {
			distanceSelect.disabled = false
		}
	}

	minWeightInput.addEventListener('input', () => {
		minWeight = Number(minWeightInput.value) || null
		buttonState = 0
		changeBtnTask(applySettings)
	})
	maxWeightInput.addEventListener('input', () => {
		maxWeight = Number(maxWeightInput.value) || null
		buttonState = 0
		changeBtnTask(applySettings)
	})
	minAgeInput.addEventListener('input', () => {
		minAge = Number(minAgeInput.value) || null
		buttonState = 0
		changeBtnTask(applySettings)
	})
	maxAgeInput.addEventListener('input', () => {
		maxAge = Number(maxAgeInput.value) || null
		buttonState = 0
		changeBtnTask(applySettings)
	})
	localizator.addEventListener('click', () => {
		getLocation(label, blockDistanceSelect)
		buttonState = 0
		changeBtnTask(applySettings)
	})
	distanceSelect.addEventListener('change', () => {
		buttonState = 0
		changeBtnTask(applySettings)
	})
	const debouncedSearch = debounce(e => {
		fetchSuggestions(e.target.value, suggestionsList, label)
	}, 500)

	label.addEventListener('input', e => {
		debouncedSearch(e)
		buttonState = 0
		changeBtnTask(applySettings)
	})

	label.addEventListener('change', () => {
		blockDistanceSelect()
	})

	document.addEventListener('click', e => {
		if (e.target !== label && e.target !== suggestionsList) {
			suggestionsList.style.display = 'none'
		}
	})

	if (searchBar) {
		searchBar.addEventListener('input', () => {
			query = searchBar.value.toLowerCase().trim()
			let savedFilters = {}
			try {
				savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
			} catch (error) {
				console.error('Błąd odczytu localstorage', error)
			}
			savedFilters.query = query
			const filteredDogs = applyFilters(currentSource(), savedFilters, currentShelters()) 

			onFilter(filteredDogs)
		})
	}

	filterOptions.forEach(filterOption => {
		filterOption.addEventListener('click', () => {
			buttonState = 0
			changeBtnTask(applySettings)
			const filterGroup = filterOption.closest('.modal-settings__group')
			const groupFilterOption = filterGroup.querySelectorAll('.modal-settings__option')
			const isActive = filterOption.classList.contains('selected')
			groupFilterOption.forEach(opt => {
				opt.classList.remove('selected')
			})
			if (!isActive) {
				filterOption.classList.add('selected')
			}
		})
	})

	function saveFiltersToStorage(filters) {
		localStorage.setItem('dogFilters', JSON.stringify(filters))
	}
	function resetFilterState() {
		localStorage.removeItem('dogFilters')
		minWeight = null
		maxWeight = null
		minAge = null
		maxAge = null
		selectedSize = null
		selectedGender = null
		userLocation.latitude = null
		userLocation.longitude = null
		userLocation.city = null
		userLocation.state = null
		query = ''
	}
	function resetFilterUI() {
		filterOptions.forEach(opt => opt.classList.remove('selected'))
		minWeightInput.value = ''
		maxWeightInput.value = ''
		minAgeInput.value = ''
		maxAgeInput.value = ''
		label.value = ''
		distanceSelect.value = 0
	}

	applySettings.addEventListener('click', () => {
		if (buttonState === 0) {
			selectedSize = document.querySelector('.size-group .selected')?.textContent.trim()
			selectedGender = document.querySelector('.gender-group .selected')?.textContent.trim()

			const filters = {
				minWeight,
				maxWeight,
				minAge,
				maxAge,
				size: selectedSize,
				gender: selectedGender,
				query,
				userLatitude: userLocation.latitude,
				userLongitude: userLocation.longitude,
				userCity: userLocation.city,
				userState: userLocation.state,
				maxDistance: distanceSelect.value,
			}
			saveFiltersToStorage(filters)
			if (typeof onFilter === 'function' && typeof currentSource === 'function') {
				const filteredDogs = applyFilters(currentSource(), filters, currentShelters())

				onFilter(filteredDogs)
			}
			settingsModal.classList.remove('active')
			document.body.classList.remove('modal-open')
		} else if (buttonState === 1) {
			if (typeof onFilter === 'function' && typeof currentSource === 'function') {
				onFilter(currentSource())
			}
			resetFilterState()
			resetFilterUI()
			buttonState = 0
			changeBtnTask(applySettings)
		}

		updateActiveDot()
		blockDistanceSelect()
	})

	function loadSavedFilter() {
		let savedFilters = {}
		try {
			savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
		} catch (error) {
			console.error('Błąd odczytu localstorage', error)
		}

		if (!savedFilters) return

		minWeightInput.value = savedFilters.minWeight || ''
		maxWeightInput.value = savedFilters.maxWeight || ''
		minAgeInput.value = savedFilters.minAge || ''
		maxAgeInput.value = savedFilters.maxAge || ''

		minWeight = savedFilters.minWeight
		maxWeight = savedFilters.maxWeight
		minAge = savedFilters.minAge
		maxAge = savedFilters.maxAge
		if (savedFilters.userCity && savedFilters.userState) {
			label.value = `${savedFilters.userCity}, ${savedFilters.userState}`
		} else if (savedFilters.userCity) {
			label.value = savedFilters.userCity
		} else {
			label.value = ''
		}

		if (savedFilters.maxDistance !== undefined) {
			distanceSelect.value = savedFilters.maxDistance
		}

		filterOptions.forEach(option => option.classList.remove('selected'))

		if (savedFilters.size) {
			const sizeOption = [...filterOptions].find(option => option.textContent.trim() === savedFilters.size)
			sizeOption?.classList.add('selected')
		}

		if (savedFilters.gender) {
			const genderOption = [...filterOptions].find(option => option.textContent.trim() === savedFilters.gender)
			genderOption?.classList.add('selected')
		}
	}

	settingsBtn.addEventListener('click', () => {
		let savedFilters = {}
		try {
			savedFilters = JSON.parse(localStorage.getItem('dogFilters')) || {}
		} catch (error) {
			console.error('Błąd odczytu localstorage', error)
		}
		const hasActiveFilters = Object.values(savedFilters).some(
			val => val !== null && val !== '' && val !== 0 && val !== '0',
		)
		hasActiveFilters ? (buttonState = 1) : (buttonState = 0)
		changeBtnTask(applySettings)
		loadSavedFilter()
		settingsModal.classList.add('active')
		document.body.classList.add('modal-open')
		blockDistanceSelect()
	})

	closeSettings.addEventListener('click', () => {
		settingsModal.classList.remove('active')
		document.body.classList.remove('modal-open')
	})
}
