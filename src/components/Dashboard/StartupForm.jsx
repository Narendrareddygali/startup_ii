import React, {useState} from 'react'


export default function StartupForm({onSubmit}){
const [form, setForm] = useState({name:'', description:'', sector:'', fundingRequired:''})
return (
<form onSubmit={(e)=>{e.preventDefault(); onSubmit(form); setForm({name:'',description:'',sector:'',fundingRequired:''})}} className="bg-white p-4 rounded-lg shadow">
<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
<input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Startup name" className="p-2 border rounded" />
<input value={form.sector} onChange={e=>setForm({...form, sector:e.target.value})} placeholder="Sector" className="p-2 border rounded" />
<input value={form.fundingRequired} onChange={e=>setForm({...form, fundingRequired:e.target.value})} placeholder="Funding required (USD)" className="p-2 border rounded" />
<textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Short description" className="p-2 border rounded md:col-span-2" />
</div>
<div className="mt-3">
<button className="bg-accent text-white px-4 py-2 rounded">Add Startup</button>
</div>
</form>
)
}