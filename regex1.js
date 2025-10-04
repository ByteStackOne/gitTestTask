let password = "12madhan";
function passwordcheck(password){
let passregex = /^(?!\.)(?!.*\.\.)(?!.*\.$)[A-Za-z0-9!#$&'*+-/=?^_{}|~`.]+$/;
if(passregex.test(password)){
    console.log("Valid Password");
}
else{
    console.log("Invalid Password");
}
}

let email1 = "mada@yaaho.com"
let email2 = "maAha@gmail.com"

function emailcheck(email){
let emailregex = /^[a-zA-Z+-_%\.]+@gmail\.com$/
if(emailregex.test(email)){
    console.log("Valid email");
}
else{
    console.log("Invalid email");
}
}
emailcheck(email1)
emailcheck(email2)
function validcreditcard(num){
    let visacardregex = /^[0-9]{4} [0-9]{4} [0-9]{4} [0-9]{4}$/
     let mastercardregex = /^[0-9]{4}-[0-9]{4}-[0-9]{4}-[0-9]{4}$/
    if(visacardregex.test(num)){
        console.log("Valid visa card number");
    }
    else if(mastercardregex.test(num)){
        console.log("valid master card number");
    }
    else{
        console.log("Invalid card number");
    }
}
validcreditcard("1234 5678 9123 4567")
validcreditcard("1234-5678-9123-4567")
validcreditcard("1234.5678.9123.4567")


function MyArray() {
  this.data = {}; // store elements as object properties
  this.length = 0; // track length
  this.push = function(value) {
  this.data[this.length] = value;
  this.length++;
  return this.length;
}
  this.forEach = function(callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this.data[i], i, this);
  }
};
}

function MyArray() {
  this.data = {}; 
  this.length = 0; 
}

MyArray.prototype.push = function(value) {
  this.data[this.length] = value;
  this.length++;
  return this.length;
};

MyArray.prototype.pop = function() {
  if (this.length === 0) return undefined;
  const value = this.data[this.length - 1];
  delete this.data[this.length - 1];
  this.length--;
  return value;
};

MyArray.prototype.shift = function() {
  if (this.length === 0) return undefined;
  const value = this.data[0];

  for (let i = 1; i < this.length; i++) {
    this.data[i - 1] = this.data[i];
  }
  delete this.data[this.length - 1];
  this.length--;
  return value;
};

MyArray.prototype.unshift = function(value) {

  for (let i = this.length; i > 0; i--) {
    this.data[i] = this.data[i - 1];
  }
  this.data[0] = value;
  this.length++;
  return this.length;
};

MyArray.prototype.splice = function(start, deleteCount, ...items) {
  const removed = new MyArray();

  if (start < 0) start = this.length + start;
  if (start < 0) start = 0;
  if (start > this.length) start = this.length;

  deleteCount = deleteCount === undefined ? this.length - start : deleteCount;
  for (let i = 0; i < deleteCount && (start + i) < this.length; i++) {
    removed.push(this.data[start + i]);
  }

  const tail = new MyArray();
  for (let i = start + deleteCount; i < this.length; i++) {
    tail.push(this.data[i]);
  }

  let index = start;
  for (let i = 0; i < items.length; i++) {
    this.data[index++] = items[i];
  }

  for (let i = 0; i < tail.length; i++) {
    this.data[index++] = tail.data[i];
  }

  this.length = index;
  return removed;
};


MyArray.prototype.indexOf = function(value) {
  for (let i = 0; i < this.length; i++) {
    if (this.data[i] === value) return i;
  }
  return -1;
};

MyArray.prototype.forEach = function(callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this.data[i], i, this);
  }
};

const arr = new MyArray();
arr.push(10);
arr.push(20);
arr.push(30);
console.log('After push:', arr);

arr.pop();
console.log('After pop:', arr);

arr.unshift(5);
console.log('After unshift:', arr);

arr.shift();
console.log('After shift:', arr);

arr.push(40, 50);
const removed = arr.splice(1, 2, 99, 100);
console.log('After splice:', arr, 'Removed:', removed);

console.log('IndexOf 100:', arr.indexOf(100));

console.log('forEach output:');
arr.forEach((val, idx) => console.log(idx, val));
