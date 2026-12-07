import {createContext,useContext,useEffect,useMemo,useState} from "react";
const C=createContext(null);
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
export function ShopProvider({children}){
 const[cart,setCart]=useState(()=>read("ss-cart",[]));
 const[wishlist,setWishlist]=useState(()=>read("ss-wishlist",[]));
 const[orders,setOrders]=useState(()=>read("ss-orders",[]));
 useEffect(()=>localStorage.setItem("ss-cart",JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem("ss-wishlist",JSON.stringify(wishlist)),[wishlist]);
 useEffect(()=>localStorage.setItem("ss-orders",JSON.stringify(orders)),[orders]);
 const addToCart=(p,q=1)=>setCart(c=>c.some(x=>x.id===p.id)?c.map(x=>x.id===p.id?{...x,quantity:Math.min((x.stock||99),x.quantity+q)}:x):[...c,{...p,quantity:Math.min((p.stock||99),q)}]);
 const updateQuantity=(id,q)=>setCart(c=>q<1?c.filter(x=>x.id!==id):c.map(x=>x.id===id?{...x,quantity:Math.min(x.stock||99,q)}:x));
 const removeFromCart=id=>setCart(c=>c.filter(x=>x.id!==id));
 const clearCart=()=>setCart([]);
 const toggleWishlist=p=>setWishlist(w=>w.some(x=>x.id===p.id)?w.filter(x=>x.id!==p.id):[...w,p]);
 const isWishlisted=id=>wishlist.some(x=>x.id===id);
 const cartCount=cart.reduce((s,x)=>s+x.quantity,0);
 const subtotal=cart.reduce((s,x)=>s+x.price*x.quantity,0);
 const placeOrder=details=>{
   const order={id:`SS-${Date.now().toString().slice(-8)}`,createdAt:new Date().toISOString(),items:cart,total:subtotal+(subtotal>=75||subtotal===0?0:6.95),details};
   setOrders(old=>[order,...old]);setCart([]);return order;
 };
 const value=useMemo(()=>({cart,wishlist,orders,addToCart,updateQuantity,removeFromCart,clearCart,toggleWishlist,isWishlisted,cartCount,subtotal,placeOrder}),[cart,wishlist,orders,cartCount,subtotal]);
 return <C.Provider value={value}>{children}</C.Provider>;
}
export const useShop=()=>{const v=useContext(C);if(!v)throw Error("useShop must be inside ShopProvider");return v};
