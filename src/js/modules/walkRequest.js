const contactForm = document.querySelector('.modal-walk-request')
const closeFormButton = document.querySelector('.modal-walk-request__close')
const getWalkButton = document.querySelector('.dog-card__get-walk')


export function getWalkModal(){
    getWalkButton.addEventListener('click', () =>{
        contactForm.classList.add('active')
    })
    closeFormButton.addEventListener('click', () =>{
        contactForm.classList.remove('active')
    })
}