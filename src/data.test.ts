import { describe,expect,it } from 'vitest'; import { demoExpenses,eur } from './data';
describe('expense data',()=>{it('contains only valid positive amounts',()=>expect(demoExpenses.every(x=>x.amount>=0)).toBe(true));it('formats euros for Italian users',()=>expect(eur(1248.4)).toMatch(/1(?:[.\s])?248,40\s?€/));});
