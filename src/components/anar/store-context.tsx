import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
import {toggleComparison,mockProducts} from '@/features/catalog/mock';
interface StoreContextValue {
 favorites:string[];compare:string[];cart:string[];toggleFavorite:(id:string)=>void;
 toggleCompare:(id:string)=>void;addToCart:(id:string)=>void;removeFromCart:(id:string)=>void;
 clearCart:()=>void;notice:string;offline:boolean;hydrated:boolean;mockSignedIn:boolean;
 setMockSignedIn:(value:boolean)=>void;setNotice:(value:string)=>void;
}
const StoreContext=createContext<StoreContextValue | null>(null);
export function StoreProvider({children}:{children:ReactNode}) {
 const [favorites,setFavorites]=useState<string[]>([]);const [compare,setCompare]=useState<string[]>([]);const [cart,setCart]=useState<string[]>([]);
 const [notice,setNotice]=useState('');const [offline,setOffline]=useState(false);const [hydrated,setHydrated]=useState(false);const [mockSignedIn,setMockSignedIn]=useState(true);
 useEffect(()=>{setHydrated(true);const update=()=>setOffline(!navigator.onLine);update();window.addEventListener('online',update);window.addEventListener('offline',update);return ()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
 useEffect(()=>{if(!notice)return;const timer=window.setTimeout(()=>setNotice(''),3200);return ()=>window.clearTimeout(timer)},[notice]);
 function toggleFavorite(id:string){setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);setNotice(favorites.includes(id)?'از علاقه‌مندی‌های نمایشی حذف شد':'به علاقه‌مندی‌های نمایشی اضافه شد')}
 function toggleCompare(id:string){const next=toggleComparison(compare,id);setCompare(next.ids);setNotice(next.limitReached?'حداکثر چهار محصول را می‌توانید مقایسه کنید':compare.includes(id)?'از مقایسه حذف شد':'به مقایسهٔ نمایشی اضافه شد')}
 function addToCart(id:string){
  const product=mockProducts.find(p=>p.id===id);
  if(!product)return;
  if(offline){setNotice('در حالت آفلاین، افزودن به سبد نمایشی غیرفعال است');return}
  if(product.status!=='available'||!product.priceToman){setNotice('این محصول در وضعیت نمایشی فعلی قابل افزودن نیست');return}
  if(cart.includes(id)){setNotice('این قطعهٔ یکتا از قبل در سبد نمایشی است');return}
  setCart(old=>[...old,id]);setNotice('به سبد نمایشی اضافه شد؛ رزرو واقعی انجام نشد');
 }
 function removeFromCart(id:string){setCart(old=>old.filter(x=>x!==id));setNotice('از سبد نمایشی حذف شد')}
 function clearCart(){setCart([])}
 return <StoreContext.Provider value={{favorites,compare,cart,toggleFavorite,toggleCompare,addToCart,removeFromCart,clearCart,notice,offline,hydrated,mockSignedIn,setMockSignedIn,setNotice}}>{children}</StoreContext.Provider>
}
export function useStore(){const ctx=useContext(StoreContext);if(!ctx)throw new Error('StoreProvider is required');return ctx}
