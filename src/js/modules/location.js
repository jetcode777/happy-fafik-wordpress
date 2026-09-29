export const userLocation = {
	latitude: null,
	longitude: null,
	city: null,
	state: null,
}

export function getLocation(labelElement, unlockBtn) {
	navigator.geolocation.getCurrentPosition(
		p => {
			userLocation.latitude = p.coords.latitude
			userLocation.longitude = p.coords.longitude

			const URL = `https://photon.komoot.io/reverse?lat=${userLocation.latitude}&lon=${userLocation.longitude}`

			fetch(URL)
				.then(res => {
					if (!res.ok) throw new Error('Błąd przy odczycie lokalizacji')
					return res.json()
				})
				.then(data => {
					if (data.features && data.features.length > 0) {
						const props = data.features[0].properties
						userLocation.city = props.city || props.town || props.village || props.name
						userLocation.state = props.state || ''
						labelElement.value = userLocation.city + (userLocation.state ? ', ' + userLocation.state : '')
						unlockBtn()
					}
				})
				.catch(err => console.error('Błąd połączenia z serwerem API:', err))
		},
		error => console.error('błąd lokalizowania', error),
	)
}
export function fetchSuggestions(query, listElement, inputElement) {
	if (!query || query.trim() === '') {
		listElement.innerHTML = ''
		listElement.style.display = 'none'

		userLocation.latitude = null
		userLocation.longitude = null
		userLocation.city = null
		userLocation.state = null
		return
	}

	userLocation.latitude = null
	userLocation.longitude = null
	userLocation.city = null
	userLocation.state = null

	const URL = `https://photon.komoot.io/api/?q=${encodeURIComponent(
		query,
	)}&osm_tag=place:city&osm_tag=place:town&osm_tag=place:village&limit=10`

	fetch(URL)
		.then(res => {
			if (!res.ok) throw new Error('Błąd połączenia z serwerem API')
			return res.json()
		})
		.then(data => {
			listElement.innerHTML = ''

			if (!data.features || data.features.length === 0) {
				listElement.style.display = 'none'
				return
			}

			const polishResults = data.features
				.filter(feature => {
					const country = feature.properties.country
					return country === 'Polska' || country === 'Poland'
				})
				.slice(0, 5)

			if (polishResults.length === 0) {
				listElement.style.display = 'none'
				return
			}

			polishResults.forEach(feature => {
				const li = document.createElement('li')
				li.className = 'modal-settings__suggestions-item'

				const props = feature.properties
				const coords = feature.geometry.coordinates

				const city = props.city || props.town || props.village || props.name
				const state = props.state || ''

				li.textContent = `${city}, ${state}`

				li.addEventListener('click', () => {
					inputElement.value = city + ', ' + state
					userLocation.latitude = coords[1]
					userLocation.longitude = coords[0]
					userLocation.city = city
					userLocation.state = state

					listElement.innerHTML = ''
					listElement.style.display = 'none'
				})

				listElement.appendChild(li)
			})

			listElement.style.display = 'block'
		})
		.catch(err => {
			console.error('Błąd pobierania podpowiedzi:', err)
		})
}
