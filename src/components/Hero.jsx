import React from 'react'
import { Link } from 'react-router-dom'


export default function Hero(){
return (
<section className="bg-gradient-to-r from-primary to-accent text-white py-20">
<div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
<div className="md:w-1/2">
<h1 className="text-4xl md:text-5xl font-bold leading-tight">Finance your startup with confidence</h1>
<p className="mt-4 text-lg opacity-90">Connect with accredited investors, track funding rounds, and scale faster. Built for founders & investors.</p>
<div className="mt-6 flex gap-4">
<Link to="/register" className="bg-white text-primary px-6 py-3 rounded-lg font-semibold">Get Started</Link>
<Link to="/explore" className="border border-white px-6 py-3 rounded-lg font-semibold">Explore Startups</Link>
</div>
</div>
<div className="md:w-1/2">
<div className="bg-white/20 rounded-xl p-6 backdrop-blur-sm">
<h3 className="font-semibold">Featured Startup</h3>
<p className="mt-2">Acme AI — building tools for smarter products. Seeking $500k to expand R&D.</p>
<div className="mt-4 flex gap-3">
<div className="text-sm">Sector: AI</div>
<div className="text-sm">Stage: Seed</div>
</div>
</div>
</div>
</div>
</section>
)
}