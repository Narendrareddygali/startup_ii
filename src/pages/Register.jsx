import React, {useState} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


export default function Register(){
const [form, setForm] = useState({name:'', email:'', password:'', role:'startup'})
const submit = (e) => { e.preventDefault(); alert('Replace with register API') }
return (
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="container mx-auto px-4 py-12 flex-1">
<div className="max-w-md mx-auto bg-white p-6 rounded shadow">
<h2 className="text-xl font-semibold">Register</h2>
<form className="mt-4" onSubmit={submit}>
<input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Full name" className="w-full p-2 border rounded mb-3" />
<input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="w-full p-2 border rounded mb-3" />
<input value={form.password} onChange={e=>setForm({...form, password:e.target.value})} type="password" placeholder="Password" className="w-full p-2 border rounded mb-3" />
<select value={form.role} onChange={e=>setForm({...form, role:e.target.value})} className="w-full p-2 border rounded mb-3">
<option value="startup">Startup</option>
<option value="investor">Investor</option>
</select>
<button className="w-full bg-accent text-white p-2 rounded">Register</button>
</form>
</div>
</main>
<Footer />
</div>
)
}