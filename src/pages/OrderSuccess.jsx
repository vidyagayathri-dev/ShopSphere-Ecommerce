import {CheckCircle2,Package,ShoppingBag} from "lucide-react";
import {Link,useLocation,useParams} from "react-router-dom";
import {useShop} from "../context/ShopContext";
export default function OrderSuccess(){
 const {id}=useParams(),{orders}=useShop(),location=useLocation();
 const order=location.state?.order||orders.find(x=>x.id===id);
 if(!order)return <section className="container page"><div className="state"><Package/><h3>Order details unavailable</h3><p>This order may have been placed in another browser session.</p><Link className="btn dark" to="/shop">Continue shopping</Link></div></section>;
 return <section className="container page success-page"><div className="success-mark"><CheckCircle2 size={38}/></div><span className="eyebrow">ORDER CONFIRMED</span><h1>Thank you for<br/><em>your order.</em></h1><p>Your demo order has been recorded in this browser.</p><div className="success-card"><div><span>ORDER REFERENCE</span><b>{order.id}</b></div><div><span>ORDER TOTAL</span><b>${order.total.toFixed(2)}</b></div><div><span>ITEMS</span><b>{order.items.reduce((n,x)=>n+x.quantity,0)}</b></div></div><div className="success-actions"><Link className="btn dark" to="/shop"><ShoppingBag size={16}/> Continue shopping</Link><Link className="textlink" to="/orders">View order history</Link></div></section>;
}
