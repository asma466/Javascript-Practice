// const swatches = document.querySelectorAll('.swatch');
const currentColor = document.querySelector('#current-color');

// swatches.forEach((swatch) => {
// 	swatch.addEventListener('click', () => {
// 		document.body.style.backgroundColor = swatch.dataset.color;
// 		currentColor.textContent = swatch.dataset.name;

// 		swatches.forEach((option) => {
// 			option.setAttribute('aria-pressed', String(option === swatch));
// 		});
// 	});
// });



const buttons = document.querySelectorAll(".swatch")
console.log(buttons);
const body = document.querySelector("body")
buttons.forEach( (button)=>{
    // console.log(button)
    // button.addEventListener('click', function(e){
    //     console.log(e);
    //     console.log(e.target);
    //     if (e.target.dataset.color === '#E8EEE3') {
    //         body.style.backgroundColor = e.target.dataset.color

            
    //     }
    //      if (e.target.dataset.color === '#E3EDF2') {
    //         body.style.backgroundColor = e.target.dataset.color

            
    //     }
    //      if (e.target.id === 'butter') {
    //         body.style.backgroundColor = e.target.id

            
    //     }
    //      if (e.target.id === 'lilac') {
    //         body.style.backgroundColor = e.target.id

            
    //     }
    //       if (e.target.id === 'glacier') {
    //         body.style.backgroundColor = e.target.id

            
    //     }
        
    // })

button.addEventListener('click', ()=>{
    document.body.style.backgroundColor = button.dataset.color
    currentColor.textContent = button.dataset.name

    buttons.forEach((option)=>{
        option.setAttribute('aria-pressed' , String(option === button))
    })
})
})

