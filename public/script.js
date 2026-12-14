let selectedPizza = "";
let selectedPrice = 0;

function orderPizza(name, price) {
    selectedPizza = name;
    selectedPrice = price;

    document.getElementById("pizzaName").value = name;
    document.getElementById("pizzaPrice").value = price;

    document.getElementById("selectedPizza").textContent =
        "Selected: " + name + " - ₹" + price;

    document.getElementById("orderForm").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("orderForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    if (!selectedPizza) {
        document.getElementById("message").textContent =
            "Please select a pizza first!";
        return;
    }

    const customer = document.getElementById("customer").value;
    const address = document.getElementById("address").value;

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                customer: customer,
                address: address,
                items: [selectedPizza],
                total: selectedPrice
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Order failed");
        }

        document.getElementById("message").textContent =
            "Order placed successfully! Thank you, " + customer + ".";

        this.reset();
        selectedPizza = "";
        selectedPrice = 0;

        document.getElementById("selectedPizza").textContent =
            "Select a pizza above.";

    } catch (error) {
        document.getElementById("message").textContent =
            "Could not place order. Please check the server.";
    }
});