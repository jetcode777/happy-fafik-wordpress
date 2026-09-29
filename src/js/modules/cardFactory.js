export function createSmallCard(dog, onClickConfig = {}) {
	const article = document.createElement('article')
	article.classList.add('dog-card', 'dog-card--small')

	article.addEventListener('click', () => {
		localStorage.setItem('selectedDogId', dog.id)
		if (onClickConfig.archiveMode) {
			localStorage.setItem('archiveMode', onClickConfig.archiveMode)
		}
		if (onClickConfig.shelterId) {
			localStorage.setItem('selectedShelterId', onClickConfig.shelterId)
		}
		window.location.href = fafikUrls.discoverDogs
	})
	let image
	if (dog.images?.[0]) {
		image = document.createElement('img')
		image.classList.add('dog-card__image')
		image.src = dog.images[0]
		image.alt = dog.name || 'Piesek'
	} else {
		image = document.createElement('div')
		image.classList.add('dog-card__image')
		image.style.backgroundColor = '#000'
	}

	const content = document.createElement('div')
	content.classList.add('dog-card__content')

	const dogName = document.createElement('h3')
	dogName.classList.add('dog-card__name')
	dogName.textContent = dog.title.rendered || 'Brak nazwy'

	const ul = document.createElement('ul')
	ul.classList.add('dog-card-traits')
	;['size', 'gender'].forEach(trait => {
		const li = document.createElement('li')
		li.classList.add('dog-card__trait')
		li.textContent = dog.acf[trait] || '-'
		ul.appendChild(li)
	})

	const weightLi = document.createElement('li')
	weightLi.classList.add('dog-card__trait')
	weightLi.textContent = dog.acf.weight ? dog.acf.weight + ' kg' : '-'
	ul.appendChild(weightLi)

	content.appendChild(dogName)
	content.appendChild(ul)
	article.appendChild(image)
	article.appendChild(content)

	return article
}
