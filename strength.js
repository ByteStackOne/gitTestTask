
// question 1
function fact(f){
    let num = f
    function factorial(n){
       if(n===num) return 1
       return n*factorial(n-1)
    }
    return factorial  
}
let factorial = fact(1)
console.log(factorial(5))
let factorial2 = fact(0)
console.log(factorial2(6))


// question 2
function capitalize(str) {

    if (str[0] === str[0].toUpperCase()) return str; 
    return str[0].toUpperCase() + str.slice(1);
}

console.log(capitalize("madhan")); 
console.log(capitalize("Madhan")); 

// question 3

function Calculator(){
    this.read = function(a,b){
        console.log(a,b)
        this.a = a
        this.b = b
    }
    this.sum = function(){
        return this.a + this.b;
    }
    this.mul = function(){
        return this.a*this.b
    }
}
let Calcu = new Calculator()
console.log("Enter two numbers:")
Calcu.read(4,5)
console.log("Sum value: " + Calcu.sum())
console.log("Multiplication value: " + Calcu.mul())

//catched function

function catchedFunction(func){
     let cache = {}
     return function(...args){
         const key = args.join("*")
            if(key in cache){
                console.log("Fetching from cache")
                return cache[key]
            }
            const result = func(...args)
            cache[key] = result
            console.log("Calculating result")
            return result
     }
}

function add(a,b){
    return a+b
}
const cachedAdd = catchedFunction(add)
console.log(cachedAdd(1,2))
console.log(cachedAdd(1,2))
console.log(cachedAdd(2,3))
console.log(cachedAdd(2,3))