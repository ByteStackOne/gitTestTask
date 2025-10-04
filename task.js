let tickets = [];
for(let i = 1; i <= 50; i++) {
    tickets.push({ id : i, seat : `A${i}` ,cusname : "none", price : 400 , status : "available"})
}
console.log(tickets);


async function bookticket(seat,cusname){
    let seatno = tickets.find(t=>t.seat === seat
    );
    if(!seatno)
       console.log("Invalid seat number")
    else if(seatno.status ==="booked"){
       console.log("seat already booked...")
    }
    else{
        seatno.status= "booked"
        seatno.cusname = cusname
        console.log("your ticket booked successsfully ")
        console.log(`ticket confirmed \n ticket no : ${seatno.seat} \n passenger name : ${seatno.cusname}`)
        console.log("save the booking into database...")
        const bokstatus = await savebooking()
        console.log(bokstatus)
    }
}
function savebooking(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("saved successfully...")},2000)
        }
)
}


function listavailabletickets(){
    let availabltickets =  tickets.filter(t=> t.status === "available");
    console.log(`available tickets are : ${availabltickets.length}`)
}
async function cancelticket(seat){
    let seatno = tickets.find(t=>t.seat === seat
    );
    if(!seatno)
       console.log("Invalid seat number")
    else{
        seatno.status= "available"
        seatno.cusname = "none"
        console.log("your ticket cancelled successsfully ")
        console.log(`ticket cancelled \n ticket no : ${seatno.seat} `)
    }
     console.log("save the booking into database...")
        const bokstatus = await savebooking()
        console.log(bokstatus)
}
function showallticketdetails(){
     for(let t of tickets){
        let [a,b,c] = [t.seat,t.price,t.status]
        console.log(`seat no : ${a} \n price : ${b} \n status : ${c}`)
     }
}
function getBookingSummary(){
    console.log("-----booking summary -----")
    let bookedtickets = tickets.filter(t=> t.status === "booked");
    let revenue = bookedtickets.reduce((sum,{price})=> sum + price,0)
    console.log(`total tickets booked : ${bookedtickets.length} \n total tickets available : ${tickets.length - bookedtickets.length}`)
    console.log(`total revenue generated is : ${revenue}`)
}
function searchticket(seat){
  let seatno = tickets.find(t=> t.seat===seat)
    if(!seatno){
        console.log("invalid seat number")
    }
    else{
        console.log(`this seat no : ${seatno.seat} booked by ${seatno.cusname}`)
  }
 
}
bookticket("A12","madhan")
listavailabletickets()
bookticket("A15","madhan")
//showallticketdetails() this prints all ticket details

searchticket("A13")
getBookingSummary()
cancelticket("A15")
getBookingSummary()