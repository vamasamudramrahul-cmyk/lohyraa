import { PERSONAS } from "./seed";
import workbook from "./provider-workbook-data.json";

export type DemoProvider = {
 id:string; name:string; initials:string; category:string; service:string; area:string;
 price:number; priceLabel:string; experience:number; skills:string[]; available:boolean;
 intro:string; languages:string[]; services:{name:string;description:string;price:string;mode:string;available:boolean}[];
 portfolio:string[];
};
const locationById = new Map(workbook.locations.map(row => [row.provider_id, row]));
const providerPersonaById = new Map(PERSONAS.filter(item => item.role === "provider").map(item => [item.id, item]));
export const DEMO_PROVIDERS: DemoProvider[] = workbook.providers.map(row => {
 const id = `provider_demo_${String(Number(row.provider_id.slice(-3))).padStart(2, "0")}`;
 const location = locationById.get(row.provider_id);
 const services = workbook.services.filter(item => item.provider_id === row.provider_id);
 const first = services[0];
 const skills = workbook.skills.filter(item => item.provider_id === row.provider_id).map(item => item.skill_name);
 return {
  id, name: row.display_name, initials: row.display_name.split(/\s+/).map(value => value[0]).join("").slice(0,2).toUpperCase(),
  category: first?.category ?? row.primary_category, service: first?.service_name ?? row.headline,
  area: location?.locality ?? "Hyderabad", price: first?.price_amount ?? 0,
  priceLabel: first ? `₹${Number(first.price_amount).toLocaleString("en-IN")} ${first.pricing_unit}` : "Not listed",
  experience: row.years_experience ?? 0, skills, available: services.some(item => item.active === "Yes"),
  intro: row.about, languages: row.languages ? row.languages.split(",").map(value => value.trim()) : [],
  services: services.map(item => ({ name: item.service_name, description: item.description, price: `₹${Number(item.price_amount).toLocaleString("en-IN")} ${item.pricing_unit}${item.price_negotiability === "Negotiable" ? " · Negotiable" : item.price_negotiability === "Starting from" ? " · Starting from" : item.price_negotiability === "Depends on service" ? " · Depends on service" : ""}`, mode: item.service_mode, available: item.active === "Yes" })),
  portfolio: workbook.portfolio.filter(item => item.provider_id === row.provider_id).map(item => item.title),
 };
});
export function getDemoProvider(id:string){return DEMO_PROVIDERS.find(p=>p.id===id || p.id===`provider_demo_${id.replace(/^p/,"").padStart(2,"0")}`);}
