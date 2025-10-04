//question 1
function testNum(a){
return new Promise((resolve,reject)=>{
   
    if(a>10){
        resolve("Success")
    }   
    else {
        reject("failed")
    }
})
}
testNum(15).then((message)=>{
    console.log( message)
}).catch((message)=>{
    console.log( message)
})

//question 2

function makeAllCaps(arg){
    return new Promise((resolve,reject)=>{
        let x = arg.filter((t)=> typeof(t) === "string")
        if(x.length === arg.length){
            y = x.map((i)=>i.toUpperCase()) 
            resolve(y)
        }
        else{
            reject("failed")
        }
    })
}
makeAllCaps(["xyz","madhan","kumar"])
.then((x)=>{ sortWord(x).then((x)=>{ console.log(x)}) } )
.catch((message)=>{ console.log(message)} )

function sortWord(arg){
    return new Promise((resolve)=>{
       let sorted = arg.sort()
       resolve(sorted)
    })
}
 
//question 3

function sleep(x, callback) {
    return new Promise((resolve) => {
        setTimeout(() => {
            callback();
            resolve();
        }, x);
    });
}

function add(a, b) {
    return a + b;
}
console.log("Start");
sleep(2000, () => console.log(add(5, 2)))
    .then(() => console.log("Done after 2 seconds"));

//question 4

function printWithDelay(num) {
    return new Promise((resolve) => {
        let delay = Math.floor(Math.random() * 6000);
        setTimeout(() => {
            console.log(`Number: ${num}`);
            resolve(); 
        }, delay);
    });
}

let chain = Promise.resolve();

for (let i = 0; i <= 10; i++) {
    chain = chain.then(() => printWithDelay(i));
}

//question 5
for(let i = 0; i < 10; i++) {
   setTimeout(function() {
     console.log(i); 
   }, 10);
}

