"use client";
import Link from 'next/link';
import {ChevronDown,Menu,Search,ShoppingBag,X} from 'lucide-react';
import {useState} from 'react';
import {useCart} from './CartProvider';
import {categories} from '@/lib/products';

export default function Header(){
  const[menuOpen,setMenuOpen]=useState(false);
  const{count,setOpen}=useCart();
  const closeMenu=()=>setMenuOpen(false);

  return <>
    <div className="benefits">
      <span>🚚 FRETE GRÁTIS</span>
      <span>🔥 ATÉ 60% OFF NA NOSSA MEGA PROMOÇÃO</span>
      <span>💳 PARCELAMENTO EM ATÉ 12X SEM JUROS*</span>
    </div>
    <header>
      <button className="icon mobile" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen?<X/>:<Menu/>}</button>
      <Link className="logo" href="/" aria-label="01 do Brasil - início">
        <img src="/images/logo-01-do-brasil.png" alt="01 do Brasil"/>
      </Link>
      <nav className={menuOpen?'show':''}>
        <Link href="/" onClick={closeMenu}>Início</Link>
        {categories.map(category=>category.children?
          <div className="navGroup" key={category.slug}>
            <Link href={'/categoria/'+category.slug} onClick={closeMenu}>{category.name}<ChevronDown size={14}/></Link>
            <div className="submenu">
              {category.children.map(child=><Link key={child.slug} href={'/categoria/'+child.slug} onClick={closeMenu}>{child.name}</Link>)}
            </div>
          </div>
          :<Link key={category.slug} href={'/categoria/'+category.slug} onClick={closeMenu}>{category.name}</Link>)}
        <Link href="/rastrear-pedido" onClick={closeMenu}>Rastrear Pedido</Link>
      </nav>
      <div className="actions">
        <Link className="icon" href="/busca" aria-label="Buscar"><Search/></Link>
        <button className="icon cart" onClick={()=>setOpen(true)} aria-label="Abrir carrinho"><ShoppingBag/><em>{count}</em></button>
      </div>
    </header>
  </>;
}
