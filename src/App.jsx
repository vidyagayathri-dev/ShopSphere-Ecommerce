import{Route,Routes}from"react-router-dom";
import Header from"./components/Header";import Footer from"./components/Footer";
import Home from"./pages/Home";import Shop from"./pages/Shop";import ProductDetails from"./pages/ProductDetails";
import Cart from"./pages/Cart";import Wishlist from"./pages/Wishlist";import Checkout from"./pages/Checkout";
import OrderSuccess from"./pages/OrderSuccess";import Orders from"./pages/Orders";import NotFound from"./pages/NotFound";
export default function App(){return <div className="app"><div className="announcement">COMPLIMENTARY DELIVERY ON ORDERS OVER $75 <b>✦</b> THOUGHTFUL FINDS, DELIVERED.</div><Header/><main><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/product/:id" element={<ProductDetails/>}/><Route path="/cart" element={<Cart/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/order-success/:id" element={<OrderSuccess/>}/><Route path="/orders" element={<Orders/>}/><Route path="*" element={<NotFound/>}/></Routes></main><Footer/></div>}
