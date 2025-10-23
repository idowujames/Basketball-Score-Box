// Home Functions
let scoreHome = document.getElementById('score-home')
let homeCount = 0

function updateHome(action){
    if (action === '+1'){
        homeCount += 1
    }

    else if (action === '+2'){
        homeCount += 2
    }

    else if (action === '+3'){
        homeCount += 3
    }

    else if (action === 'reset'){
        homeCount = 0
    }

    scoreHome.textContent = homeCount
}




// Guest Functions
let scoreGuest = document.getElementById('score-guest')
let guestCount = 0


function updateGuest(action){
    if (action === '+1'){
        guestCount += 1
    }

    else if (action === '+2'){
        guestCount += 2
    }

    else if (action === '+3'){
        guestCount += 3
    }

    else if (action === 'reset'){
        guestCount = 0
    }

    scoreGuest.textContent = guestCount
}

