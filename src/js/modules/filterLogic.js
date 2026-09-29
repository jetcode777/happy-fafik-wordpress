import { shelters } from '../shelters.js'
import { calculateDistance, debounce, normalizeText } from './utils.js'
import { getShelters } from './wpApi.js'




	function getValidShelters(allShelters, filters) {
	if (!filters.userLatitude || !filters.userLongitude || filters.maxDistance === 'infinity') return allShelters

	const maxDistance = Number(filters.maxDistance)

	return allShelters.filter(shelter => {
		if (maxDistance === 0) {
			const shelterCity = normalizeText(shelter.acf.location.city)
			const shelterState = normalizeText(shelter.acf.location.state)
			const userCity = normalizeText(filters.userCity)
			const userState = normalizeText(filters.userState)

			const matchingCity = shelterCity === userCity
			const matchingState = shelterState === userState

			return matchingCity && matchingState
		} else {
			const distance = calculateDistance(filters.userLatitude, filters.userLongitude, shelter.acf.location.lat, shelter.acf.location.lng)
			return distance <= maxDistance
		}
	})
}




export function applyFilters(source, filters, allShelters) { 
	if (!source || source.length === 0) return []
	function matchFullText(item) {
		const itemText = Object.values(item).join(' ').toLowerCase()
		const searchWords = filters.query ? filters.query.toLowerCase().trim().split(/\s+/) : []
		return searchWords.length === 0 || searchWords.every(word => itemText.includes(word))
	}

	const validShelters = getValidShelters(allShelters, filters)

	

	if (source[0].type !== 'dog') {
		const validSheltersIds = validShelters.map(shelter => shelter.id)
		return source.filter(shelter => {
			const matchLocation = validSheltersIds.includes(shelter.id)
			const matchQuery = matchFullText(shelter)
			return matchLocation && matchQuery
		})
	}
	const validAuthorsIds = validShelters.map(shelter => shelter.author)
	let filteredDogs = source.filter(dog => validAuthorsIds.includes(dog.author))

	filteredDogs = filteredDogs.filter(dog => {
		const matchSize = !filters.size || dog.acf.size === filters.size
		const matchGender = !filters.gender || dog.acf.gender === filters.gender
		const matchMinWeight = !filters.minWeight || dog.acf.weight >= filters.minWeight
		const matchMaxWeight = !filters.maxWeight || dog.acf.weight <= filters.maxWeight
		const matchMinAge = !filters.minAge || dog.acf.age >= filters.minAge
		const matchMaxAge = !filters.maxAge || dog.acf.age <= filters.maxAge
		const matchQuery = matchFullText(dog)

		return matchSize && matchGender && matchMinWeight && matchMaxWeight && matchMinAge && matchMaxAge && matchQuery
	})
	return filteredDogs
}
