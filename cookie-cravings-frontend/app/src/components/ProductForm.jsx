// src/components/ProductForm.jsx
import React, { useState, useEffect } from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { addProduct, updateProduct } from '../api/api';

const ProductForm = ({ initialData, onSubmit, onCancel }) => {
  const isUpdate = !!initialData?.id;

  const [formData, setFormData] = useState(initialData || {
    name: '',
    description: '',
    price: '',
    quantity: '',
  });

  useEffect(() => {
    setFormData({
      name: initialData?.name || '',
      description: initialData?.description || '',
      price: initialData?.price || '',
      quantity: initialData?.quantity || '',
    });
  }, [initialData]);

  // ✅ Update state as user types
  const handleChange = (e) => {
    const { name, value } = e.target;

    // ✅ Allow only letters and spaces for product name
    if (name === "name") {
      if (!/^[A-Za-z\s]*$/.test(value)) {
        toast.warn("Only letters and spaces are allowed in Product Name.");
        return; // stop invalid character entry
      }
    }

    setFormData({ ...formData, [name]: value });
  };

  // ✅ Submit form handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔹 Validation before submit
    if (!formData.name || !formData.price || !formData.quantity) {
      toast.warn("Product name, price, and quantity are required.");
      return;
    }

    // ✅ Check again on submit (safety)
    if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      toast.error("Product name must contain only letters and spaces!");
      return;
    }

    try {
      if (isUpdate) {
        // Update Product
        await updateProduct(initialData.id, formData);
        toast.success(`Product "${formData.name}" updated successfully!`);
      } else {
        // Add Product
        await addProduct(formData);
        toast.success(`Product "${formData.name}" added successfully!`);
      }

      onSubmit(formData, isUpdate);
    } catch (err) {
      console.error("Form Submission Error:", err);
      const errorMessage =
        err.response?.data?.message ||
        `Failed to ${isUpdate ? 'update' : 'add'} product. Check server status.`;
      toast.error(errorMessage);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {/* Product Name */}
      <Form.Group className="mb-3">
        <Form.Label>Product Name</Form.Label>
        <Form.Control
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name (letters only)"
          required
        />
      </Form.Group>

      {/* Description */}
      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </Form.Group>

      {/* Price & Quantity */}
      <Row>
        <Col>
          <Form.Group className="mb-3">
            <Form.Label>Price (₹)</Form.Label>
            <Form.Control
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
        <Col>
          <Form.Group className="mb-3">
            <Form.Label>Stock Quantity</Form.Label>
            <Form.Control
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Col>
      </Row>

      {/* Submit Button */}
      <Button
        variant={isUpdate ? "warning" : "info"}
        type="submit"
        className="w-100 mt-3"
      >
        {isUpdate ? "💾 Save Changes" : "➕ Add Product"}
      </Button>

      {/* Cancel Button (only on Edit mode) */}
      {isUpdate && (
        <Button
          variant="secondary"
          onClick={onCancel}
          className="w-100 mt-2"
        >
          ❌ Cancel Edit
        </Button>
      )}
    </Form>
  );
};

export default ProductForm;
