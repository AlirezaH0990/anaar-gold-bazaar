import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
import {toggleComparison} from '@/features/catalog/mock';
interface StoreContextValue {favorites:string[];compare:string[];toggleFavorite:(id:string)=>void;toggleCompare:(id:string)=>void;notice:string;offline:boolean;hydrated:boolean}
const StoreContext=createContext<StoreContextValue | null>(null);
export function StoreProvider({children}:{children:ReactNode}) {
  const [favorites,setFavorites]=useState<string[]>([]); const [compare,setCompare]=useState<string[]>([]);
  const [notice,setNotice]=useState(''); const [offline,setOffline]=useState(false); const [hydrated,setHydrated]=useState(false);
  useEffect(()=>{setHydrated(true);const update=()=>setOffline(!navigator.onLine);update();window.addEventListener('online',update);window.addEventListener('offline',update);return ()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update)}},[]);
  useEffect(()=>{if(!notice)return;const timer=window.setTimeout(()=>setNotice(''),3200);return ()=>window.clearTimeout(timer)},[notice]);
  function toggleFavorite(id:string){setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);setNotice(favorites.includes(id)?'از علاقه‌مندی‌های نمایشی حذف شد':'به علاقه‌مندی‌های نمایشی اضافه شد')}
  function toggleCompare(id:string){const next=toggleComparison(compare,id);setCompare(next.ids);setNotice(next.limitReached?'حداکثر چهار محصول را می‌توانید مقایسه کنید':compare.includes(id)?'از مقایسه حذف شد':'به مقایسهٔ نمایشی اضافه شد')}
  return <StoreContext.Provider value={{favorites,compare,toggleFavorite,toggleCompare,notice,offline,hydrated}}>{children}</StoreContext.Provider>
}
export function useStore(){const ctx=useContext(StoreContext);if(!ctx)throw new Error('StoreProvider is required');return ctx}
