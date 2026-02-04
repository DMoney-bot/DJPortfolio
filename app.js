// template template_rkxkhlk
// service service_x426ahr
// user EoWf5zCPuJv_ddc2U

function contact(event) {
    event.preventDefault()
    const loading = document.querySelector('.modalOverlayLoading')
    const success = document.querySelector('.modalOverlaySuccess')
    loading.classList += ' modalOverlayVisible'
    emailjs
        .sendForm(
            'service_x426ahr',
            'template_rkxkhlk',
            event.target,
            'EoWf5zCPuJv_ddc2U'
    ).then(() => {
        loading.classList.remove('modalOverlayVisible')
        success.classList += ' modalOverlayVisible'
    }).catch(() => {
        loading.classList.remove('modalOverlayVisible')
        alert("the email service is temporarily down")
    })
}

let isModalOpen = false
function toggleModal() {
    if (isModalOpen){
        isModalOpen = false
        return document.body.classList.remove('modalOpen')
    }
    isModalOpen = true
    document.body.classList += ' modalOpen'
}

let contrastToggle = false
function toggleContrast() {
    contrastToggle = !contrastToggle
    if (contrastToggle){
        document.body.classList += ' darkTheme'
    }
    else {
        document.body.classList.remove('darkTheme')
    }
}

const scaleFactor = 1 / 20
function moveBackground(event) {
    const shapes = document.querySelectorAll('.shape')
    const x = event.clientX * scaleFactor 
    const y = event.clientY * scaleFactor

    for (let i = 0; i < shapes.length; ++i) {
        const isOdd = i % 2 === 0
        const boolInt = isOdd ? -1 : 1
        shapes[i].style.transform = `translate(${x * boolInt}px, ${y * boolInt}px)`
    }
}
