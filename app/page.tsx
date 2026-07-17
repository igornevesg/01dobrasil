import Link from 'next/link';
import ProductGrid from '@/components/ProductGrid';
import {productsForCollection} from '@/lib/products';

export default function Home(){
  const perfumes=productsForCollection('perfumes').slice(0,10);
  const arabes=productsForCollection('perfumes-arabes').slice(0,10);
  const bodySplashes=productsForCollection('body-splash').slice(0,10);
  const pastas=productsForCollection('creme-corporal-pasta').slice(0,10);

  return <>
    <Link href="/categoria/perfumes" className="hero" aria-label="Comprar importados com desconto">
      <img src="/images/banner-principal.webp" alt="Somos a 01 em importados"/>
    </Link>

    <Section title="Perfumes Importados" items={perfumes} href="/categoria/perfumes"/>

    <Banner href="/categoria/perfumes-arabes" src="/images/banner-perfumes-arabes.jpeg" alt="Perfumaria árabe"/>
    <Section title="Perfumes Árabes" items={arabes} href="/categoria/perfumes-arabes"/>

    <div className="duo categoryBanners">
      <Link href="/categoria/perfumes-femininos" aria-label="Ver perfumes femininos">
        <img src="/images/banner-perfumes-elas.webp" alt="Perfumes para elas"/>
      </Link>
      <Link href="/categoria/perfumes-masculinos" aria-label="Ver perfumes masculinos">
        <img src="/images/banner-perfumes-eles.webp" alt="Perfumes para eles"/>
      </Link>
    </div>

    <Banner href="/categoria/body-splash" src="/images/banner-body-splashes.webp" alt="Body splashes"/>
    <Section title="Body Splash" items={bodySplashes} href="/categoria/body-splash"/>

    <Banner href="/categoria/creme-corporal-pasta" src="/images/banner-pastas-hidratantes.webp" alt="Pastas hidratantes"/>
    <Section title="Pasta Corporal" items={pastas} href="/categoria/creme-corporal-pasta"/>
  </>;
}

function Banner({href,src,alt}:{href:string;src:string;alt:string}){
  return <Link href={href} className="wideBanner" aria-label={alt}>
    <img src={src} alt={alt}/>
  </Link>;
}

function Section({title,items,href}:{title:string;items:ReturnType<typeof productsForCollection>;href:string}){
  return <section className="section">
    <div className="sectionHead"><h2>{title}</h2><Link href={href}>Ver mais</Link></div>
    <ProductGrid items={items}/>
  </section>;
}
