const form = document.querySelector('#bmi-form');
const heightInput = document.querySelector('#height');
const weightInput = document.querySelector('#weight');
const formError = document.querySelector('#form-error');
const resultNumber = document.querySelector('#result-number');
const resultCategory = document.querySelector('#result-category');
const resultMessage = document.querySelector('#result-message');

form.addEventListener('submit', (event) => {

    event.preventDefault();
    formError.textContent = '';

    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);

    if (!heightInput.value || !Number.isFinite(height) || height <= 0) {
        formError.textContent = 'Enter a height greater than 0 cm.';
        heightInput.focus();
        return;
    }

    if (!weightInput.value || !Number.isFinite(weight) || weight <= 0) {
        formError.textContent = 'Enter a weight greater than 0 kg.';
        weightInput.focus();
        return;
    }

    const bmi = weight / ((height / 100) ** 2);
    let category;

    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 25) {
        category = 'Healthy range';
    } else if (bmi < 30) {
        category = 'Overweight';
    } else {
        category = 'Obesity';
    }

    resultNumber.innerHTML = `${bmi.toFixed(1)}<span> BMI</span>`;
    resultCategory.textContent = category;
    resultMessage.textContent = 'BMI is one general measure and does not account for every aspect of health.';
});

// const form = document.querySelector('#form')
// form.addEventListener('submit', function(e){
//     e.preventDefault()
//       // Clear previous errors
//     formError.textContent = '';
//     const  height =  parseInt(document.querySelector('#height').value)
//     const weight = parseInt(document.querySelector('#weight').value)
//     const results = parseInt(document.querySelector('#result-number'))
//     const resultMessage = document.querySelector('#result-message')
//     const formError = document.querySelector('#form-error');
// const resultNumber = document.querySelector('#result-number');
//     if(height === '' || height < 0 || isNaN(height)){
//         formError.textContent = ' Please enter valid heights'
//         height.focus()
//         return

//     } else if(weight === '' || weight < 0 || isNaN(weight)){
//         formError.textContent = ' Please enter valid weight'
//     } else{
//           const bmi = weight / ((height / 100) ** 2);
//           let category;
//           if(bmi < 18.5){
//             category = 'underweight';
//           } else if( bmi < 25 ){
//             category = 'healthy weight';

//           } else if( bmi < 30){
//             category = 'overweight';
//           } else {
//             category = ' obesity'
//           }
//           resultNumber.innerHTML = `${bmi.tofixed(1)}<span>BMI</span>`
//         resultCategory.textContent = category
//         resultMessage.textContent = 'BMI is one general measure and does not account for every aspect of health.'
//         }
// })