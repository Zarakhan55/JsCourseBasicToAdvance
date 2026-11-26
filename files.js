function greet(name,callback){
    console.log("hello"+name);
    callback;
}
function doing(){
    console.log("finsih task");
}
greet("Ali",doing);















function placeOrder(food, callback) {
    console.log("Your " + food + " order has been placed successfully!");
    callback();
}

function orderComplete() {
    console.log("Thank you for ordering!");
}

placeOrder("Pizza", orderComplete);










function processPayment(amount, callback) {

    if (amount > 0) {
        callback("Payment Successful: Rs. " + amount);
    } else {
        callback("Payment Failed");
    }
}

function showResult(message) {
    console.log(message);
}

processPayment(5000, showResult);
