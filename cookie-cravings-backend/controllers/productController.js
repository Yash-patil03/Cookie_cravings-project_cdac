

import db from "../config/db.js";


export const addProduct = async(req, res) => {
   
    const sellerId = req.userId;
    const { name, price, quantity, description } = req.body;

    if (!name || !price || !quantity) {
        return res.status(400).json({ message: "Name, price, and quantity are required." });
    }

    try {
       
        await db.query(
            "INSERT INTO product (seller_id, name, price, quantity, description) VALUES (?, ?, ?, ?, ?)", [sellerId, name, price, quantity, description]
        );
        res.status(201).json({ message: "Product added successfully." });
    } catch (err) {
        console.error("Add Product Error:", err);
        res.status(500).json({ message: "Failed to add product." });
    }
};


export const getAllProducts = async(req, res) => {
    try {
      
        const [rows] = await db.query("SELECT * FROM product ORDER BY id DESC");
        res.json(rows);
    } catch (err) {
        console.error("Home Page Product Fetch Error:", err);
        res.status(500).json({ message: "Failed to fetch products for home page." });
    }
};

export const getSellerProducts = async(req, res) => {
    const sellerId = req.userId;
    try {
       
        const [rows] = await db.query("SELECT * FROM product WHERE seller_id = ?", [sellerId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to fetch seller products." });
    }
};


export const updateProduct = async(req, res) => {
    const { id } = req.params;
    const sellerId = req.userId;
    const { name, price, quantity, description } = req.body;

    try {
      
        const [check] = await db.query("SELECT * FROM product WHERE id = ? AND seller_id = ?", [id, sellerId]);
        if (check.length === 0) {
            return res.status(403).json({ message: "Unauthorized or Product not found." });
        }

        await db.query(
            "UPDATE product SET name=?, price=?, quantity=?, description=? WHERE id=?", [name, price, quantity, description, id]
        );
        res.json({ message: "Product updated successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to update product." });
    }
};


export const deleteProduct = async(req, res) => {
    const { id } = req.params;
    const sellerId = req.userId;

    try {
        
        const [check] = await db.query("SELECT * FROM product WHERE id = ? AND seller_id = ?", [id, sellerId]);
        if (check.length === 0) {
            return res.status(403).json({ message: "Unauthorized or Product not found." });
        }

        await db.query("DELETE FROM product WHERE id=?", [id]);
        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Failed to delete product." });
    }
};