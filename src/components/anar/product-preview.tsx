import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {type ProductViewModel,formatToman,statusLabels} from '@/features/catalog/mock';
import {Heart,ShoppingBag,ArrowUpLeft} from 'lucide-react';
import {Link} from '@tanstack/react-router';
import {useStore} from './store-context';
export function ProductPreview({product,onClose}:{product:ProductViewModel|null;onClose:()=>void}) {
 const {favorites,toggleFavorite,addToCart,cart}=useStore();
 const disabled=!product||product.status!=='available'||!product.priceToman;
 return <Dialog open={!!product} onOpenChange={open=>!open&&onClose()}><DialogContent className="product-preview" dir="rtl">{product&&<><img src={product.image} alt={product.name} width="512" height="512"/><div><span className="eyebrow">پیش‌نمایش محصول · دادهٔ نمایشی</span><DialogTitle>{product.name}</DialogTitle><DialogDescription>این محصول و مبلغ آن صرفاً برای بررسی طراحی هستند.</DialogDescription><dl><div><dt>نوع طلا</dt><dd>{product.goldType==='new'?'طلای نو':'طلای کارکرده'}</dd></div><div><dt>وزن</dt><dd>{product.weight} گرم</dd></div><div><dt>وضعیت</dt><dd>{statusLabels[product.status]}</dd></div></dl><p className="preview-price">{product.priceToman?`${formatToman(product.priceToman)} تومان`:'قیمت در دسترس نیست'}</p><div className="preview-actions"><button className="button-outline" onClick={()=>toggleFavorite(product.id)}><Heart size={18}/>{favorites.includes(product.id)?'حذف علاقه‌مندی':'علاقه‌مندی'}</button><button className="button-primary" disabled={disabled} onClick={()=>addToCart(product.id)}><ShoppingBag size={18}/>{cart.includes(product.id)?'در سبد نمایشی':'افزودن به سبد نمایشی'}</button></div><Link className="text-link" to="/products/$slug" params={{slug:product.slug}} onClick={onClose}>مشاهدهٔ جزئیات کامل<ArrowUpLeft size={18}/></Link><p className="fine-print">خرید، رزرو و پرداخت واقعی در این نسخه فعال نیست.</p></div></>}</DialogContent></Dialog>
}
