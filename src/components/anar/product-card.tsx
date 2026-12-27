import {Heart,ArrowUpDown,ImageOff,ArrowUpLeft} from 'lucide-react';
import {Link} from '@tanstack/react-router';
import {type ProductViewModel,type CardConcept,formatToman,statusLabels} from '@/features/catalog/mock';
import {useStore} from './store-context';
export function ProductCard({product,concept='editorial',onOpen}:{product:ProductViewModel;concept?:CardConcept;onOpen?:(p:ProductViewModel)=>void}) {
 const {favorites,compare,toggleFavorite,toggleCompare}=useStore();
 if(product.status==='loading')return <article className={`product-card concept-${concept}`} aria-label="در حال دریافت محصول" aria-busy="true"><div className="product-photo skeleton"/><div className="skeleton skeleton-line"/><div className="skeleton skeleton-line short"/><p className="state-label">در حال دریافت محصول…</p></article>;
 const disabled=product.status==='sold'||product.status==='reserved'||!product.priceToman;
 const open=()=>onOpen?.(product);
 return <article className={`product-card concept-${concept}`}>
  <div className={`product-photo ${product.status==='sold'?'is-sold':''}`}>
   {product.status==='image-error'?<div className="image-fallback"><ImageOff size={30}/><span>تصویر در دسترس نیست</span></div>:onOpen?<button className="photo-button" onClick={open} aria-label={`نمایش ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" width="512" height="512"/></button>:<Link className="photo-button" to="/products/$slug" params={{slug:product.slug}} aria-label={`نمایش ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" width="512" height="512"/></Link>}
   <button className="favorite-button" aria-label={`علاقه‌مندی ${product.name}`} aria-pressed={favorites.includes(product.id)} onClick={()=>toggleFavorite(product.id)}><Heart size={19} fill={favorites.includes(product.id)?'currentColor':'none'}/></button>
   {product.discount&&<span className="product-badge discount">{product.discount.toLocaleString('fa-IR')}٪ تخفیف</span>}
   {(product.status==='sold'||product.status==='reserved')&&<span className={`product-badge status-${product.status}`}>{statusLabels[product.status]}</span>}
  </div>
  <div className="product-info"><div className="product-meta"><span>{product.goldType==='new'?'طلای نو':'طلای کارکرده'}</span><span>{product.weight} گرم</span></div>
   {onOpen?<button className="product-title" onClick={open}>{product.name}</button>:<Link className="product-title" to="/products/$slug" params={{slug:product.slug}}>{product.name}</Link>}
   <div className="product-price"><span>{product.priceToman?formatToman(product.priceToman):'قیمت نامشخص'}</span>{product.priceToman&&<small>تومان</small>}</div>
   {product.previousPriceToman&&<del>{formatToman(product.previousPriceToman)} تومان</del>}
   <div className="card-bottom"><span className={`availability ${disabled?'not-available':''}`}><i/>{statusLabels[product.status]}</span><button className="compare-button" aria-label={`مقایسه ${product.name}`} aria-pressed={compare.includes(product.id)} onClick={()=>toggleCompare(product.id)}><ArrowUpDown size={15}/><span>مقایسه</span></button></div>
   {concept==='commerce'&&<button className="commerce-action" disabled={disabled} onClick={open}>{disabled?'فعلاً قابل خرید نیست':'بررسی محصول'}<ArrowUpLeft size={17}/></button>}
  </div>
 </article>
}
