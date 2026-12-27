import {mockProducts,type ProductViewModel} from '@/features/catalog/mock';

export type MockPaymentStatus='SUCCEEDED'|'FAILED'|'UNKNOWN'|'AWAITING';
export type MockOrderStatus='PAID_PENDING_SALE_APPROVAL'|'COMPLETED'|'PAYMENT_UNKNOWN'|'AWAITING_PAYMENT';
export interface MockOrderItem {productId:string;name:string;image:string;weight:string;priceToman:string}
export interface MockOrder {
  id:string;number:string;status:MockOrderStatus;paymentStatus:MockPaymentStatus;date:string;
  items:MockOrderItem[];deliveryMethod:string;deliveryFeeToman:string;totalToman:string;
  address:string;timeline:Array<{title:string;time:string;done:boolean}>;
}
function snapshot(product:ProductViewModel):MockOrderItem {return {productId:product.id,name:product.name,image:product.image,weight:product.weight,priceToman:product.priceToman??'۰'}}
const first=mockProducts[1];const second=mockProducts[3];const third=mockProducts[4];
if(!first||!second||!third)throw new Error('Mock products are incomplete');
export const mockOrders:MockOrder[]=[
 {id:'demo-order-01',number:'ANAR-۱۴۰۵-۰۰۱',status:'PAID_PENDING_SALE_APPROVAL',paymentStatus:'SUCCEEDED',date:'۱۴۰۵/۱۰/۰۷ · ۱۴:۳۰',items:[snapshot(first)],deliveryMethod:'پیک فروشگاه · مشهد',deliveryFeeToman:'۲۰۰۰۰۰',totalToman:'۱۷۱۰۰۰۰۰',address:'نشانی کامل نمایشی، مشهد',timeline:[{title:'ثبت سفارش نمایشی',time:'۱۴:۲۵',done:true},{title:'تأیید پرداخت نمایشی',time:'۱۴:۳۰',done:true},{title:'تأیید فروش توسط فروشگاه',time:'در انتظار بررسی',done:false},{title:'آماده‌سازی و تحویل',time:'—',done:false}]},
 {id:'demo-order-02',number:'ANAR-۱۴۰۵-۰۰۲',status:'PAYMENT_UNKNOWN',paymentStatus:'UNKNOWN',date:'۱۴۰۵/۱۰/۰۶ · ۱۱:۱۰',items:[snapshot(third)],deliveryMethod:'تحویل حضوری',deliveryFeeToman:'۰',totalToman:third.priceToman??'۰',address:'فروشگاه نمایشی انار · مشهد',timeline:[{title:'ثبت سفارش نمایشی',time:'۱۱:۰۵',done:true},{title:'بررسی نتیجهٔ پرداخت',time:'در حال بررسی',done:false},{title:'تأیید فروش',time:'—',done:false}]},
 {id:'demo-order-03',number:'ANAR-۱۴۰۴-۱۲۸',status:'COMPLETED',paymentStatus:'SUCCEEDED',date:'۱۴۰۴/۱۲/۱۵ · ۱۷:۴۵',items:[snapshot(second)],deliveryMethod:'تحویل حضوری',deliveryFeeToman:'۰',totalToman:second.priceToman??'۰',address:'فروشگاه نمایشی انار · مشهد',timeline:[{title:'ثبت سفارش',time:'۱۷:۱۰',done:true},{title:'تأیید فروش',time:'۱۷:۲۵',done:true},{title:'تحویل شد',time:'۱۷:۴۵',done:true}]},
];
export const orderStatusLabels:Record<MockOrderStatus,string>={PAID_PENDING_SALE_APPROVAL:'پرداخت شده · در انتظار تأیید فروش',COMPLETED:'تکمیل شده',PAYMENT_UNKNOWN:'نتیجهٔ پرداخت در حال بررسی',AWAITING_PAYMENT:'در انتظار پرداخت'};
export const paymentStatusLabels:Record<MockPaymentStatus,string>={SUCCEEDED:'تأیید شده',FAILED:'ناموفق',UNKNOWN:'نامشخص',AWAITING:'در انتظار'};
export const mockNotifications=[
 {id:'n1',type:'ORDER',title:'سفارش نمایشی شما در انتظار تأیید فروشگاه است',time:'امروز · ۱۴:۳۵',read:false},
 {id:'n2',type:'PAYMENT',title:'نتیجهٔ پرداخت یک سفارش نمایشی در حال بررسی است',time:'دیروز · ۱۱:۱۲',read:false},
 {id:'n3',type:'PRODUCT',title:'مجموعهٔ تازهٔ انار برای بازبینی آماده شد',time:'۳ روز پیش',read:true},
];
export const mockBusinessHours=[
 {day:'شنبه',intervals:'۱۰:۰۰–۱۳:۳۰ · ۱۶:۳۰–۲۱:۰۰'},
 {day:'یکشنبه تا چهارشنبه',intervals:'۱۰:۰۰–۱۴:۰۰ · ۱۷:۰۰–۲۱:۰۰'},
 {day:'پنجشنبه',intervals:'۱۰:۰۰–۱۴:۰۰'},
 {day:'جمعه',intervals:'تعطیل'},
];
export const mockAdminMetrics=[
 {label:'فروش ناخالص',value:'۱۲۸٬۴۰۰٬۰۰۰',unit:'تومان',change:'+۱۲٪'},
 {label:'مبلغ پرداخت‌شده',value:'۱۱۲٬۸۰۰٬۰۰۰',unit:'تومان',change:'+۸٪'},
 {label:'وزن فروخته‌شده',value:'۱۸٫۶۵۰',unit:'گرم',change:'+۴٪'},
 {label:'سفارش فعال',value:'۷',unit:'سفارش',change:'۲ نیازمند بررسی'},
];
export const mockAdminCustomers=[
 {code:'C-۰۰۱',name:'مشتری نمایشی یک',mobile:'۰۹••••••۱۰۱',orders:'۳',status:'فعال'},
 {code:'C-۰۰۲',name:'مشتری نمایشی دو',mobile:'۰۹••••••۲۰۲',orders:'۱',status:'فعال'},
 {code:'C-۰۰۳',name:'مشتری نمایشی سه',mobile:'۰۹••••••۳۰۳',orders:'۰',status:'مسدود نمایشی'},
];
