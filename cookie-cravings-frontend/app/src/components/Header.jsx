

import React, { useState, useEffect } from 'react';
import { Navbar, Container, Nav, NavDropdown } from 'react-bootstrap';
import { Link, NavLink, useNavigate } from 'react-router-dom'; 
import { toast } from 'react-toastify'; 

const Header = () => {
    const navigate = useNavigate();
    const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
    const [userData, setUserData] = useState({ loggedInUser: null, userName: null, dashboardLink: '/' });

    const checkLoginStatus = () => {
        
        const adminToken = localStorage.getItem('adminToken');
        const sellerToken = localStorage.getItem('sellerToken');
        const customerToken = localStorage.getItem('token'); 

        let loggedInUser = null;
        let userName = null;
        let dashboardLink = '/';

       
        if (adminToken) {
            loggedInUser = 'admin';
            userName = localStorage.getItem('adminName') || 'Admin';
            dashboardLink = '/admin/dashboard';
        } else if (sellerToken) {
            loggedInUser = 'seller';
            userName = localStorage.getItem('sellerName') || 'Seller';
            dashboardLink = '/seller/dashboard';
        } else if (customerToken) {
            loggedInUser = 'customer';
            userName = localStorage.getItem('userName') || 'Customer';
            dashboardLink = '/'; 
        }

        setIsUserLoggedIn(!!loggedInUser); 
        setUserData({ loggedInUser, userName, dashboardLink });
    };

   
    useEffect(() => {
        checkLoginStatus();
      
        window.addEventListener('storage', checkLoginStatus);
        return () => {
            window.removeEventListener('storage', checkLoginStatus);
        };
    }, []);

    
    const handleLogout = () => {
        localStorage.clear(); // Sabhi tokens clear karein
        toast.info("Logged out successfully!");
        
        // State update 
        setIsUserLoggedIn(false);
        setUserData({ loggedInUser: null, userName: null, dashboardLink: '/' });

        navigate('/');
        window.location.reload(); 
    };


    return (
     
        <Navbar bg="dark" variant="dark" expand="lg" collapseOnSelect fixed="top"> 
            <Container>
             
                <Navbar.Brand as={Link} to="/">🍪 Cookie Cravings</Navbar.Brand>
                
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                
                <Navbar.Collapse id="basic-navbar-nav">
                
                    <Nav className="me-auto">
                        <Nav.Link as={NavLink} to="/">Home</Nav.Link>
                       
                        <Nav.Link as={NavLink} to="/about">About</Nav.Link>
                        <Nav.Link as={NavLink} to="/contact">Contact Us</Nav.Link>
                    </Nav>

                 
                    <Nav>
                        {isUserLoggedIn ? (
                           
                       // Header.jsx (Corrected Logic)

<NavDropdown title={`Welcome, ${userData.userName}`} id="user-dropdown" align="end">
    
    {/* Admin Link (Agar Admin logged in hai) */}
    {userData.loggedInUser === 'admin' && (
        <NavDropdown.Item as={NavLink} to="/admin/dashboard">
            Admin Panel
        </NavDropdown.Item>
    )}
    
    {/* Seller Link (Agar Seller logged in hai) */}
    {userData.loggedInUser === 'seller' && (
        <NavDropdown.Item as={NavLink} to="/seller/dashboard">
            Seller Dashboard
        </NavDropdown.Item>
    )}
    
    {/* Customer Link (Agar Customer logged in hai) */}
    {userData.loggedInUser === 'customer' && (
        <NavDropdown.Item as={NavLink} to="/my-orders"> 
            My Orders
        </NavDropdown.Item>
    )}

    <NavDropdown.Divider />
    
    <NavDropdown.Item onClick={handleLogout}>
        Logout
    </NavDropdown.Item>
</NavDropdown>
                        ) : (
                           
                            <NavDropdown title="Login / Signup" id="auth-dropdown" align="end">
                               
                                <NavDropdown.Header>Customer Zone</NavDropdown.Header>
                                <NavDropdown.Item as={NavLink} to="/customer/login">Customer Login</NavDropdown.Item>
                                <NavDropdown.Item as={NavLink} to="/customer/signup">Customer Signup</NavDropdown.Item>
                                <NavDropdown.Divider />
                                
                                
                                <NavDropdown.Header>Seller/Vendor</NavDropdown.Header>
                                <NavDropdown.Item as={NavLink} to="/seller/register">Sell With Us (Register)</NavDropdown.Item>
                                <NavDropdown.Item as={NavLink} to="/seller/login">Seller Login</NavDropdown.Item>
                                <NavDropdown.Divider />

                               
                                <NavDropdown.Header>Admin</NavDropdown.Header>
                                <NavDropdown.Item as={NavLink} to="/admin/login">Admin Login</NavDropdown.Item>
                            </NavDropdown>
                        )}
                        
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Header;