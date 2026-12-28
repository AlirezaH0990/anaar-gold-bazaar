import {describe,it,expect} from 'vitest';
import {formatToman,normalizeSearch,searchProducts,toggleComparison} from '@/features/catalog/mock';
describe('mock catalog presentation rules',()=>{
 it('limits comparison to four unique physical products',()=>{expect(toggleComparison(['a','b','c','d'],'e')).toEqual({ids:['a','b','c','d'],limitReached:true})});
 it('does not duplicate compared products and supports removal',()=>{expect(toggleComparison(['a','b'],'a')).toEqual({ids:['b'],limitReached:false})});
 it('normalizes Persian and English digits for search',()=>{expect(normalizeSearch('ANAR-۰۱')).toBe(normalizeSearch('anar-01'));expect(searchProducts('anar-۰۰۱').map(p=>p.id)).toEqual(['anar-01'])});
 it('formats large display amounts without floating point arithmetic',()=>{expect(formatToman('90071992547409930')).toBe('۹۰٬۰۷۱٬۹۹۲٬۵۴۷٬۴۰۹٬۹۳۰')});
});
