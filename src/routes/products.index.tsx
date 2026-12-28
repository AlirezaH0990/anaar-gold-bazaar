import {createFileRoute} from '@tanstack/react-router';
import {useSuspenseQuery} from '@tanstack/react-query';
import {useState} from 'react';
import {z} from 'zod';
import {SlidersHorizontal,X,Search,ChevronLeft} from 'lucide-react';
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from '@/components/ui/select';
import {Sheet,SheetContent,SheetTitle,SheetDescription} from '@/components/ui/sheet';
import {Switch} from '@/components/ui/switch';
import {Input} from '@/components/ui/input';
import {catalogQueryOptions,mockCategories,normalizeSearch,productWeightNumber,formatToman,type ProductViewModel} from '@/features/catalog/mock';
import {ProductCard} from '@/components/anar/product-card';
import {PageIntro,MockBadge} from '@/components/anar/page-intro';
import {EmptyState} from '@/components/anar/empty-state';
import {demoHead} from '@/lib/demo-head';

const searchSchema=z.object({q:z.string().default('').catch(''),category:z.string().default('همه').catch('همه'),type:z.string().default('all').catch('all'),sort:z.string().default('featured').catch('featured'),maxWeight:z.number().default(0).catch(0),maxPrice:z.number().default(0).catch(0),discounted:z.boolean().default(false).catch(false)});
type ProductSearch={q:string;category:string;type:string;sort:string;maxWeight:number;maxPrice:number;discounted:boolean};
const defaults:ProductSearch={q:'',category:'همه',type:'all',sort:'featured',maxWeight:0,maxPrice:0,discounted:false};
export const Route=createFileRoute('/products/')({validateSearch:searchSchema,loader:({context})=>context.queryClient.ensureQueryData(catalogQueryOptions),head:()=>demoHead('زیورآلات | انار','فهرست نمایشی زیورآلات انار با جستجو، دسته‌بندی، نوع طلا، وزن و مرتب‌سازی.'),component:ProductsPage});
function FilterFields({values,update}:{values:ProductSearch;update:(patch:Partial<ProductSearch>)=>void}){
 return <div className="filter-fields"><label className="filter-search"><span>جستجو</span><div><Search size={17}/><Input aria-label="جستجو در فهرست" value={values.q} onChange={e=>update({q:e.target.value})} placeholder="نام یا کد نمایشی"/></div></label>
 <label><span>دسته‌بندی</span><Select value={values.category} onValueChange={category=>update({category})}><SelectTrigger aria-label="دسته‌بندی محصولات"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="همه">همهٔ دسته‌ها</SelectItem>{mockCategories.map(c=><SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>)}</SelectContent></Select></label>
 <label><span>نوع طلا</span><Select value={values.type} onValueChange={type=>update({type})}><SelectTrigger aria-label="نوع طلا"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">نو و کارکرده</SelectItem><SelectItem value="new">طلای نو</SelectItem><SelectItem value="used">طلای کارکرده</SelectItem></SelectContent></Select></label>
 <label><span>حداکثر وزن</span><Select value={String(values.maxWeight)} onValueChange={v=>update({maxWeight:Number(v)})}><SelectTrigger aria-label="حداکثر وزن"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="0">همهٔ وزن‌ها</SelectItem><SelectItem value="3">تا ۳ گرم</SelectItem><SelectItem value="5">تا ۵ گرم</SelectItem><SelectItem value="8">تا ۸ گرم</SelectItem></SelectContent></Select></label>
 <label><span>سقف قیمت نمایشی</span><Select value={String(values.maxPrice)} onValueChange={v=>update({maxPrice:Number(v)})}><SelectTrigger aria-label="سقف قیمت نمایشی"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="0">همهٔ مبالغ</SelectItem><SelectItem value="20000000">تا {formatToman('۲۰۰۰۰۰۰۰')} تومان</SelectItem><SelectItem value="30000000">تا {formatToman('۳۰۰۰۰۰۰۰')} تومان</SelectItem><SelectItem value="50000000">تا {formatToman('۵۰۰۰۰۰۰۰')} تومان</SelectItem></SelectContent></Select></label>
 <div className="filter-switch"><span>فقط تخفیف‌دارها</span><Switch aria-label="فقط تخفیف‌دارها" checked={values.discounted} onCheckedChange={discounted=>update({discounted})}/></div>
 </div>
}
function ProductsPage(){
 const {data:products}=useSuspenseQuery(catalogQueryOptions);const values=Route.useSearch();const navigate=Route.useNavigate();const [filtersOpen,setFiltersOpen]=useState(false);
 const update=(patch:Partial<ProductSearch>)=>navigate({to:'.',search:prev=>({...prev,...patch})});
 const query=normalizeSearch(values.q);
 const filtered=products.filter(p=>{
  if(query&&!normalizeSearch(`${p.name} ${p.code} ${p.category}`).includes(query))return false;
  if(values.category!=='همه'&&p.category!==values.category)return false;
  if(values.type!=='all'&&p.goldType!==values.type)return false;
  if(values.maxWeight>0&&productWeightNumber(p.weight)>values.maxWeight)return false;
  if(values.maxPrice>0&&p.priceToman&&BigInt(normalizeSearch(p.priceToman))>BigInt(values.maxPrice))return false;
  if(values.discounted&&!p.discount)return false;
  return true;
 }).sort((a,b)=>sortProducts(a,b,values.sort));
 const active=[values.q?`جستجو: ${values.q}`:'',values.category!=='همه'?values.category:'',values.type==='new'?'طلای نو':values.type==='used'?'طلای کارکرده':'',values.maxWeight?`تا ${values.maxWeight.toLocaleString('fa-IR')} گرم`:'',values.maxPrice?`تا ${formatToman(String(values.maxPrice))} تومان`:'',values.discounted?'تخفیف‌دار':''].filter(Boolean);
 return <main id="main-content" className="catalog-page section"><PageIntro eyebrow="مجموعهٔ نمایشی انار" title="زیوری برای هر روایت." description="دوازده قطعهٔ خیالی برای بررسی تجربهٔ کشف و انتخاب؛ قیمت، موجودی و مشخصات هیچ‌کدام واقعی نیستند."><MockBadge/></PageIntro>
 <div className="catalog-toolbar"><span>{filtered.length.toLocaleString('fa-IR')} محصول نمایشی</span><button className="button-outline mobile-filter-button" onClick={()=>setFiltersOpen(true)}><SlidersHorizontal size={18}/>فیلترها{active.length>0&&` (${active.length.toLocaleString('fa-IR')})`}</button><Select value={values.sort} onValueChange={sort=>update({sort})}><SelectTrigger aria-label="مرتب‌سازی محصولات"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="featured">مرتب‌سازی: منتخب</SelectItem><SelectItem value="newest">تازه‌ترین</SelectItem><SelectItem value="price-asc">کمترین قیمت</SelectItem><SelectItem value="price-desc">بیشترین قیمت</SelectItem><SelectItem value="weight">سبک‌ترین</SelectItem></SelectContent></Select></div>
 {active.length>0&&<div className="active-filters">{active.map(x=><span key={x}>{x}</span>)}<button onClick={()=>navigate({to:'.',search:defaults})}><X size={14}/>پاک کردن همه</button></div>}
 <div className="catalog-layout"><aside className="catalog-filters desktop-only"><div className="filter-title"><h2>انتخاب دقیق‌تر</h2><SlidersHorizontal size={19}/></div><FilterFields values={values} update={update}/></aside><section aria-label="فهرست محصولات">{filtered.length>0?<div className="product-grid catalog-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<EmptyState title="محصولی با این انتخاب پیدا نشد" description="فیلترها را کمتر کنید یا همهٔ مجموعهٔ نمایشی را ببینید."><button className="button-outline" onClick={()=>navigate({to:'.',search:defaults})}>نمایش همهٔ محصولات<ChevronLeft size={17}/></button></EmptyState>}</section></div>
 <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}><SheetContent side="bottom" className="filters-sheet" dir="rtl"><SheetTitle>فیلترهای محصولات</SheetTitle><SheetDescription>انتخاب‌ها در نشانی صفحه باقی می‌مانند.</SheetDescription><FilterFields values={values} update={update}/><button className="button-primary" onClick={()=>setFiltersOpen(false)}>نمایش {filtered.length.toLocaleString('fa-IR')} محصول</button></SheetContent></Sheet>
 </main>
}
function sortProducts(a:ProductViewModel,b:ProductViewModel,sort:string){
 if(sort==='weight')return productWeightNumber(a.weight)-productWeightNumber(b.weight);
 if(sort==='price-asc'||sort==='price-desc'){
  const av=a.priceToman?BigInt(normalizeSearch(a.priceToman)):BigInt(Number.MAX_SAFE_INTEGER);const bv=b.priceToman?BigInt(normalizeSearch(b.priceToman)):BigInt(Number.MAX_SAFE_INTEGER);
  const result=av===bv?0:av>bv?1:-1;return sort==='price-asc'?result:-result;
 }
 if(sort==='newest')return b.id.localeCompare(a.id);
 return a.id.localeCompare(b.id);
}
