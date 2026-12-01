let seconds = 0;
let id = null;
function display(){
    const timeElement = document.getElementById('time');
    timeElement.innerText = seconds;
    seconds++;
}

function startStopWatch(){
    // display();
    
    id = setInterval(display,1000 );
    document.querySelector("button").style.display = "None"
}

function stopStopWatch(){
    // display();
    clearInterval(id);
}