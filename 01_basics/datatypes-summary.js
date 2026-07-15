// primitive

// 7 types : string,  undefine,  null , number,  boolean ,bigint, symbol

const score = 100
const scorevalue = 10.3

const isLoggedIIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123434')
const anotherId = symbol('1234')

console.log(id === anotherId);

// const bignumber = 13214324353532142n



// reference types (non primitive)

// Array , objects , functions

const heros = ["hanuman","shiv", "doga"]
let myObj = {
    name: "kunal",
    age: 22,
}

const myfunction = function(){
    console.log("hello word");
    }

console.log(typeof bignumber);




// +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//  stack (primitive)
// heap(non-primitive)

let myYoutubename = "sgekngoenmoe"

let anothername = myYoutubename
anothername = "cjsdkvnw"

console.log(myYoutubename);
console.log(anothername);


let user = {
    email: "audiansaloi@gmail.com",
    uip: "13267"
}

let usertwo = userone

usertwo.email = "giuwquwqndoq"
console.log(userone.email);
console.log(usertwo.email)