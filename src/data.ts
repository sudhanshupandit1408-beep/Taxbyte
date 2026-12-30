export const inr=(n:number)=>'₹'+Math.round(n).toLocaleString('en-IN');
export const people={salaried:{name:'Priya Sharma',label:'Salaried employee'},student:{name:'Aarav',label:'Student & intern'},business:{name:'Agrawal Supermart',label:'Shopkeeper & SMB'},freelancer:{name:'Meera',label:'Freelancer & consultant'}};
export type P=keyof typeof people;
export type Row={id:number;p:P;kind:'in'|'out';label:string;cat:string;amt:number};
const r=(id:number,p:P,kind:'in'|'out',label:string,cat:string,amt:number):Row=>({id,p,kind,label,cat,amt});
export const rows:Row[]=[
r(1,'salaried','in','Salary, FinStack Tech','Salary',1850000),r(2,'salaried','in','Savings & FD interest','Interest',34200),r(3,'salaried','in','Equity fund LTCG (unverified)','Capital gains',142000),
r(4,'salaried','out','Apartment rent','Housing',38000),r(5,'salaried','out','Groceries','Household',11400),r(6,'salaried','out','Health checkup','Health',8500),
r(7,'student','in','Internship, Razorpay','Stipend',150000),r(8,'student','in','Scholarship & interest','Other',64850),r(9,'student','in','Freelance project','Freelance',42000),
r(10,'business','in','POS, UPI & B2B sales','Sales',1540000),r(11,'business','out','Inventory, rent & staff','Operations',525400),
r(12,'freelancer','in','Client receipts','Professional',813500),r(13,'freelancer','out','Software, gear & travel','Operations',236750)];
export type Doc={id:number;name:string;cat:string;party:string;amt:number;ok:boolean};
export const docs:Doc[]=[{id:1,name:'Form16_FinStack.pdf',cat:'Form 16',party:'FinStack Technologies',amt:1850000,ok:true},{id:2,name:'SBI_Interest_Cert.pdf',cat:'Loan statement',party:'State Bank of India',amt:215000,ok:true},{id:3,name:'ICICI_AIS_Summary.pdf',cat:'Bank statement',party:'ICICI Bank',amt:34200,ok:false}];
export const loans=[{n:'Whitefield home loan',l:'SBI, 8.5%',pr:4800000,os:3640000,emi:41650,note:'Deduction eligibility depends on regime and conditions.'},{n:'Hyundai Creta car loan',l:'HDFC, 8.9%',pr:950000,os:520000,emi:19650,note:'Personal car loans do not qualify for deductions.'}];
