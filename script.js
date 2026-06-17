let balance = 50000;

function updateBalance() {
    document.getElementById("balance").innerText =
        "₹" + balance.toLocaleString();
}

function deposit() {
    let amount = Number(document.getElementById("amount").value);

    if(amount > 0){
        balance += amount;
        updateBalance();
        alert("₹" + amount + " Deposited Successfully!");
    }
    else{
        alert("Enter valid amount!");
    }
}

function withdraw() {
    let amount = Number(document.getElementById("amount").value);

    if(amount > 0 && amount <= balance){
        balance -= amount;
        updateBalance();
        alert("₹" + amount + " Withdrawn Successfully!");
    }
    else{
        alert("Insufficient Balance or Invalid Amount!");
    }
}

function showMessage() {
    alert("Welcome! Your account opening request has been submitted.");
}