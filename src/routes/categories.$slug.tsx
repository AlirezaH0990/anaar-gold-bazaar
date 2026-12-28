import {createFileRoute,Link,notFound} from '@tanstack/react-router';
import {ArrowRight,ArrowUpLeft} from 'lucide-react';
import {mockCategories,mockProducts} from '@/features/catalog/mock';
import {ProductCard} from '@/components/anar/product-card';
import {PageIntro,MockBadge} from '@/components/anar/page-intro';
import {demoHead} from '@/lib/demo-head';
export const Route=createFileRoute('/categories/$slug')({loader:({params})=>{const category=mockCategories.find(c=>c.id===params.slug);if(!category)throw notFound();return category},head:({loaderData})=>demoHead(loaderData?`${loaderData.title} | انار`:'دسته‌بندی | انار','مجموعهٔ نمایشی یک دسته از زیورآلات انار.'),component:CategoryPage});
function CategoryPage(){const category=Route.useLoaderData();const products=mockProducts.filter(p=>p.category===category.id);return <main id="main-content" className="section category-page"><Link className="text-link" to="/products"><ArrowRight size={17}/>همهٔ زیورآلات</Link><div className="category-hero"><img src={category.image} alt={category.title} width="512" height="512" fetchPriority="high"/><PageIntro eyebrow="دستهٔ نمایشی" title={category.title} description={category.description}><MockBadge/></PageIntro></div><div className="section-heading"><h2>{products.length.toLocaleString('fa-IR')} انتخاب در {category.title}</h2><Link className="text-link" to="/products">فیلترهای بیشتر<ArrowUpLeft size={17}/></Link></div><div className="product-grid">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div></main>}
