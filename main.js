let display = document.getElementById("display");


// let [seconds, minutes, hours] = [0, 0, 0];
// let timer = null
// function stopwatch() {
//     seconds++
//     if (seconds == 60) {
//         seconds = 0
//         minutes++

//         if (minutes == 60) {
//             minutes = 0
//             hours++
//         }
//     }
//     let h = hours < 10 ? "0" + hours : hours;
//     let m = minutes < 10 ? "0" + minutes : minutes;
//     let s = seconds < 10 ? "0" + seconds : seconds;

//     display.innerHTML = h + ":" + m + ":" + s;
// }



// function watchstart() {
//     if (timer != null) {
//         clearInterval(timer)
//     }
//     timer = setInterval(stopwatch, 1000)
// }

// function stoptimer(){
//     clearInterval(timer)
// }
// function cleartimer(){
//     clearInterval(timer);
//     [seconds, minutes, hours] = [0, 0, 0];
//     display.innerHTML = "00:00:00"
// }/

let timer = null
let [seconds, minutes, hours] = [0, 0, 0];
function stopwatch() {
    seconds++;
    if (seconds == 60) {
        minutes++
        seconds = 0
        if (minutes == 60) {
            hours++;
            minutes = 0;
        }
    }
    let h = hours < 10 ? "0" + hours : hours
    let m = minutes < 10 ? "0" + minutes : minutes
    let s = seconds < 10 ? "0" + seconds : seconds

    display.innerHTML = h + ":" + m + ":" + s;
}

function watchstart() {
    if (timer != null) {
        clearInterval(timer)
    }
    timer = setInterval(stopwatch, 1000)

}

function stoptimer(){
    clearInterval(timer)
}

function cleartimer(){
    clearInterval(timer);
    [seconds,minutes,hours]=[0,0,0];
    display.innerHTML = "00:00:00"
}