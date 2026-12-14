const promise = new Promise( (resolve, reject) =>{
    //Async operation 
    // Do an async task
    // DB calls, Network, crypography

    setTimeout(()=>{
        console.log('async  task complete')
        // resolve('Task completed successfully')
    }, 1000)
})

promise.then( () =>{
     console.log('Promise resolved', )


} )

new Promise( (resolve, reject) =>{
    setTimeout(()=>{
        console.log('async  task 2 complete')
        resolve(
            {
                name: 'asma',
                email: "asma@gmail.com"
            }
        )
    }, 1000)
}).then((data)=>{
    console.log('Promise 2 resolved ', data)
})


const promiseThree = new Promise( (resolve, reject) =>{
    setTimeout(()=>{
        console.log('async  task 3 complete')
        resolve(
            {
                name: 'asma',
                email: "asma@gmail.com"
            }
        )
    }, 1000)
})

promiseThree.then((data)=>{
    console.log('Promise 3 resolved data',data)
})
  
const promiseFour = new Promise( (resolve, reject) =>{
    setTimeout(()=>{
        console.log('async  task 4 complete')
        let error = false;
        if(!error){
            resolve({ name: ' jahan', age:25})
        } else {
            reject('Error: something went wrong')
        }
    }, 1000)
})
promiseFour.then((user)=>{
    console.log('Promise 4 resolved data', user)
    return user.name
}).then((username)=>{
    console.log('Username:', username)
})
.catch((error)=>{
    console.error('Promise 4 rejected', error)
}).finally(()=>{
    console.log('Promise 4 completed')
})