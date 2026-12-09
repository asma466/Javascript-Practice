const time = document.querySelector('.time')

const date = new Date()
setInterval(function(){
    let date = new Date()

time.innerHTML = date.toLocaleTimeString()
  
}, 1000)


// const timeDisplay = document.querySelector('.time');
// const secondsDisplay = document.querySelector('.seconds');

// function updateClock() {
//     const now = new Date();

//     timeDisplay.textContent = now.toLocaleTimeString('en-GB', {
//         hour: '2-digit',
//         minute: '2-digit',
//         hour12: false
//     });

//     secondsDisplay.textContent = `:${String(now.getSeconds()).padStart(2, '0')}`;
// }

// updateClock();
// setInterval(updateClock, 1000);