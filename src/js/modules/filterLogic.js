import { shelters } from '../shelters.js'
import { calculateDistance, debounce, normalizeText } from './utils.js'

function getValidShelters(allShelters, filters) {
	if (!filters.userLatitude || !filters.userLongitude || filters.maxDistance === 'infinity') return allShelters

	const maxDistance = Number(filters.maxDistance)

	return allShelters.filter(shelter => {
		if (maxDistance === 0) {
			const shelterCity = normalizeText(shelter.city)
			const shelterState = normalizeText(shelter.state)
			const userCity = normalizeText(filters.userCity)
			const userState = normalizeText(filters.userState)

			const matchingCity = shelterCity === userCity
			const matchingState = shelterState === userState

			return matchingCity && matchingState
		} else {
			const distance = calculateDistance(filters.userLatitude, filters.userLongitude, shelter.lat, shelter.lon)
			return distance <= maxDistance
		}
	})
}

export function applyFilters(source, filters) {
	if (!source || source.length === 0) return []
	function matchFullText(item) {
		const itemText = Object.values(item).join(' ').toLowerCase()
		const searchWords = filters.query ? filters.query.toLowerCase().trim().split(/\s+/) : []
		return searchWords.length === 0 || searchWords.every(word => itemText.includes(word))
	}

	const validShelters = getValidShelters(shelters, filters)
	const validSheltersIds = validShelters.map(shelter => shelter.id)

	if (!source[0].hasOwnProperty('weight')) {
		return source.filter(shelter => {
			const matchLocation = validSheltersIds.includes(shelter.id)
			const matchQuery = matchFullText(shelter)
			return matchLocation && matchQuery
		})
	}

	let filteredDogs = source.filter(dog => validSheltersIds.includes(dog.shelterId))

	filteredDogs = filteredDogs.filter(dog => {
		const matchSize = !filters.size || dog.size === filters.size
		const matchGender = !filters.gender || dog.gender === filters.gender
		const matchMinWeight = !filters.minWeight || dog.weight >= filters.minWeight
		const matchMaxWeight = !filters.maxWeight || dog.weight <= filters.maxWeight
		const matchMinAge = !filters.minAge || dog.age >= filters.minAge
		const matchMaxAge = !filters.maxAge || dog.age <= filters.maxAge
		const matchQuery = matchFullText(dog)

		return matchSize && matchGender && matchMinWeight && matchMaxWeight && matchMinAge && matchMaxAge && matchQuery
	})
	return filteredDogs
}
