

const randomcolor = function(){
      const hex = "0123456789ABCDEF";
      let color = "#";
      
      for( i = 0 ; i<6; i++){
        color +=  hex[Math.floor(Math.random() * 10 )]
      }
      return color;

}
 let intervalId
const startChangingColor = function(){

   intervalId =  setInterval(changebgColor, 1000)
    function changebgColor() {
         document.body.style.backgroundColor = randomcolor()
        
    }
   
}
const stopChangingColor =  function(){
    clearInterval(intervalId)
    intervalId = null
}
document.querySelector("#start").addEventListener('click', startChangingColor)

document.querySelector("#stop").addEventListener('click', stopChangingColor)
console.log(randomcolor());

