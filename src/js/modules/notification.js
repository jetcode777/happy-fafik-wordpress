const notificationModal = document.querySelector('.modal-notifications')
const notificationHolder = document.querySelector('.modal-notifications__holder')
const closeNotification = document.querySelector('.modal-notifications__close')
const notificationBtn = document.querySelector('.header__btn--notifications')
const notificationsDot = document.querySelector('.new-notifications')

if (!notificationModal || !notificationHolder || !closeNotification || !notificationBtn || !notificationsDot)
	throw new Error('Brak elementów DOM')

export function newNotification(title, content, disposable = false) {
	if (!title || !content) return
	let activeNotifications = []
	let disposableNotifications = []
	try {
		disposableNotifications = JSON.parse(localStorage.getItem('disposableNotifications')) || []
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}

	const isDisposable = disposableNotifications.some(
		disposable => disposable.title === title && disposable.content === content,
	)

	if (isDisposable) {
		return
	}
	try {
		activeNotifications = JSON.parse(localStorage.getItem('notifications')) || []
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}

	activeNotifications.push({
		title: title,
		content: content,
	})
	localStorage.setItem('notifications', JSON.stringify(activeNotifications))
	createNotification()

	if (disposable) {
		disposableNotifications.push({
			title: title,
			content: content,
		})
		localStorage.setItem('disposableNotifications', JSON.stringify(disposableNotifications))
	}


}



function createNotification() {
	let activeNotifications = []
	try {
		activeNotifications = JSON.parse(localStorage.getItem('notifications')) || []
	} catch (error) {
		console.error('Błąd odczytu localstorage', error)
	}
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
