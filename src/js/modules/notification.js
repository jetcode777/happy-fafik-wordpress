const notificationModal = document.querySelector('.modal-notifications')
const notificationHolder = document.querySelector('.modal-notifications__holder')
const closeNotification = document.querySelector('.modal-notifications__close')
const notificationBtn = document.querySelector('.header__btn--notifications')
const notificationsDot = document.querySelector('.new-notifications')

if (!notificationModal || !notificationHolder || !closeNotification || !notificationBtn || !notificationsDot)
	throw new Error('Brak elementów DOM')

export function newNotification(title, content) {
	if (!title || !content) return
	let activeNotifications = []
	let archiveNotifications = []
	try {
		activeNotifications = JSON.parse(localStorage.getItem('notifications')) || []
		archiveNotifications = JSON.parse(localStorage.getItem('archiveNotifications')) || []
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}

	const isAlreadyArchived = archiveNotifications.some(archive => archive.title === title && archive.content === content)

	const isCurrentlyActive = activeNotifications.some(active => active.title === title && active.content === content)

	if (isAlreadyArchived || isCurrentlyActive) {
		return
	}

	activeNotifications.push({
		title: title,
		content: content,
	})
	localStorage.setItem('notifications', JSON.stringify(activeNotifications))
	createNotification()
}

// newNotification('jan', 'papiez')
// newNotification('karol', 'wojtyla')

function historyChecking() {
	let activeNotifications = []
	try {
		activeNotifications = JSON.parse(localStorage.getItem('notifications')) || []
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}

	if (activeNotifications.length === 0) return
	let archiveNotifications = []
	try {
		archiveNotifications = JSON.parse(localStorage.getItem('archiveNotifications')) || []
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}
	let hasChanges = false

	activeNotifications.forEach(active => {
		const alreadyExist = archiveNotifications.some(
			archive => archive.title === active.title && archive.content === active.content,
		)

		if (!alreadyExist) {
			archiveNotifications.push(active)
			hasChanges = true
		}
	})
	if (hasChanges) {
		localStorage.setItem('archiveNotifications', JSON.stringify(archiveNotifications))
	}
	return hasChanges
}

function createNotification() {
	let activeNotifications = []
	try {
		activeNotifications = JSON.parse(localStorage.getItem('notifications')) || []
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}
	historyChecking()
	notificationHolder.innerHTML = ''

	if (activeNotifications.length === 0) {
		const defaultP = document.createElement('p')
		defaultP.classList.add('modal-notifications__default-message')
		defaultP.textContent = 'Brak nowych powiadomień'
		notificationHolder.appendChild(defaultP)
		notificationsDot.classList.remove('is-active')
	} else {
		activeNotifications.forEach(notification => {
			const message = document.createDocumentFragment()
			const notificationMessage = document.createElement('div')
			notificationMessage.classList.add('modal-notifications__message')
			const notificationTitle = document.createElement('h3')
			notificationTitle.classList.add('modal-notifications__message-title')
			notificationTitle.textContent = notification.title
			const notificationContent = document.createElement('p')
			notificationContent.classList.add('modal-notifications__message-content')
			notificationContent.textContent = notification.content
			notificationMessage.appendChild(notificationTitle)
			notificationMessage.appendChild(notificationContent)
			message.appendChild(notificationMessage)
			notificationHolder.appendChild(message)
			notificationsDot.classList.add('is-active')
		})
	}
}

closeNotification.addEventListener('click', () => {
	notificationModal.classList.remove('active')
	localStorage.removeItem('notifications')
	createNotification()
})
notificationBtn.addEventListener('click', () => {
	notificationModal.classList.add('active')
})
createNotification()
