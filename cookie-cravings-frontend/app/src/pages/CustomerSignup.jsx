// src/pages/CustomerSignup.js
import React, { useState } from 'react';
import { Form, Button, Card, Container, Row, Col } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { customerSignup } from '../api/api';

const CustomerSignup = () => {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', password: '', address: '' });
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

      
        const nameRegex = /^[A-Za-z\s]{3,}$/;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/; 
       
        const phoneRegex = /^\d{10}$/; 

      
        if (!nameRegex.test(formData.name)) {
            return toast.error("Name must contain only letters and be at least 3 characters long.");
        }
        
        if (!emailRegex.test(formData.email)) {
            return toast.error("Please enter a valid email address.");
        }

        if (!passwordRegex.test(formData.password)) {
            return toast.error("Password must be at least 8 characters long and include both letters and numbers.");
        }
        
        if (!phoneRegex.test(formData.phone)) {
             return toast.error("Please enter a valid 10-digit phone number.");
        }
        
       
        if (formData.address.trim() === '') {
            return toast.error("Address field cannot be empty.");
        }

      
        try {
            const response = await customerSignup(formData);
            localStorage.setItem('token', response.data.token);
          
            
            toast.success("Signup Successful! Logged in automatically.");
            
          
            navigate('/customer/login'); 
            window.location.reload(); 
        } catch (err) {
            toast.error(err.response?.data?.message || "Signup failed.");
        }
    };

    return (
        <Container>
            <Row className="justify-content-md-center mt-5">
                <Col md={6}>
                    <Card className="shadow-lg">
                        <Card.Header as="h3" className="text-center bg-primary text-white">Customer Signup</Card.Header>
                        <Card.Body>
                            <Form onSubmit={handleSubmit}>
                              
                                <Form.Group className="mb-3"><Form.Label>Name</Form.Label><Form.Control type="text" name="name" value={formData.name} onChange={handleChange} /></Form.Group>
                                <Form.Group className="mb-3"><Form.Label>Email</Form.Label><Form.Control type="email" name="email" value={formData.email} onChange={handleChange} /></Form.Group>
                                <Form.Group className="mb-3"><Form.Label>Password</Form.Label><Form.Control type="password" name="password" value={formData.password} onChange={handleChange} /></Form.Group>
                                <Form.Group className="mb-3"><Form.Label>Phone</Form.Label><Form.Control type="text" name="phone" value={formData.phone} onChange={handleChange} /></Form.Group>
                                <Form.Group className="mb-3"><Form.Label>Address</Form.Label><Form.Control as="textarea" name="address" value={formData.address} onChange={handleChange} /></Form.Group>
                                
                                <Button variant="primary" type="submit" className="w-100 mt-3">Signup</Button>
                            </Form>
                           
                            <p className="mt-3 text-center">Already a customer? <Link to="/customer/login">Login here</Link></p> 
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};
export default CustomerSignup;