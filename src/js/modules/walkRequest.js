import { newNotification } from "./notification"

const contactModal = document.querySelector('.modal-walk-request')
const closeFormButton = document.querySelector('.modal-walk-request__close')
const getWalkButton = document.querySelector('.dog-card__get-walk')
const walkRequestForm = document.querySelector('#walk-request-form')
const dogID = document.querySelector('#walk-dog-id')
const submitButton = walkRequestForm.querySelector('button[type="submit"]')


export function getWalkModal(getCurrentDog){
    getWalkButton.addEventListener('click', () =>{
        contactModal.classList.add('active')
        dogID.value = getCurrentDog().id
    })
    closeFormButton.addEventListener('click', () =>{
        contactModal.classList.remove('active')
    })

    walkRequestForm.addEventListener('submit', async event =>{
        event.preventDefault()
        submitButton.disabled = true
        submitButton.textContent = 'Wysyłanie...'
        const data = Object.fromEntries(new FormData(walkRequestForm))
        try{
            const res = await fetch(fafikWalk.url, {
            method: 'POST',
            headers: {'Content-type': 'application/json'},
            body: JSON.stringify(data)
        })
        const result = await res.json()

        if(res.ok){
            newNotification(
                        'Udało się!',
                        'Twoje zapytanie o spacer zostało wysłane do schroniska:)',
                    )
            walkRequestForm.reset()
            contactModal.classList.remove('active')

        }else{
            newNotification(
                'Ooops..',
                `Niestety napotkaliśmy problem: ${result.message}.`
            )
        }
        }catch(error){
            newNotification(
                'Coś jest nie tak..',
                'Nie udało się wysłać wiadomości, sprawdź połączenie z internetem'
            )
            console.error(error)
        }finally{
            submitButton.disabled = false
            submitButton.textContent = 'Wyślij'
        }
        
    })

    
}