import db from "../config/db.js";

export const placeOrder = async(req, res) => {
    const { product_id } = req.body;


    const customerId = req.userId;

    try {

        await db.query("INSERT INTO `order` (customer_id, product_id, order_date, status) VALUES (?, ?, CURDATE(), 'Placed')", [customerId, product_id]);
        res.json({ message: "Order placed successfully" });
    } catch (error) {
        console.error("Error placing order:", error);
        res.status(500).json({ message: "Failed to place order." });
    }
};

export const cancelOrder = async(req, res) => {
    const { id } = req.params;
    try {
        await db.query("UPDATE `order` SET status='Cancelled' WHERE id=?", [id]);
        res.json({ message: "Order cancelled successfully" });
    } catch (error) {
        console.error("Error canceling order:", error);
        res.status(500).json({ message: "Failed to cancel order." });
    }
};

export const getCustomerOrders = async(req, res) => {

    const customerId = req.userId;

    try {
        const [rows] = await db.query("SELECT * FROM `order` WHERE customer_id=?", [customerId]);
        res.json(rows);
    } catch (error) {
        console.error("Error fetching orders:", error);
        res.status(500).json({ message: "Failed to fetch orders." });
    }
};