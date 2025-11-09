// // src/components/ProductCard.js
// import React from 'react';
// import { Card, Button } from 'react-bootstrap';

// // Yeh component ProductList.js mein use hota hai.
// // Ismein 'product' object aur 'onPlaceOrder' function props ke roop mein aate hain.
// const ProductCard = ({ product, onPlaceOrder, auth }) => {
//     return (
//         // Card component product details display karne ke liye
//         <Card className="shadow-sm h-100">
            
//             {/* Optional: Agar aapke paas image ka URL hai, toh yahan daal sakte hain */}
//         <Card.Img
//   variant="top"
//   src="https://via.placeholder.com/300x180?text=Cookie"
//   alt={product.name}
//   onError={(e) => {
//     console.log("Image failed:", e.target.src);
//     e.target.src = "https://picsum.photos/300/180"; // fallback image if original fails
//   }}
// />

            
//             <Card.Body>
//                 <Card.Title className="text-primary">{product.name}</Card.Title>
//                 <Card.Text>
//                     <strong>Price:</strong> ₹{product.price} <br/>
//                     <strong>Qty:</strong> {product.quantity} units <br/>
//                     <small className="text-muted">{product.description}</small>
//                 </Card.Text>
                
//                 {/* Order Button Logic */}
//                 {auth.isAuthenticated && auth.role === 'customer' ? (
//                     // Customer logged in hai toh Place Order button dikhao
//                     <Button 
//                         variant="success" 
//                         onClick={() => onPlaceOrder(product.id)} 
//                         disabled={product.quantity <= 0} // Agar quantity 0 hai toh disable kar do
//                     >
//                         {product.quantity > 0 ? 'Place Order' : 'Out of Stock'}
//                     </Button>
//                 ) : (
//                     // Agar logged in nahi hai ya koi aur role hai, toh informative button dikhao
//                     <Button variant="outline-success" disabled>
//                         {auth.isAuthenticated ? `Logged in as ${auth.role}` : 'Login to Order'}
//                     </Button>
//                 )}
//             </Card.Body>
//         </Card>
//     );
// };



import React from "react";
import { Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; 
import cookieDefault from "../assets/cookie-default.jpg";

const cookieImages = {
  chocolate:
    "https://images.pexels.com/photos/4109995/pexels-photo-4109995.jpeg?auto=compress&cs=tinysrgb&w=800",
  "red velvet":
    "https://images.pexels.com/photos/4110007/pexels-photo-4110007.jpeg?auto=compress&cs=tinysrgb&w=800",
  peanut:
    "https://images.pexels.com/photos/4110012/pexels-photo-4110012.jpeg?auto=compress&cs=tinysrgb&w=800",
  white:
    "https://images.pexels.com/photos/4110024/pexels-photo-4110024.jpeg?auto=compress&cs=tinysrgb&w=800",
  birthday:
    "https://images.pexels.com/photos/4110016/pexels-photo-4110016.jpeg?auto=compress&cs=tinysrgb&w=800",
  classic:
    "https://images.pexels.com/photos/4109993/pexels-photo-4109993.jpeg?auto=compress&cs=tinysrgb&w=800",
  oats:
    "https://images.pexels.com/photos/4109998/pexels-photo-4109998.jpeg?auto=compress&cs=tinysrgb&w=800",
  caramel:
    "https://images.unsplash.com/photo-1622219670702-29cdded0b198?auto=format&fit=crop&w=800&q=80",
  nutty:
    "https://images.unsplash.com/photo-1616605439183-0a4c7a0e94cb?auto=format&fit=crop&w=800&q=80",
  butter:
    "https://images.unsplash.com/photo-1621243404848-8f416fdb9d25?auto=format&fit=crop&w=800&q=80",
  default: cookieDefault,
};

const ProductCard = ({ product, onPlaceOrder, auth }) => {
  const navigate = useNavigate(); // to redirect user

  const lowerName = (product?.name || "").toLowerCase().trim();
  let cookieImage = cookieImages.default;

  if (lowerName.includes("chocolate")) cookieImage = cookieImages.chocolate;
  else if (lowerName.includes("red velvet"))
    cookieImage = cookieImages["red velvet"];
  else if (lowerName.includes("peanut")) cookieImage = cookieImages.peanut;
  else if (lowerName.includes("white")) cookieImage = cookieImages.white;
  else if (lowerName.includes("birthday"))
    cookieImage = cookieImages.birthday;
  else if (lowerName.includes("classic")) cookieImage = cookieImages.classic;
  else if (lowerName.includes("oat")) cookieImage = cookieImages.oats;
  else if (lowerName.includes("caramel")) cookieImage = cookieImages.caramel;
  else if (lowerName.includes("nutty")) cookieImage = cookieImages.nutty;
  else if (lowerName.includes("butter")) cookieImage = cookieImages.butter;

  console.log(" Product:", product.name, "| Image:", cookieImage);

  
  const handleLoginRedirect = () => {
    navigate("/login");
  };

  return (
    <Card className="shadow-sm h-100">
      <Card.Img
        variant="top"
        src={cookieImage}
        alt={product.name}
        onError={(e) => (e.target.src = cookieImages.default)}
        style={{
          objectFit: "cover",
          height: "180px",
          borderTopLeftRadius: "10px",
          borderTopRightRadius: "10px",
          backgroundColor: "#f8f9fa",
        }}
      />
..
      <Card.Body>
        <Card.Title className="text-primary">{product.name}</Card.Title>
        <Card.Text>
          <strong>Price:</strong> ₹{product.price} <br />
          <strong>Qty:</strong> {product.quantity} units <br />
          <small className="text-muted">{product.description}</small>
        </Card.Text>

        {auth?.isAuthenticated && auth.role === "customer" ? (
          <Button
            variant="success"
            onClick={() => onPlaceOrder(product.id)}
            disabled={product.quantity <= 0}
          >
            {product.quantity > 0 ? "Place Order" : "Out of Stock"}
          </Button>
        ) : (
       
          <Button variant="outline-success" onClick={handleLoginRedirect}>
            Login to Order
          </Button>
        )}
       </Card.Body>
    </Card>
  );
};

export default ProductCard;