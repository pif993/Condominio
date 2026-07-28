import type { Expense } from './types';
export const demoExpenses:Expense[]=[
 {id:'1',date:'2026-07-21',supplier:'Energia Comune S.p.A.',category:'Energia',amount:1248.40,status:'pagata'},
 {id:'2',date:'2026-07-18',supplier:'Verde & Cura',category:'Manutenzione',amount:680,status:'pagata'},
 {id:'3',date:'2026-07-12',supplier:'Acquedotto Civico',category:'Acqua',amount:934.20,status:'pagata'},
 {id:'4',date:'2026-07-08',supplier:'Ascensori Nord',category:'Ascensore',amount:420,status:'in scadenza'},
 {id:'5',date:'2026-06-27',supplier:'Pulito Service',category:'Pulizie',amount:760,status:'pagata'},
];
export const eur=(n:number)=>new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(n);
