
const TRACK_LENGTH = 70 //sometimes constant variables are all CAPS
const startBtn = document.getElementById('startBtn')
const messageEl = document.getElementById('message')
const trackEl = document.getElementById('track')
const tortoiseWins = document.getElementById('tortoiseWins')
const hareWins = document.getElementById('hareWins')

let tortoisePosition = 1
let harePosition = 1
let raceIntervalId = null
let stepCount = 0

let tortoiseScore = 0
let hareScore = 0

startBtn.addEventListener('click', startRace)
//update the current score board numbers
function updateScoreboard(){
    tortoiseWins.textContent = `Total wins for Tortoise: ${tortoiseScore}`
    hareWins.textContent = `Total wins for Hare: ${hareScore}`
}

//start the race with a button click
//trigger the move every second (setInterval())
function startRace(){
    tortoisePosition = 1
    harePosition = 1
    stepCount = 0

    renderTrack()

    messageEl.textContent = "BANG!!! AND THEY ARE OFF!!!"

    startBtn.disabled = true

    //Avoid double tracks
    if (raceIntervalId !== null){
        clearInterval(raceIntervalId)
    }

    raceIntervalId = setInterval(raceStep, 1000)
}

function raceStep(){
    stepCount += 1
    //move the tortoise randomly (Math.random())
    moveTortoise()
    //move the hare randomly
    moveHare()
    //fix position if they go below the range (0 - 70)
    clampPositions()

    //when one of the animals reach 70+, show result message
    if (tortoisePosition >= TRACK_LENGTH || harePosition >= TRACK_LENGTH) {
        clearInterval(raceIntervalId)
        raceIntervalId = null
        showResult()
        startBtn.disabled = false
    }
    //render the track with the new positions
    renderTrack()
}

function moveTortoise() {
    let roll = Math.floor(Math.random() * 10) + 1

    if(roll >= 1 && roll <=5){
        //1 - 5 fast plod
        tortoisePosition += 4
    } else if (roll >= 6 && roll<= 7){
        //6 - 7 slip
        tortoisePosition -= 5
    } else {
        //8 - 10 slow plod
        tortoisePosition += 1
    }
}

//create moveHare()
function moveHare() {
    let roll = Math.floor(Math.random() * 10) + 1

    if(roll >= 1 && roll <=5){
        //1 - 5 fast hop
        harePosition += 4
    } else if (roll >= 6 && roll<= 7){
        //6 - 7 slip
        harePosition -= 5
    } else {
        //8 - 10 slow hop
        harePosition += 1
    }
}

function clampPositions(){
    tortoisePosition = Math.min(TRACK_LENGTH, Math.max(1, tortoisePosition))
    harePosition = Math.min(TRACK_LENGTH, Math.max(1, harePosition))
}

function renderTrack(){
    trackEl.innerHTML = ''

    for (let i = 1; i <= TRACK_LENGTH; i++){
        let cell = document.createElement('div')
        cell.classList.add('cell')

        let isTortoiseHere = tortoisePosition === i
        let isHareHere = harePosition === i

        if (isTortoiseHere && isHareHere){
            cell.classList.add('both')
            cell.textContent = '🔥'
        } else if (isTortoiseHere){
            cell.classList.add('tortoise')
            cell.textContent = '🐢'
        } else if (isHareHere){
            cell.classList.add('hare')
            cell.textContent = '🐇'
        }

        trackEl.appendChild(cell)
    }
}

function showResult(){
    if (tortoisePosition >= TRACK_LENGTH && harePosition >= TRACK_LENGTH) {
        messageEl.textContent = "It's a tie!"
    } else if (tortoisePosition >= TRACK_LENGTH){
        messageEl.textContent = "TORTOISE WINS!"
        tortoiseScore += 1
    } else if (harePosition >= TRACK_LENGTH){
        messageEl.textContent = "Hare wins, Yuck!"
        hareScore += 1
    } else {
        messageEl.textContent = "Race stopped..."
    }

    updateScoreboard()
}

//initial render off the empty track
renderTrack()
updateScoreboard()