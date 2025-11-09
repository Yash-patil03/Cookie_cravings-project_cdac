// import React, { useEffect, useState } from "react";
// import API from "../api/api";
// import { toast } from "react-toastify";

// export default function Orders() {
//   const [orders, setOrders] = useState([]);

//   const fetchOrders = async () => {
//     try {
//       const res = await API.get("/orders");
//       setOrders(res.data);
//     } catch {
//       toast.error("Failed to fetch orders!");
//     }
//   };

//   const cancelOrder = async (id) => {
//     try {
//       await API.delete(`/orders/${id}`);
//       toast.success("Order cancelled!");
//       fetchOrders();
//     } catch {
//       toast.error("Cancel failed!");
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   return (
//     <div>
//       <h3>Your Orders</h3>
//       {orders.map((o) => (
//         <div key={o.id} className="card p-3 mb-2">
//           <b>Order #{o.id}</b> - Product ID: {o.product_id}
//           <button className="btn btn-danger btn-sm float-end"
//             onClick={() => cancelOrder(o.id)}>Cancel</button>
//         </div>
//       ))}
//     </div>
//   );
// }
// src/pages/Orders.jsx (FINAL FIX: Correct API endpoints and UI)

import React, { useEffect, useState } from "react";
import API from "../api/api";
import { toast } from "react-toastify";
import { Container, Table, Button, Alert, Spinner } from 'react-bootstrap';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  
  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders/my-orders"); 
      setOrders(res.data);
    } catch (error) {
      toast.error("Failed to fetch orders!");
    } finally {
        setLoading(false);
    }
  };

  const cancelOrder = async (id) => {
    if (!window.confirm("Do you want to cancel Order #" + id + "?")) {
        return;
    }
    try {
      
      await API.patch(`/orders/cancel/${id}`); 
      
      toast.success("Order cancelled!");
      
      
      setOrders(prevOrders => 
        prevOrders.map(order => 
            order.id === id ? { ...order, status: 'Cancelled' } : order
        )
      );

    } catch (error) {
      toast.error(error.response?.data?.message || "Cancel failed!");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <Container className="text-center mt-5"><Spinner animation="border" /></Container>;

  // Dummy logic: Product details ko theek se show karne ke liye
  const getProductDetails = (productId) => {
    return { name: `Product ID: ${productId}`, price: Math.floor(productId * 1.5 + 100) };
  };

  return (
    <Container className="my-5">
      <h2>🛍️ Your Orders</h2>
      {orders.length === 0 && <Alert variant="info" className="mt-4">No orders placed yet.</Alert>}
      
      <Table striped bordered hover responsive className="mt-4">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product Name</th>
            <th>Price (₹)</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
            {orders.map((o) => {
                const product = getProductDetails(o.product_id); // Dummy data display
                return (
                <tr key={o.id}>
                    <td>**#{o.id}**</td>
                    <td>{product.name}</td>
                    <td>₹{product.price}</td>
                    <td>{new Date(o.order_date).toLocaleDateString()}</td>
                    <td>
                        <span className={`badge ${o.status === 'Cancelled' ? 'bg-danger' : (o.status === 'Placed' ? 'bg-warning text-dark' : 'bg-success')}`}>
                            {o.status}
                        </span>
                    </td>
                    <td>
                        {o.status === 'Placed' ? ( 
                        <Button 
                            variant="danger" 
                            size="sm"
                            onClick={() => cancelOrder(o.id)}>
                            Cancel
                        </Button>
                        ) : (
                            <span className="text-muted">No action</span>
                        )}
                    </td>
                </tr>
            )})}
        </tbody>
      </Table>
    </Container>
  );
}