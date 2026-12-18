import AdminPanel from "@/components/AdminPanel";
export const metadata={title:"Admin Dashboard"};
export default function AdminPage(){return <div className="container-shell py-12"><div className="mb-8"><p className="text-xs font-bold tracking-[.2em] text-blue-400">PRIVATE CONTROL CENTER</p><h1 className="mt-2 text-4xl font-black">Admin Dashboard</h1><p className="mt-2 text-sm text-slate-400">Manage your games and applications.</p></div><AdminPanel/></div>}
