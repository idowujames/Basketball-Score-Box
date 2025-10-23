let scoreHome = document.getElementById('score-home')
let scoreGuest = document.getElementById('score-guest')


let homeCount = 0
let guestCount = 0

// Home Functions
function homeOne(){
    homeCount += 1
    scoreHome.textContent = homeCount
}

function homeTwo(){
    homeCount += 2
    scoreHome.textContent = homeCount
}

function homeThree(){
    homeCount += 3
    scoreHome.textContent = homeCount
}

function homeReset(){
    homeCount = 0
    scoreHome.textContent = homeCount
}



// Guest Functions
function guestOne(){
    guestCount += 1
    scoreGuest.textContent = guestCount
}

function guestTwo(){
    guestCount += 2
    scoreGuest.textContent = guestCount
}

function guestThree(){
    guestCount += 3
    scoreGuest.textContent = guestCount
}

function guestReset(){
    guestCount = 0
    scoreGuest.textContent = guestCount
}
