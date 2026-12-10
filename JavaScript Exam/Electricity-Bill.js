// Practical 1: Smart Electricity Bill Calculator

let units = Number(prompt("Enter electricity units consumed:"));

if (units < 0 || Number.isNaN(units)) {
    console.log("Please enter a valid number of units.");
} else {
    let electricityCharge = 0;

    // Slab-wise calculation
    if (units <= 100) {
        electricityCharge = units * 2;
    } else if (units <= 200) {
        electricityCharge = (100 * 2) + ((units - 100) * 3);
    } else {
        electricityCharge = (100 * 2) + (100 * 3) + ((units - 200) * 5);
    }

    let surcharge = 0;

    if (electricityCharge > 1000) {
        surcharge = electricityCharge * 0.05;
    }

    let finalBill = electricityCharge + surcharge;

    console.log("Units Consumed: " + units);
    console.log("Electricity Charges: Rs. " + electricityCharge.toFixed(2));
    console.log("Surcharge: Rs. " + surcharge.toFixed(2));
    console.log("Final Bill Amount: Rs. " + finalBill.toFixed(2));
}