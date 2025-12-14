import { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext(null); //CartContext.Provider, Provider는 하위 컴포넌트에 값을 전달

export function CartProvider({children}){
  const [items,setItems] = useState([]);//장바구니 상품 목록

  const addItem = (item)=>{
    setItems((prev)=>{
      const i = prev.findIndex(v=>v.id === item.id);
      if(i === -1) return [...prev, {...item, qty:1}];
      const next = [...prev];
      next[i]= {...next[i], qty:next[i].qty + 1}
      return next;
    });
  }
  const count = useMemo(()=>
    items.reduce((sum,it)=>sum+it.qty, 0)
  , [items]);

  const value = useMemo(()=>({items, addItem, count}), [items, count]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(){
  const ctx = useContext(CartContext);
  if(!ctx) throw new Error('useCart는 CartProvider 안에서만 사용가능합니다.');
  return ctx;
}