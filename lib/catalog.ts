export type CatalogItem = {id:string;name:string;category:string;color:string;image:string;photos?:string[];source:string};
// Catálogo de referência baseado exclusivamente nas 8 fotos de shorts enviadas pelo WhatsApp.
// A última imagem do arquivo (tabela de cores com o garoto) foi intencionalmente ignorada.
export const catalog:CatalogItem[] = [
  {id:'uz-short-cinza-claro',name:'Short de moletom Uzilai',category:'Shorts',color:'Cinza-claro',image:'/products/uzilai/short-cinza-claro.webp',photos:['/products/uzilai/short-cinza-claro.webp'],source:'/products/uzilai/short-cinza-claro.webp'},
  {id:'uz-short-grafite',name:'Short de moletom Uzilai',category:'Shorts',color:'Grafite',image:'/products/uzilai/short-grafite.webp',photos:['/products/uzilai/short-grafite.webp'],source:'/products/uzilai/short-grafite.webp'},
  {id:'uz-short-cor-a-confirmar',name:'Short de moletom Uzilai',category:'Shorts',color:'Cor a confirmar',image:'/products/uzilai/short-cor-a-confirmar.webp',photos:['/products/uzilai/short-cor-a-confirmar.webp'],source:'/products/uzilai/short-cor-a-confirmar.webp'},
  {id:'uz-short-telha',name:'Short de moletom Uzilai',category:'Shorts',color:'Telha',image:'/products/uzilai/short-telha.webp',photos:['/products/uzilai/short-telha.webp'],source:'/products/uzilai/short-telha.webp'},
  {id:'uz-short-preto',name:'Short de moletom Uzilai',category:'Shorts',color:'Preto',image:'/products/uzilai/short-preto.webp',photos:['/products/uzilai/short-preto.webp'],source:'/products/uzilai/short-preto.webp'},
  {id:'uz-short-marrom',name:'Short de moletom Uzilai',category:'Shorts',color:'Marrom',image:'/products/uzilai/short-marrom.webp',photos:['/products/uzilai/short-marrom.webp'],source:'/products/uzilai/short-marrom.webp'},
  {id:'uz-short-branco',name:'Short de moletom Uzilai',category:'Shorts',color:'Branco',image:'/products/uzilai/short-branco.webp',photos:['/products/uzilai/short-branco.webp'],source:'/products/uzilai/short-branco.webp'},
  {id:'uz-short-verde-escuro',name:'Short de moletom Uzilai',category:'Shorts',color:'Verde-escuro',image:'/products/uzilai/short-verde-escuro.webp',photos:['/products/uzilai/short-verde-escuro.webp'],source:'/products/uzilai/short-verde-escuro.webp'}
];

export const uzilaiShortColors = catalog;
export const allCatalog = catalog;
export const catalogSources = catalog.map(c=>({image:c.image,source:c.source,label:c.color}));
export const productCategories = ['Shorts'];
