"use client";
import {createContext,useContext,useEffect,useMemo,useState} from 'react';
import {products} from '@/lib/products';
export type CartItem={handle:string;title:string;image:string;variantId:string;variantLabel:string;price:number;qty:number};
const inventory=new Map(products.flatMap(p=>p.variants.map(v=>[p.handle+'|'+v.id,{p,v}] as const)));
export function limit(i:CartItem){
  const row=inventory.get(i.handle+'|'+i.variantId);
  return !row||row.p.quote?0:row.v.stock??99;
}
function restore(rows:CartItem[]){
  return rows.flatMap(i=>{
    const row=inventory.get(i.handle+'|'+i.variantId);
    if(!row||!limit(i))return [];
    const {p,v}=row;
    return [{...i,title:p.title,price:v.price,variantLabel:v.options.map(o=>o.value).join(' / '),qty:Math.min(limit(i),Math.max(1,Math.floor(i.qty)||1))}];
  });
}
type Ctx={items:CartItem[];add:(i:CartItem)=>void;remove:(k:string)=>void;setQty:(k:string,q:number)=>void;clear:()=>void;count:number;total:number;open:boolean;setOpen:(v:boolean)=>void};
const C=createContext<Ctx|null>(null); const KEY='01dobrasil-cart-v1';
export function CartProvider({children}:{children:React.ReactNode}){const[items,setItems]=useState<CartItem[]>([]);const[open,setOpen]=useState(false);useEffect(()=>{try{const x=localStorage.getItem(KEY);if(x)setItems(restore(JSON.parse(x)))}catch{}},[]);useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(items))}catch{}},[items]);
useEffect(()=>{
  if(!open)return;
  const scrollY=window.scrollY;
  const body=document.body;
  const html=document.documentElement;
  const previous={
    bodyPosition:body.style.position,
    bodyTop:body.style.top,
    bodyLeft:body.style.left,
    bodyRight:body.style.right,
    bodyWidth:body.style.width,
    bodyOverflow:body.style.overflow,
    htmlOverflow:html.style.overflow,
  };
  body.style.position='fixed';
  body.style.top=`-${scrollY}px`;
  body.style.left='0';
  body.style.right='0';
  body.style.width='100%';
  body.style.overflow='hidden';
  html.style.overflow='hidden';
  return()=>{
    body.style.position=previous.bodyPosition;
    body.style.top=previous.bodyTop;
    body.style.left=previous.bodyLeft;
    body.style.right=previous.bodyRight;
    body.style.width=previous.bodyWidth;
    body.style.overflow=previous.bodyOverflow;
    html.style.overflow=previous.htmlOverflow;
    window.scrollTo(0,scrollY);
  };
},[open]);
const add=(i:CartItem)=>{if(!limit(i))return;setItems(a=>{const k=i.handle+'|'+i.variantId;const p=a.findIndex(x=>x.handle+'|'+x.variantId===k);if(p<0)return[...a,...restore([i])];return a.map((x,n)=>n===p?{...x,qty:Math.min(limit(x),x.qty+i.qty)}:x)});setOpen(true)};const remove=(k:string)=>setItems(a=>a.filter(x=>x.handle+'|'+x.variantId!==k));const setQty=(k:string,q:number)=>setItems(a=>a.map(x=>x.handle+'|'+x.variantId===k?{...x,qty:Math.max(1,Math.min(limit(x),q))}:x));const clear=()=>setItems([]);const count=items.reduce((s,x)=>s+x.qty,0),total=items.reduce((s,x)=>s+x.price*x.qty,0);const v=useMemo(()=>({items,add,remove,setQty,clear,count,total,open,setOpen}),[items,count,total,open]);return <C.Provider value={v}>{children}</C.Provider>};export const useCart=()=>{const c=useContext(C);if(!c)throw Error('CartProvider');return c};