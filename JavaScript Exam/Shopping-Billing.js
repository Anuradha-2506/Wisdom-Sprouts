// Practical 7: Shopping Mall Billing System

let customerName = prompt("Enter customer name:");
let productCount = Number(prompt("Enter number of different products purchased:"));

if (customerName === null || !Number.isInteger(productCount) || productCount <= 0) {
    console.log("Please enter valid customer and product details.");
} else {
    let totalAmount = 0;
    let totalQuantity = 0;

    for (let i = 1; i <= productCount; i++) {
        console.log("\\nProduct " + i);

        let productName = prompt("Enter product name:");
        let price = Number(prompt("Enter price of " + productName + ":"));
        let quantity = Number(prompt("Enter quantity of " + productName + ":"));

        if (productName === null || !Number.isFinite(price) || price < 0 ||
            !Number.isInteger(quantity) || quantity <= 0) {
            console.log("Invalid product details. Please run the program again.");
            totalAmount = -1;
            break;
        }

        totalAmount = totalAmount + (price * quantity);
        totalQuantity = totalQuantity + quantity;
    }

    if (totalAmount >= 0) {
        let discountRate = 0;

        if (totalAmount >= 10000) {
            discountRate = 0.15;
        } else if (totalAmount >= 5000) {
            discountRate = 0.10;
        } else if (totalAmount >= 1000) {
            discountRate = 0.05;
        }

        let discount = totalAmount * discountRate;
        let additionalDiscount = 0;

        if (totalQuantity > 5) {
            additionalDiscount = 100;
        }

        let finalAmount = totalAmount - discount - additionalDiscount;

        let customerCategory;
        if (finalAmount > 10000) {
            customerCategory = "Premium Customer";
        } else {
            customerCategory = "Regular Customer";
        }

        console.log("\\n===== BILL SUMMARY =====");
        console.log("Customer Name: " + customerName);
        console.log("Total Products (quantity): " + totalQuantity);
        console.log("Total Amount: Rs. " + totalAmount.toFixed(2));
        console.log("Discount: Rs. " + discount.toFixed(2));
        console.log("Additional Discount: Rs. " + additionalDiscount.toFixed(2));
        console.log("Final Amount: Rs. " + finalAmount.toFixed(2));
        console.log("Customer Category: " + customerCategory);
    }
}