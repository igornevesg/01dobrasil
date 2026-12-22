import data from './products.json';

export type Variant={
  id:string;
  options:{name:string;value:string}[];
  price:number;
  compareAt:number|null;
  image:string|null;
  available:boolean;
  stock?:number;
};

export type Product={
  handle:string;
  quote?:boolean;
  title:string;
  description:string;
  vendor:string;
  category:string;
  images:string[];
  variants:Variant[];
  seoTitle:string;
  seoDescription:string;
};

export const products=(data as Product[]).slice().sort((a,b)=>Number(b.variants.some(v=>v.stock!==0))-Number(a.variants.some(v=>v.stock!==0)));

export const perfumeCollections=[
  {slug:'perfumes-arabes',name:'Perfumes Árabes'},
  {slug:'perfumes-de-grife',name:'Perfumes de Grife'},
  {slug:'perfumes-masculinos',name:'Perfumes Masculinos'},
  {slug:'perfumes-femininos',name:'Perfumes Femininos'},
  {slug:'perfumes-arabes-miniaturas',name:'Perfumes Árabes Miniaturas'},
];

export const cosmeticCollections=[
  {slug:'body-splash',name:'Body Splash'},
  {slug:'hidratante',name:'Hidratantes'},
  {slug:'creme-corporal-pasta',name:'Pasta Corporal'},
];

export const categories=[
  {slug:'perfumes',name:'Perfumes',children:perfumeCollections},
  {slug:'decants',name:'Decants'},
  {slug:'cosmeticos',name:'Cosméticos',children:cosmeticCollections},
  {slug:'kits-para-presentear',name:'Kits Para Presentear'},
];

const normalize=(value:string)=>value
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'')
  .toLowerCase();

const searchable=(product:Product)=>normalize([
  product.title,
  product.description,
  product.vendor,
  product.seoTitle,
  product.seoDescription,
].join(' '));

const isDecant=(product:Product)=>normalize(product.title).includes('[decant]')||product.category==='decants';
const isBodyProduct=(text:string)=>text.includes('body splash')||text.includes('pasta hidratante')||text.includes('pasta corporal')||text.includes('hidratante corporal');
const isPerfume=(product:Product)=>{
  const text=searchable(product);
  return !isDecant(product)&&!isBodyProduct(text)&&!normalize(product.title).startsWith('kit ')&&(
    text.includes('perfume')||text.includes('eau de parfum')||text.includes('eau de toilette')
  );
};
const isMiniature=(product:Product)=>{
  const text=searchable(product);
  return text.includes('miniatura')||/\b(20|25|30)\s*ml\b/.test(normalize(product.title));
};
const isArabian=(product:Product)=>{
  const text=searchable(product);
  const arabBrands=['lattafa','maison alhambra','al wataniah','armaf','afnan','french avenue','asdaaf','orientica'];
  return text.includes('arabe')||arabBrands.some(brand=>text.includes(brand));
};
const isMasculine=(product:Product)=>{
  const text=searchable(product);
  return text.includes('masculin')||text.includes('pour homme')||text.includes('homme');
};
const isFeminine=(product:Product)=>{
  const text=searchable(product);
  return text.includes('feminin')||text.includes('pour femme')||text.includes('for women');
};
const grifeVendors=[
  'paco rabanne','rabanne','carolina herrera','lancôme','lancome','jean paul gautier',
  'jacques bogart','prada','giorgio armani','dior','chanel','versace','dolce & gabbana',
  'dolce gabbana','givenchy','burberry','calvin klein','hugo boss','ysl','yves saint laurent'
];
const isDesigner=(product:Product)=>{
  const text=searchable(product);
  return grifeVendors.some(vendor=>text.includes(normalize(vendor)))||text.includes('perfume importado');
};

const isBodySplash=(product:Product)=>normalize(product.title).startsWith('body splash ');
const isMoisturizer=(product:Product)=>normalize(product.title).startsWith('hidratante ');
const isBodyPaste=(product:Product)=>normalize(product.title).startsWith('pasta ');
const isCosmetic=(product:Product)=>isBodySplash(product)||isMoisturizer(product)||isBodyPaste(product);

export function productsForCollection(slug:string):Product[]{
  switch(slug){
    case 'kits-para-presentear': return products.filter(p=>normalize(p.title).startsWith('kit '));
    case 'perfumes':
      return products.filter(isPerfume);
    case 'perfumes-arabes':
      return products.filter(product=>isPerfume(product)&&isArabian(product)&&!isMiniature(product));
    case 'perfumes-de-grife':
    case 'perfumes-importados-de-grife':
      return products.filter(product=>isPerfume(product)&&isDesigner(product));
    case 'perfumes-femininos':
      return products.filter(product=>isPerfume(product)&&isFeminine(product));
    case 'perfumes-masculinos':
      return products.filter(product=>isPerfume(product)&&isMasculine(product));
    case 'perfumes-arabes-miniaturas':
    case 'perfumes-arabes-miniatura':
      return products.filter(product=>isPerfume(product)&&isArabian(product)&&isMiniature(product));
    case 'cosmeticos':
      return products.filter(isCosmetic);
    case 'body-splash':
    case 'body-splashes':
      return products.filter(isBodySplash);
    case 'hidratante':
    case 'hidratantes':
      return products.filter(isMoisturizer);
    case 'creme-corporal-pasta':
    case 'pasta-corporal':
    case 'pastas-hidratantes':
      return products.filter(isBodyPaste);
    default:
      return products.filter(product=>product.category===slug);
  }
}

export const collectionNames:Record<string,string>={
  perfumes:'Perfumes',
  'perfumes-arabes':'Perfumes Árabes',
  'perfumes-de-grife':'Perfumes de Grife',
  'perfumes-importados-de-grife':'Perfumes de Grife',
  'perfumes-femininos':'Perfumes Femininos',
  'perfumes-masculinos':'Perfumes Masculinos',
  'perfumes-arabes-miniaturas':'Perfumes Árabes Miniaturas',
  'perfumes-arabes-miniatura':'Perfumes Árabes Miniaturas',
  cosmeticos:'Cosméticos',
  'body-splash':'Body Splash',
  'body-splashes':'Body Splash',
  hidratante:'Hidratantes',
  hidratantes:'Hidratantes',
  'creme-corporal-pasta':'Pasta Corporal',
  'pasta-corporal':'Pasta Corporal',
  'pastas-hidratantes':'Pasta Corporal',
};
