export type Expense={id:string;date:string;supplier:string;category:string;amount:number;status:'pagata'|'in scadenza'};
export type AppApi={load():Promise<Expense[]>;save(items:Expense[]):Promise<boolean>;setApiKey(key:string):Promise<boolean>;hasApiKey():Promise<boolean>;analyze(items:Expense[]):Promise<string>};
declare global { interface Window { condominio?: AppApi } }
