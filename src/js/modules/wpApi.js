export function getDogs() {
	const URL = 'http://happy-fafik.local/wp-json/wp/v2/dog'

	return fetch(URL)
		.then(res => {
			if (!res.ok) throw new Error('Błąd przy pobieraniu piesków z bazy danych')
			return res.json()
		})
		
}

export function getShelters(){
    const URL = 'http://happy-fafik.local/wp-json/wp/v2/shelter'

    return fetch(URL)
    .then(res =>{
        if(!res.ok) throw new Error('Błąd przy pobieraniu schronisk z bazy danych')
            return res.json()
    })
}