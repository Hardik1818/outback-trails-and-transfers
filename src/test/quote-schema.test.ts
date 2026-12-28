import { describe, expect, it } from 'vitest';
import { quoteSchema, contactSchema, mockSubmit, todayLocal } from '@/lib/quote-schema';
const valid={firstName:'Alex',lastName:'Smith',email:'alex@example.com',phone:'0400 000 000',service:'removals',pickup:'Sample suburb',destination:'Another suburb',date:todayLocal(),requirements:'',consent:true};
describe('Mock enquiry rules',()=>{
 it('accepts all customer, contact and journey details',()=>{expect(quoteSchema.safeParse(valid).success).toBe(true);});
 it('requires customer and contact information',()=>{for(const key of ['firstName','lastName','email','phone'])expect(quoteSchema.safeParse({...valid,[key]:''}).success).toBe(false);});
 it('requires a supported service',()=>{expect(quoteSchema.safeParse({...valid,service:'other'}).success).toBe(false);});
 it('requires both locations',()=>{expect(quoteSchema.safeParse({...valid,pickup:''}).success).toBe(false);expect(quoteSchema.safeParse({...valid,destination:''}).success).toBe(false);});
 it('requires today or a future real date',()=>{expect(quoteSchema.safeParse({...valid,date:'2020-01-01'}).success).toBe(false);expect(quoteSchema.safeParse({...valid,date:'2099-02-31'}).success).toBe(false);});
 it('limits optional additional requirements',()=>{expect(quoteSchema.safeParse({...valid,requirements:'x'.repeat(2001)}).success).toBe(false);});
 it('requires acknowledgement of mock-only submission',()=>{expect(quoteSchema.safeParse({...valid,consent:false}).success).toBe(false);});
 it('validates contact messages',()=>{expect(contactSchema.safeParse({name:'Alex',email:'alex@example.com',message:'Sample enquiry message',consent:true}).success).toBe(true);expect(contactSchema.safeParse({name:'A',email:'bad',message:'short',consent:false}).success).toBe(false);});
 it('returns mock success without an external request',async()=>{await expect(mockSubmit(valid,quoteSchema)).resolves.toEqual({ok:true});});
 it('supports a recoverable demo failure',async()=>{await expect(mockSubmit(valid,quoteSchema,true)).rejects.toThrow('Your details are still here');});
});
