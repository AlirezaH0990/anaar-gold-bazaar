import ring from '@/assets/ring.asset.json';
import necklace from '@/assets/necklace.asset.json';
import bracelet from '@/assets/bracelet.asset.json';
import earrings from '@/assets/earrings.asset.json';
import editorial from '@/assets/editorial.asset.json';

export type ProductStatus = 'available' | 'sold' | 'reserved' | 'unavailable' | 'loading' | 'image-error';
export type CardConcept = 'editorial' | 'boutique' | 'commerce';
export interface ProductViewModel {
  id: string; name: string; category: string; image: string; weight: string;
  goldType: 'new' | 'used'; priceToman: string | null; previousPriceToman?: string;
  discount?: number; status: ProductStatus;
}
export interface CategoryViewModel { id: string; title: string; image: string }
export interface CatalogAdapter {
  products: () => Promise<ProductViewModel[]>;
  categories: () => Promise<CategoryViewModel[]>;
  search: (query: string) => Promise<ProductViewModel[]>;
}
export const heroImage = editorial.url;
export const mockProducts: ProductViewModel[] = [
  {id:'anar-01',name:'انگشتر طلای موج',category:'انگشتر',image:ring.url,weight:'۳٫۲۵۰',goldType:'new',priceToman:'۲۴۸۰۰۰۰۰',status:'available'},
  {id:'anar-02',name:'گردنبند طلای آفتاب',category:'گردنبند',image:necklace.url,weight:'۲٫۱۰۰',goldType:'new',priceToman:'۱۶۹۰۰۰۰۰',previousPriceToman:'۱۸۷۰۰۰۰۰',discount:10,status:'available'},
  {id:'anar-03',name:'دستبند طلای پیچک',category:'دستبند',image:bracelet.url,weight:'۵٫۴۰۰',goldType:'used',priceToman:'۳۸۶۰۰۰۰۰',status:'available'},
  {id:'anar-04',name:'گوشواره طلای ماه',category:'گوشواره',image:earrings.url,weight:'۲٫۸۰۰',goldType:'new',priceToman:'۲۱۲۰۰۰۰۰',status:'available'},
];
export const mockCategories: CategoryViewModel[] = mockProducts.map(p=>({id:p.category,title:p.category,image:p.image}));
export function normalizeSearch(value: string) {
  return value.replace(/[۰-۹]/g, x => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(x))).replace(/[٠-٩]/g,x=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(x))).replace(/ي/g,'ی').replace(/ك/g,'ک').trim().toLowerCase();
}
export function searchProducts(query: string) { const q=normalizeSearch(query); return mockProducts.filter(p=>normalizeSearch(`${p.name} ${p.category} ${p.id}`).includes(q)); }
export const mockCatalogAdapter: CatalogAdapter = {
  products: async () => mockProducts,
  categories: async () => mockCategories,
  search: async (query) => searchProducts(query),
};
export const catalogQueryOptions = {queryKey:['mock-catalog'], queryFn: mockCatalogAdapter.products};
export function formatToman(value: string) {
  const normalized=normalizeSearch(value);
  return /^\d+$/.test(normalized) ? BigInt(normalized).toLocaleString('fa-IR') : '—';
}
export function toggleComparison(ids: string[], id: string): {ids: string[]; limitReached: boolean} {
  if(ids.includes(id)) return {ids:ids.filter(x=>x!==id),limitReached:false};
  if(ids.length>=4) return {ids,limitReached:true};
  return {ids:[...ids,id],limitReached:false};
}
export const statusLabels: Record<ProductStatus,string> = {available:'موجود',sold:'فروخته شد',reserved:'رزرو شده',unavailable:'قیمت در دسترس نیست',loading:'در حال دریافت', 'image-error':'تصویر در دسترس نیست'};
