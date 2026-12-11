import {describe,expect,it} from "vitest";
import {categories,installments,matches,normalize,products} from "../data/catalog";
describe("sample catalog",()=>{
  it("has 48 unique models across 14 categories",()=>{
    expect(categories).toHaveLength(14);expect(products).toHaveLength(48);
    expect(new Set(products.map(p=>p.id)).size).toBe(48);
  });
  it("normalizes Arabic/Persian script and matches across fields",()=>{
    expect(normalize("  مبل‌كلاسيكِ  ")).toBe("مبل کلاسیک");
    expect(products.filter(p=>matches(p,"مبلمان كلاسيك"))).toHaveLength(4);
  });
});
describe("installments",()=>{
  it("includes fees in the zero-rate repayment",()=>expect(installments(1200,200,10,0,100)).toEqual({principal:1000,payment:110,total:1300,interest:0}));
  it("uses a monthly amortizing rate",()=>expect(installments(10000,0,12,12,0)?.payment).toBeCloseTo(888.49,2));
  it("rejects invalid numbers and schedule lengths",()=>{
    for(const args of [[99,100,12,0,0],[100,0,0,0,0],[100,0,2.4,0,0],[100,0,61,0,0],[100,0,12,-1,0],[100,0,12,0,-1],[Infinity,0,12,0,0]] as const)expect(installments(args[0],args[1],args[2],args[3],args[4])).toBeNull();
  });
});
