import {PackageOpen} from 'lucide-react';
import type {ReactNode} from 'react';
export function EmptyState({title,description,children}:{title:string;description:string;children?:ReactNode}){
 return <div className="empty-state"><PackageOpen size={42}/><h3>{title}</h3><p>{description}</p>{children}</div>
}
