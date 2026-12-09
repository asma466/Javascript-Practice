


const dateInterval = function(date){
    // console.log(  date, " date is ", Date.now().toLocaleString());
    console.log(  date, " date is ", new Date().toLocaleString());
    console.log( new Date(Date.now()).toLocaleDateString())
   
    
}

const clear = setInterval(dateInterval, 1000, "date" )
clearInterval(clear)

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");