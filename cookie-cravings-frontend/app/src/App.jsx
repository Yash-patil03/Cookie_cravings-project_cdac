// // src/App.jsx (FINAL Protected Code - Use this to replace your file)

// import React from 'react';
// import { Container } from 'react-bootstrap'; 
// import { Routes, Route } from 'react-router-dom';

// // 🎯 CRITICAL IMPORT: Protection component
// import ProtectedRoute from './components/ProtectedRoute.jsx'; 

// // Components
// import Header from './components/Header.jsx'; 
// import Footer from './components/Footer.jsx'; 
// import ProductList from './pages/ProductList.jsx'; 
// import InventoryManager from './pages/InventoryManager.jsx';

// // Customer Pages
// import CustomerLogin from './pages/CustomerLogin.jsx';
// import CustomerSignup from './pages/CustomerSignup.jsx';
// // Import other common pages (Agar yeh exist karte hain toh)
//  import Contact from './pages/Contact.jsx';
//  import About from './pages/About.jsx'; 

// // Seller Pages
// import SellerRegister from './pages/SellerRegister.jsx';
// import SellerLogin from './pages/SellerLogin.jsx'; 
// import SellerDashboard from './pages/SellerDashboard.jsx'; 

// // Admin Pages
// import AdminLogin from './pages/AdminLogin.jsx'; 
// import AdminDashboard from './pages/AdminDashboard.jsx'; 

// function App() {
//   return (
//     <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
//       <Header /> 
      
//       <main style={{ flex: 1 }}> 
//         <Container>
//           <Routes>
            
//             {/* 1. 🔓 PUBLIC ACCESS ROUTES (Unprotected) */}
//             {/* Login, Signup, aur Product Listing/Home Page yahan aayenge */}
//             <Route path="/" element={<ProductList />} /> 
            
//             {/* Customer Auth Routes */}
//             <Route path="/customer/login" element={<CustomerLogin />} />
//             <Route path="/customer/signup" element={<CustomerSignup />} />
//             <Route path="/login" element={<CustomerLogin />} />
//             <Route path="/signup" element={<CustomerSignup />} />
            
//             {/* Seller Auth Routes */}
//             <Route path="/seller/register" element={<SellerRegister />} />
//             <Route path="/seller/login" element={<SellerLogin />} /> 
//                     <Route path="/contact" element={<Contact />} /> 
//             <Route path="/about" element={<About />} /> 
//             {/* Admin Auth Routes */}
//             <Route path="/admin/login" element={<AdminLogin />} /> 


//             {/* 2. 🛡️ ROLE-BASED PROTECTED ROUTES (Nested Routes) */}
            
//             {/* A. Seller Protection (Required Role: 'seller') */}
//             <Route element={<ProtectedRoute requiredRole="seller" />}>
//               <Route path="/seller/dashboard" element={<SellerDashboard />} />
//               <Route path="/seller/inventory" element={<InventoryManager />} /> {/* Inventory Manager Seller ka route hai */}
//             </Route>

           
//             <Route element={<ProtectedRoute requiredRole="admin" />}>
//               <Route path="/admin/dashboard" element={<AdminDashboard />} /> 

//             </Route>

          
//              <Route element={<ProtectedRoute />}>
               
//              </Route>


//             {/* Fallback 404 Route */}
//             <Route path="*" element={<h2>404 - Page Not Found</h2>} />

//           </Routes>
//         </Container>
//       </main>
      
//       <Footer /> 
//     </div>
//   );
// }
// export default App;






// src/App.jsx (FINAL FIX: Adding /my-orders route)

import React from 'react';
import { Container } from 'react-bootstrap'; 
import { Routes, Route } from 'react-router-dom';


import ProtectedRoute from './components/ProtectedRoute.jsx'; 
import Orders from './pages/Orders.jsx'; 


import Header from './components/Header.jsx'; 
import Footer from './components/Footer.jsx'; 
import ProductList from './pages/ProductList.jsx'; 
import InventoryManager from './pages/InventoryManager.jsx';

// Customer Pages
import CustomerLogin from './pages/CustomerLogin.jsx';
import CustomerSignup from './pages/CustomerSignup.jsx';

// Common Pages
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx'; 

// Seller Pages
import SellerRegister from './pages/SellerRegister.jsx';
import SellerLogin from './pages/SellerLogin.jsx'; 
import SellerDashboard from './pages/SellerDashboard.jsx'; 


import AdminLogin from './pages/AdminLogin.jsx'; 
import AdminDashboard from './pages/AdminDashboard.jsx'; 

     function App() {
return (
 <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
 <Header /> 
 <main style={{ flex: 1, }}> 
 <Container>
 <Routes>

 <Route path="/" element={<ProductList />} /> 

 <Route path="/customer/login" element={<CustomerLogin />} />
 <Route path="/customer/signup" element={<CustomerSignup />} />
 <Route path="/login" element={<CustomerLogin />} />
 <Route path="/signup" element={<CustomerSignup />} />
 <Route path="/seller/register" element={<SellerRegister />} />
 <Route path="/seller/login" element={<SellerLogin />} /> 
 <Route path="/contact" element={<Contact />} /> 
 <Route path="/about" element={<About />} /> 
 <Route path="/admin/login" element={<AdminLogin />} /> 



 

 <Route element={<ProtectedRoute />}>

<Route path="/my-orders" element={<Orders />} /> 
</Route>

 

 <Route element={<ProtectedRoute requiredRole="seller" />}>
 <Route path="/seller/dashboard" element={<SellerDashboard />} />
 <Route path="/seller/inventory" element={<InventoryManager />} />
 </Route>

 <Route element={<ProtectedRoute requiredRole="admin" />}>
 <Route path="/admin/dashboard" element={<AdminDashboard />} /> 
 </Route>

 <Route path="*" element={<h2>404 - Page Not Found</h2>} />
   

 </Routes>
 

</Container>
 </main>
 <Footer /> 
 </div>
 );
}
export default App;