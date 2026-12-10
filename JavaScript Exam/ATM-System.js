// Practical 3: Digital ATM Withdrawal System

let balance = 10000;
let choice;

do {
    console.log("\\n===== ATM MENU =====");
    console.log("1. Check Balance");
    console.log("2. Deposit Money");
    console.log("3. Withdraw Money");
    console.log("4. Exit");

    choice = Number(prompt(
        "Enter your choice:\\n1. Check Balance\\n2. Deposit Money\\n3. Withdraw Money\\n4. Exit"
    ));

    switch (choice) {
        case 1:
            console.log("Available Balance: Rs. " + balance);
            break;

        case 2: {
            let deposit = Number(prompt("Enter amount to deposit:"));

            if (deposit > 0) {
                balance = balance + deposit;
                console.log("Deposit successful.");
                console.log("Updated Balance: Rs. " + balance);
            } else {
                console.log("Deposit amount must be greater than zero.");
            }
            break;
        }

        case 3: {
            let withdrawal = Number(prompt("Enter amount to withdraw:"));

            if (withdrawal <= 0) {
                console.log("Withdrawal amount must be greater than zero.");
            } else if (withdrawal % 100 !== 0) {
                console.log("Withdrawal amount must be a multiple of 100.");
            } else if (withdrawal > balance) {
                console.log("Insufficient balance.");
            } else {
                balance = balance - withdrawal;
                console.log("Please collect your cash.");
                console.log("Remaining Balance: Rs. " + balance);
            }
            break;
        }

        case 4:
            console.log("Thank you for using the ATM.");
            break;

        default:
            console.log("Invalid choice. Please select 1, 2, 3 or 4.");
    }
} while (choice !== 4);