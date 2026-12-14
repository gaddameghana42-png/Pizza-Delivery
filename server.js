const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let orders = [];

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/orders", (req, res) => {
    const { customer, address ,items, total } = req.body;

    if (!customer || !items || !items.length || total == null) {
        return res.status(400).json({
            message: "Please provide valid order details."
        });
    }

    const order = {
        id: Date.now(),
        customer,
        address,
        items,
        total
    };

    orders.push(order);

    res.status(201).json({
        message: "Your order has been placed successfully!",
        order
    });
});

app.listen(PORT, () => {
    console.log(`Pizza Delivery running at http://localhost:${PORT}`);
});
app.get("/api/orders", (req, res) => {
     res.json(orders);
});