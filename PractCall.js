// // function ProcessOrder(order, callback) {
// //     console.log("Processing......", order);
// //     callback();
// // }

// // function complete() {
// //     console.log("Order complete..........");
// // }

// // ProcessOrder("pizza", complete);




// // // Synchronous Callback



// // function processPayment(amount, callback) {
// //     console.log("Payment processing:", amount);

// //     setTimeout(function () {
// //         callback();
// //     }, 2000);
// // }

// // function paymentDone() {
// //     console.log("Payment successful");
// // }

// // processPayment(5000, paymentDone);








// // function deliverFood(food, callback){
// //     setTimeout(function(){
// //         console.log("Delivering food:", food);
// //         callback();
// //     }, 3000);
// // }
// // function deliveryComplete(){
// //     console.log("Delivery complete");
// // }
// // deliverFood("Biryani.", deliveryComplete);


























// // // 1. placeOrder(product, price, callback)
// // // - Product aur price receive kare.
// // // - Print: Order Placed: Laptop
// // // - Callback call kare.

// // function placeOrder(product, price, callback) {
// //   console.log(`Order Placed: ${product} for $${price}`);
// //   callback();


// // }
// // // 2. processPayment(price, callback)
// // // - setTimeout() use karo.
// // // - 2 seconds wait karo.
// // // - Print: Payment Processing...
// // // - Payment successful hone par callback ko price pass karo.
// // function processPayment(price, callback) {
// //   setTimeout(() => {
// //     console.log("Payment Processing...");
// //     callback(price);
// //   }, 2000);}
// // //   3. orderConfirmation(amount)
// // // - Final amount print kare.
// // // - Print: Your Order is Confirmed!
// // function orderConfirmation(amount) {
// //   console.log(`Your Order is Confirmed! Total Amount: $${amount}`);
// // }
// // placeOrder("Laptop", 1000, function () {
// //   processPayment(1000, function (amount) {
// //     orderConfirmation(amount);
// //   });});





























// //   Create these functions:
// // 1. bookAppointment(patient, callback)
// //    - Print patient name.
// //    - Call callback.
// // 2. checkDoctorAvailability(callback)
// //    - Use setTimeout() for 3 seconds.
// //    - Print Checking Doctor Availability...
// //    - Pass true to callback if doctor is available.
// // 3. confirmAppointment(available)
// //    - If true, print Appointment Confirmed!
// //    - Otherwise print Doctor Not Available!
// function bokeAppointment(patient, callback) {
//   console.log(`Booking appointment for ${patient}`);
//   callback();
// }
// function checkDoctorAvailability(callback) {
//     setTimeout(()=>{
//         console.log("Checking Doctor Availability...");
//         callback(true);
//     }, 3000);
// }
// function confirmAppointment(available) {
//     if (available) {
//         console.log("Appointment Confirmed!");
//     } else {
//         console.log("Doctor Not Available!");
//     }}
// bookAppointment("John Doe", function () {
//     checkDoctorAvailability(function (available) {
//         confirmAppointment(available);
//     });});
















// Create these four functions:
// 1. placeOrder(callback)
//    - Print Order Placed
// 2. prepareFood(callback)
//    - Use setTimeout() for 2 seconds.
//    - Print Food Preparing
// 3. packFood(callback)
//    - Use setTimeout() for 2 seconds.
//    - Print Food Packed
// 4. deliverFood(callback)
//    - Use setTimeout() for 2 seconds.
//    - Print Food Delivered

function placeOrder(callback) {
  console.log("Order Placed");
  callback();
}
function prepareFood(callback) {
  setTimeout(() => {
    console.log("Food Preparing");
    callback();
  }, 2000);
}
function packFood(callback) {
  setTimeout(() => {
    console.log("Food Packed");
    callback();
  }, 2000);
}
function deliverFood(callback) {
  setTimeout(() => {
    console.log("Food Delivered");
    callback();
  }, 2000);
}
placeOrder(function () {
  prepareFood(function () {
    packFood(function () {
        deliverFood(function () {
            console.log("Order Completed");
        });
    });
  });
});