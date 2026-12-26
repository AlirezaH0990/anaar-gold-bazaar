import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {type ProductViewModel,formatToman,statusLabels} from '@/features/catalog/mock';
import {Heart} from 'lucide-react';
import {useStore} from './store-context';
export function ProductPreview({product,onClose}:{product:ProductViewModel|null;onClose:()=>void}) {
 const {favorites,toggleFavorite}=useStore();
 return <Dialog open={!!product} onOpenChange={open=>!open&&onClose()}><DialogContent className="product-preview" dir="rtl">{product&&<><img src={product.image} alt={product.name}/><div><span className="eyebrow">پیش‌نمایش محصول · دادهٔ نمایشی</span><DialogTitle>{product.name}</DialogTitle><DialogDescription>این محصول و مبلغ آن صرفاً برای بررسی طراحی هستند.</DialogDescription><dl><div><dt>نوع طلا</dt><dd>{product.goldType==='new'?'طلای نو':'طلای کارکرده'}</dd></div><div><dt>وزن</dt><dd>{product.weight} گرم</dd></div><div><dt>وضعیت</dt><dd>{statusLabels[product.status]}</dd></div></dl><p className="preview-price">{product.priceToman?`${formatToman(product.priceToman)} تومان`:'قیمت در دسترس نیست'}</p><button className="button-primary" onClick={()=>toggleFavorite(product.id)}><Heart size={18}/>{favorites.includes(product.id)?'حذف از علاقه‌مندی‌ها':'افزودن به علاقه‌مندی‌ها'}</button><p className="fine-print">خرید، رزرو و پرداخت واقعی در این نسخه فعال نیست.</p></div></>}</DialogContent></Dialog>
}
