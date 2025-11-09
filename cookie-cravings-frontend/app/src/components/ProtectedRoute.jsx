

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { toast } from 'react-toastify';


 
const ProtectedRoute = ({ requiredRole }) => {
   
    const adminToken = localStorage.getItem('adminToken');
    const sellerToken = localStorage.getItem('sellerToken');
    const customerToken = localStorage.getItem('token'); 
    

    let currentRole = null;

    if (adminToken) {
        currentRole = 'admin';
    } else if (sellerToken) {
        currentRole = 'seller';
    } else if (customerToken) {
        currentRole = 'customer';
    }

    const isAuthenticated = !!currentRole;
    const isAuthorized = currentRole === requiredRole;

  
    if (!isAuthenticated) {
        toast.error("Please log in to view this page.");
      
        return <Navigate to="/login" replace />; 
    }

 
    if (requiredRole && !isAuthorized) {
        toast.error(`Access denied. You need a ${requiredRole} account.`);
       
        return <Navigate to="/" replace />; 
    }

   
    return <Outlet />;
};

export default ProtectedRoute;