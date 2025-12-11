import React from 'react'
import { Link, NavLink } from 'react-router-dom'


export default function Navbar(){
return (
<header className="bg-white shadow-sm">
<div className="container mx-auto px-4 py-4 flex items-center justify-between">
<Link to="/" className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">SF</div>
<div className="text-xl font-semibold">StartupFund</div>
</Link>


<nav>
<ul className="hidden md:flex gap-6 items-center text-gray-700">
<li><NavLink to="/" className={({isActive}) => isActive ? 'text-accent font-semibold' : ''}>Home</NavLink></li>
<li><NavLink to="/explore" className={({isActive}) => isActive ? 'text-accent font-semibold' : ''}>Explore</NavLink></li>
<li><NavLink to="/dashboard" className={({isActive}) => isActive ? 'text-accent font-semibold' : ''}>Dashboard</NavLink></li>
<li><NavLink to="/login" className={({isActive}) => isActive ? 'text-accent font-semibold' : ''}>Login</NavLink></li>
</ul>
{/* simple mobile menu toggle (for brevity not implemented) */}
</nav>
</div>
</header>
)
}