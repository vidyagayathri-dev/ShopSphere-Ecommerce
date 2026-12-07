import {ArrowLeft,LockKeyhole,ShieldCheck} from "lucide-react";
import {useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import {useShop} from "../context/ShopContext";
import {Empty} from "../components/States";

export default function Checkout(){
 const {cart,subtotal,placeOrder}=useShop(),navigate=useNavigate();
 const [form,setForm]=useState({name:"",email:"",phone:"",address:"",city:"",postal:"",payment:"demo"});
 const [errors,setErrors]=useState({});
 const shipping=subtotal===0||subtotal>=75?0:6.95;
 const change=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=e=>{
   e.preventDefault();
   const next={};
   if(form.name.trim().length<2)next.name="Enter your full name.";
   if(!/^[^\s@]+@[^\s@]+\\.[^\s@]+$/.test(form.email))next.email="Enter a valid email address.";
   if(!/^[0-9+\s()-]{8,15}$/.test(form.phone))next.phone="Enter a valid phone number.";
   if(form.address.trim().length<5)next.address="Enter your street address.";
   if(form.city.trim().length<2)next.city="Enter your city.";
   if(!/^[A-Za-z0-9 -]{4,10}$/.test(form.postal))next.postal="Enter a valid postal code.";
   setErrors(next);
   if(Object.keys(next).length)return;
   const order=placeOrder(form);navigate(`/order-success/${order.id}`,{state:{order}});
 };
 if(!cart.length)return <section className="container page"><Empty title="Your bag is empty" message="Add a few favourites before heading to checkout."/><Link to="/shop" className="btn dark center">Explore products</Link></section>;
 return <section className="container page">
  <Link to="/cart" className="back"><ArrowLeft size={15}/> Back to bag</Link>
  <div className="pagetitle"><div><span className="eyebrow">ALMOST YOURS</span><h1>Checkout<span>.</span></h1><p>Enter your details to complete this demo order.</p></div></div>
  <div className="checkout-layout">
   <form className="checkout-form" onSubmit={submit} noValidate>
    <div className="checkout-section"><span className="step-label">01 / DELIVERY DETAILS</span><h2>Where should we send it?</h2>
     <div className="form-grid">
      <label className="wide">Full name<input name="name" value={form.name} onChange={change} placeholder="Your name"/>{errors.name&&<small className="field-error">{errors.name}</small>}</label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com"/>{errors.email&&<small className="field-error">{errors.email}</small>}</label>
      <label>Phone number<input name="phone" value={form.phone} onChange={change} placeholder="+91 98765 43210"/>{errors.phone&&<small className="field-error">{errors.phone}</small>}</label>
      <label className="wide">Street address<input name="address" value={form.address} onChange={change} placeholder="House number, street, area"/>{errors.address&&<small className="field-error">{errors.address}</small>}</label>
      <label>City<input name="city" value={form.city} onChange={change} placeholder="Chennai"/>{errors.city&&<small className="field-error">{errors.city}</small>}</label>
      <label>Postal code<input name="postal" value={form.postal} onChange={change} placeholder="600001"/>{errors.postal&&<small className="field-error">{errors.postal}</small>}</label>
     </div>
    </div>
    <div className="checkout-section"><span className="step-label">02 / PAYMENT METHOD</span><h2>Choose how to pay</h2>
     <label className="payment-option"><input type="radio" name="payment" value="demo" checked readOnly/><span><b>Demo checkout</b><small>No real payment is collected. This prototype simulates order placement.</small></span><ShieldCheck size={20}/></label>
    </div>
    <button className="btn dark place-order" type="submit"><LockKeyhole size={16}/> Place demo order</button>
    <p className="secure-note">Prototype only · Do not enter real payment card details.</p>
   </form>
   <aside className="summary"><span className="eyebrow">ORDER REVIEW</span><h2>Your order</h2>{cart.map(item=><div className="checkout-item" key={item.id}><img src={item.thumbnail} alt=""/><span>{item.title}<small>Qty {item.quantity}</small></span><b>${(item.price*item.quantity).toFixed(2)}</b></div>)}<div><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div><div><span>Delivery</span><b>{shipping?"$6.95":"Complimentary"}</b></div><div className="total"><span>Total</span><b>${(subtotal+shipping).toFixed(2)}</b></div></aside>
  </div>
 </section>;
}
