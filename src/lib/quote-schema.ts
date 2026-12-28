import { z } from 'zod';
export function todayLocal() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
const name = z.string().trim().min(2,'Enter at least 2 characters.').max(100,'Use 100 characters or fewer.');
const email = z.string().trim().email('Enter a valid email address.').max(255);
const phone = z.string().trim().regex(/^\+?[\d\s()-]{8,25}$/, 'Enter a valid contact number.').refine(v=>v.replace(/\D/g,'').length>=8,'Enter a valid contact number.');
export const quoteSchema = z.object({ firstName:name,lastName:name,email,phone,service:z.enum(['removals','tours'],{error:'Choose a service.'}),pickup:z.string().trim().min(3,'Enter a pickup location.').max(250),destination:z.string().trim().min(3,'Enter a destination.').max(250),date:z.string().regex(/^\d{4}-\d{2}-\d{2}$/,'Choose a preferred date.').refine(v=>{const d=new Date(`${v}T12:00:00`);return !Number.isNaN(d.getTime()) && `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`===v && v>=todayLocal();},'Choose today or a future date.'),requirements:z.string().trim().max(2000,'Use 2,000 characters or fewer.'),consent:z.boolean().refine(v=>v,'Please acknowledge the demo notice.')});
export const contactSchema = z.object({name,email,message:z.string().trim().min(10,'Enter at least 10 characters.').max(2000,'Use 2,000 characters or fewer.'),consent:z.boolean().refine(v=>v,'Please acknowledge the demo notice.')});
export type QuoteValues = z.infer<typeof quoteSchema>;
export type ContactValues = z.infer<typeof contactSchema>;
export async function mockSubmit(input: unknown, schema: z.ZodType, simulateError = false) { schema.parse(input); await new Promise(resolve=>setTimeout(resolve,850)); if(simulateError) throw new Error('The demo submission could not be completed. Your details are still here. Please try again.'); return {ok:true}; }
