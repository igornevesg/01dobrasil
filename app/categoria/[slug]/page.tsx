import ProductGrid from '@/components/ProductGrid';
import Link from 'next/link';
import {categories,collectionNames,productsForCollection} from '@/lib/products';

export default async function Page({params}:{params:Promise<{slug:string}>}){
  const{slug}=await params;
  const category=categories.find(item=>item.slug===slug);
  const items=productsForCollection(slug);
  const title=collectionNames[slug]||category?.name||'Produtos';

  return <div className="container category">
    <h1>{title}</h1>
    {category?.children&&<div className="collectionLinks">{category.children.map(collection=><Link key={collection.slug} href={'/categoria/'+collection.slug}>{collection.name}</Link>)}</div>}
    <p>{items.length} produtos encontrados</p>
    <ProductGrid items={items}/>
  </div>;
}
