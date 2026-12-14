const user = {
    username:"asma",
    email: "asma@gmail.com",
    age: 24,
    loginCount: 3,
    isLoggedIn: true,
    getUserInfo: function(){
        console.log(`UserInfo: ${this.username}, ${this.email}, ${this.age}`)
        console.log("Got User Info from database")
    }
}


console.log(user.username);
console.log(user.email);