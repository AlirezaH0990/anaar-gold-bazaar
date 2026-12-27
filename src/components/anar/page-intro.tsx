import type {ReactNode} from 'react';
export function PageIntro({eyebrow,title,description,children}:{eyebrow:string;title:string;description:string;children?:ReactNode}){
 return <div className="page-intro"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p>{children&&<div className="page-intro-actions">{children}</div>}</div>
}
export function MockBadge(){return <span className="mock-pill">دادهٔ نمایشی · MOCK DATA</span>}
