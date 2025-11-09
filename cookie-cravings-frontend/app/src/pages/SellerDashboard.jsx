// src/pages/SellerDashboard.jsx

import React from 'react';
import { Container, Alert, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom'; 
const SellerDashboard = () => {
    // ...

    return (
        <Container className="mt-5">
          
            <Row className="mt-4">
               
                <Col md={6}>
                    <Link to="/seller/inventory" style={{ textDecoration: 'none' }}> {/* 🎯 ADD LINK HERE */}
                        <Card className="shadow-sm h-100">
                            <Card.Body>
                                <Card.Title>➕ Add New Product</Card.Title>
                                <Card.Text></Card.Text>
                            </Card.Body>
                        </Card>
                    </Link>
                </Col>

               
                <Col md={6}>
                    <Link to="/seller/inventory" style={{ textDecoration: 'none' }}> 
                        <Card className="shadow-sm h-100">
                            <Card.Body>
                                <Card.Title> Manage Inventory</Card.Title>
                                <Card.Text>Add Product and Manage (CRUD)!</Card.Text>
                            </Card.Body>
                        </Card>
                    </Link>
                </Col>
            </Row>
        </Container>
    );
};

export default SellerDashboard;