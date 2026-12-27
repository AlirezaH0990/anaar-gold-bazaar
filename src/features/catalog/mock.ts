import ring from '@/assets/ring.asset.json';
import necklace from '@/assets/necklace.asset.json';
import bracelet from '@/assets/bracelet.asset.json';
import earrings from '@/assets/earrings.asset.json';
import editorial from '@/assets/editorial.asset.json';
import ring05 from '@/assets/anar05-ring.asset.json';
import necklace06 from '@/assets/anar05-necklace.asset.json';
import bracelet07 from '@/assets/anar05-bracelet.asset.json';
import earrings08 from '@/assets/anar05-earrings.asset.json';
import ring09 from '@/assets/anar09-ring.asset.json';
import necklace10 from '@/assets/anar09-necklace.asset.json';
import bracelet11 from '@/assets/anar09-bracelet.asset.json';
import earrings12 from '@/assets/anar09-earrings.asset.json';
import detail01 from '@/assets/anar01-ring-detail.asset.json';
import detail02 from '@/assets/anar02-necklace-detail.asset.json';
import detail03 from '@/assets/anar03-bracelet-detail.asset.json';
import detail04 from '@/assets/anar04-earrings-detail.asset.json';
import detail05 from '@/assets/anar05-ring-detail.asset.json';
import detail06 from '@/assets/anar05-necklace-detail.asset.json';
import detail07 from '@/assets/anar05-bracelet-detail.asset.json';
import detail08 from '@/assets/anar05-earrings-detail.asset.json';
import detail09 from '@/assets/anar09-ring-detail.asset.json';
import detail10 from '@/assets/anar09-necklace-detail.asset.json';
import detail11 from '@/assets/anar09-bracelet-detail.asset.json';
import detail12 from '@/assets/anar09-earrings-detail.asset.json';

export type ProductStatus = 'available' | 'sold' | 'reserved' | 'unavailable' | 'loading' | 'image-error';
export type CardConcept = 'editorial' | 'boutique' | 'commerce';
export interface ProductViewModel {
  id: string; slug: string; code: string; name: string; category: string;
  image: string; gallery: string[]; weight: string; goldType: 'new' | 'used';
  purity: string; priceToman: string | null; previousPriceToman?: string;
  discount?: number; status: ProductStatus; description: string;
  attributes: Record<string, string>; collection: string;
}
export interface CategoryViewModel { id: string; title: string; image: string; description: string }
export interface CatalogAdapter {
  products: () => Promise<ProductViewModel[]>;
  categories: () => Promise<CategoryViewModel[]>;
  search: (query: string) => Promise<ProductViewModel[]>;
}
export const heroImage = editorial.url;

const descriptions = {
  ring: 'حلقه‌ای ظریف با فرمی روان که برای استفادهٔ روزمره و لحظه‌های خاص طراحی شده است. این شرح و مشخصات صرفاً برای بررسی رابط نمایشی است.',
  necklace: 'زنجیری سبک با آویزی کوچک که درخششی آرام به استایل روزانه اضافه می‌کند. تصویر و مشخصات این نمونه کاملاً نمایشی‌اند.',
  bracelet: 'دستبندی با فرم موزون و جزئیات نرم، مناسب استفادهٔ تنهایی یا همراه با زیورهای ظریف دیگر. هیچ موجودی واقعی ثبت نشده است.',
  earrings: 'گوشواره‌ای سبک با حرکتی لطیف و درخشش گرم؛ انتخابی برای هر روز. این محصول یک قطعهٔ خیالی در دموست.',
};

export const mockProducts: ProductViewModel[] = [
  {id:'anar-01',slug:'gold-wave-ring',code:'ANAR-۰۰۱',name:'انگشتر طلای موج',category:'انگشتر',image:ring.url,gallery:[ring.url,detail01.url],weight:'۳٫۲۵۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۲۴۸۰۰۰۰۰',status:'available',description:descriptions.ring,attributes:{فرم:'موج',روکش:'بدون روکش',سایز:'۱۴'},collection:'روایت اول'},
  {id:'anar-02',slug:'gold-sun-necklace',code:'ANAR-۰۰۲',name:'گردنبند طلای آفتاب',category:'گردنبند',image:necklace.url,gallery:[necklace.url,detail02.url],weight:'۲٫۱۰۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۱۶۹۰۰۰۰۰',previousPriceToman:'۱۸۷۰۰۰۰۰',discount:10,status:'available',description:descriptions.necklace,attributes:{آویز:'آفتاب',زنجیر:'۴۵ سانتی‌متر',قفل:'طوطی'},collection:'نور روز'},
  {id:'anar-03',slug:'gold-ivy-bracelet',code:'ANAR-۰۰۳',name:'دستبند طلای پیچک',category:'دستبند',image:bracelet.url,gallery:[bracelet.url,detail03.url],weight:'۵٫۴۰۰',goldType:'used',purity:'۱۸ عیار',priceToman:'۳۸۶۰۰۰۰۰',status:'available',description:descriptions.bracelet,attributes:{فرم:'پیچک',طول:'۱۸ سانتی‌متر',وضعیت:'کارکردهٔ سالم'},collection:'روایت دوباره'},
  {id:'anar-04',slug:'gold-moon-earrings',code:'ANAR-۰۰۴',name:'گوشواره طلای ماه',category:'گوشواره',image:earrings.url,gallery:[earrings.url,detail04.url],weight:'۲٫۸۰۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۲۱۲۰۰۰۰۰',status:'available',description:descriptions.earrings,attributes:{فرم:'ماه',قفل:'کلمری',تعداد:'یک جفت'},collection:'شب آرام'},
  {id:'anar-05',slug:'gold-pomegranate-ring',code:'ANAR-۰۰۵',name:'انگشتر طلای انار',category:'انگشتر',image:ring05.url,gallery:[ring05.url,detail05.url],weight:'۱٫۸۵۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۱۵۴۰۰۰۰۰',status:'available',description:descriptions.ring,attributes:{فرم:'انار',نگین:'سرخ نمایشی',سایز:'۱۳'},collection:'امضای انار'},
  {id:'anar-06',slug:'gold-ray-necklace',code:'ANAR-۰۰۶',name:'گردنبند طلای پرتو',category:'گردنبند',image:necklace06.url,gallery:[necklace06.url,detail06.url],weight:'۳٫۷۵۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۲۹۸۰۰۰۰۰',previousPriceToman:'۳۲۵۰۰۰۰۰',discount:8,status:'available',description:descriptions.necklace,attributes:{آویز:'پرتو',زنجیر:'۴۲ سانتی‌متر',قفل:'طوطی'},collection:'نور روز'},
  {id:'anar-07',slug:'gold-twist-bangle',code:'ANAR-۰۰۷',name:'النگو طلای پیچ',category:'دستبند',image:bracelet07.url,gallery:[bracelet07.url,detail07.url],weight:'۷٫۲۰۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۵۵۲۰۰۰۰۰',status:'available',description:descriptions.bracelet,attributes:{فرم:'پیچ',اندازه:'متوسط',ساخت:'یکپارچه'},collection:'خط و فرم'},
  {id:'anar-08',slug:'gold-leaf-earrings',code:'ANAR-۰۰۸',name:'گوشواره طلای برگ',category:'گوشواره',image:earrings08.url,gallery:[earrings08.url,detail08.url],weight:'۳٫۱۰۰',goldType:'used',purity:'۱۸ عیار',priceToman:'۲۱۹۰۰۰۰۰',status:'reserved',description:descriptions.earrings,attributes:{فرم:'برگ',قفل:'آویز',وضعیت:'کارکردهٔ سالم'},collection:'روایت دوباره'},
  {id:'anar-09',slug:'gold-garnet-ring',code:'ANAR-۰۰۹',name:'انگشتر طلای دانهٔ سرخ',category:'انگشتر',image:ring09.url,gallery:[ring09.url,detail09.url],weight:'۲٫۴۰۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۱۹۳۰۰۰۰۰',status:'sold',description:descriptions.ring,attributes:{فرم:'پیچیده',سنگ:'سرخ نمایشی',سایز:'۱۴'},collection:'امضای انار'},
  {id:'anar-10',slug:'gold-crescent-necklace',code:'ANAR-۰۱۰',name:'گردنبند طلای هلال',category:'گردنبند',image:necklace10.url,gallery:[necklace10.url,detail10.url],weight:'۴٫۶۰۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۳۴۹۰۰۰۰۰',status:'available',description:descriptions.necklace,attributes:{آویز:'هلال',زنجیر:'دو ردیفه',قفل:'طوطی'},collection:'شب آرام'},
  {id:'anar-11',slug:'gold-link-bracelet',code:'ANAR-۰۱۱',name:'دستبند طلای حلقه‌به‌حلقه',category:'دستبند',image:bracelet11.url,gallery:[bracelet11.url,detail11.url],weight:'۸٫۱۵۰',goldType:'used',purity:'۱۸ عیار',priceToman:null,status:'unavailable',description:descriptions.bracelet,attributes:{فرم:'زنجیری',طول:'۱۹ سانتی‌متر',وضعیت:'کارکردهٔ سالم'},collection:'روایت دوباره'},
  {id:'anar-12',slug:'gold-hoop-earrings',code:'ANAR-۰۱۲',name:'گوشواره طلای حلقهٔ نرم',category:'گوشواره',image:earrings12.url,gallery:[earrings12.url,detail12.url],weight:'۲٫۹۵۰',goldType:'new',purity:'۱۸ عیار',priceToman:'۲۲۶۰۰۰۰۰',previousPriceToman:'۲۶۶۰۰۰۰۰',discount:15,status:'available',description:descriptions.earrings,attributes:{فرم:'حلقه',قفل:'کلمری',تعداد:'یک جفت'},collection:'خط و فرم'},
];

const categoryDescriptions:Record<string,string> = {انگشتر:'حلقه‌هایی کوچک با حضوری ماندگار',گردنبند:'خطوطی ظریف برای روایت روزمره',دستبند:'حرکت و درخشش، دور مچ شما',گوشواره:'جزئیاتی نرم برای قاب چهره'};
export const mockCategories: CategoryViewModel[] = ['انگشتر','گردنبند','دستبند','گوشواره'].map(title=>{
  const product=mockProducts.find(p=>p.category===title);
  return {id:title,title,image:product?.image??heroImage,description:categoryDescriptions[title]??'مجموعه‌ای از انتخاب‌های نمایشی انار'};
});
export function normalizeSearch(value: string) {
  return value.replace(/[۰-۹]/g, x => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(x))).replace(/[٠-٩]/g,x=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(x))).replace(/ي/g,'ی').replace(/ك/g,'ک').trim().toLowerCase();
}
export function searchProducts(query: string) { const q=normalizeSearch(query); return mockProducts.filter(p=>normalizeSearch(`${p.name} ${p.category} ${p.id} ${p.slug} ${p.code}`).includes(q)); }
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
export function sumToman(values:Array<string|null>) {
  return values.reduce((sum,value)=>sum+(value&&/^\d+$/.test(normalizeSearch(value))?BigInt(normalizeSearch(value)):BigInt(0)),BigInt(0)).toString();
}
export function productWeightNumber(value:string) { return Number(normalizeSearch(value).replace('٫','.')); }
export function toggleComparison(ids: string[], id: string): {ids: string[]; limitReached: boolean} {
  if(ids.includes(id)) return {ids:ids.filter(x=>x!==id),limitReached:false};
  if(ids.length>=4) return {ids,limitReached:true};
  return {ids:[...ids,id],limitReached:false};
}
export const statusLabels: Record<ProductStatus,string> = {available:'موجود',sold:'فروخته شد',reserved:'رزرو شده',unavailable:'قیمت در دسترس نیست',loading:'در حال دریافت', 'image-error':'تصویر در دسترس نیست'};
