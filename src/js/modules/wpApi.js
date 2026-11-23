export function getDogs() {
	const URL = '/wp-json/wp/v2/dog?per_page=100'

	return fetch(URL).then(res => {
		if (!res.ok) throw new Error('Błąd przy pobieraniu piesków z bazy danych')
		return res.json()
	})
}

export function getShelters() {
	const URL = '/wp-json/wp/v2/shelter?per_page=100'

	return fetch(URL).then(res => {
		if (!res.ok) throw new Error('Błąd przy pobieraniu schronisk z bazy danych')
		return res.json()
	})
}

export function getMedia(dogID) {
	const URL = `/wp-json/wp/v2/media?parent=${dogID}&per_page=100`

	return fetch(URL).then(res => {
		if (!res.ok) throw new Error('Błąd przy pobieraniu zdjęć z bazy danych')
		return res.json()
	})
}
