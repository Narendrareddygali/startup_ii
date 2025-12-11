import React, {useState} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'


export default function Login(){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const submit = (e) => { e.preventDefault(); alert('Replace with login API') }
return (
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="container mx-auto px-4 py-12 flex-1">
<div className="max-w-md mx-auto bg-white p-6 rounded shadow">
<h2 className="text-xl font-semibold">Login</h2>
<form className="mt-4" onSubmit={submit}>
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full p-2 border rounded mb-3" />
<input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded mb-3" />
<button className="w-full bg-accent text-white p-2 rounded">Login</button>
</form>
</div>
</main>
<Footer />
</div>
)
}