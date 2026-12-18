import { notFound } from "next/navigation";
import AppCard from "@/components/AppCard";
import { getApps } from "@/lib/data";
export default async function Listing({params}:{params:{listing:string}}){
 if(!["games","apps","categories"].includes(params.listing)) notFound();
 const apps=await getApps(); const filtered=params.listing==="games"?apps.filter(a=>a.kind==="game"):params.listing==="apps"?apps.filter(a=>a.kind==="app"):apps;
 const title=params.listing==="games"?"Android Games":params.listing==="apps"?"Android Applications":"Explore Categories";
 return <div className="container-shell py-14"><p className="text-xs font-bold tracking-[.2em] text-blue-400">DISCOVER MORE</p><h1 className="mt-2 text-4xl font-black">{title}</h1><p className="mt-3 text-sm text-slate-400">Explore the Khabar Store collection.</p>{params.listing==="categories"&&<div className="my-8 flex flex-wrap gap-3">{["Action","Adventure","Racing","Strategy","Simulation","Puzzle","Sports","Productivity","Education","Tools"].map(c=><span key={c} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">{c}</span>)}</div>}<div className="mt-8 grid gap-4 md:grid-cols-2">{apps.map(app=><AppCard key={app.id} app={app}/>)}</div>{!apps.length&&<p className="mt-10 text-slate-500">No published items yet.</p>}</div>
}
