import React, {useState} from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import Footer from '../components/Footer'


export default function Home(){
return (
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="flex-1">
<Hero />
<Features />
<section className="container mx-auto px-4 py-12">
<h2 className="text-2xl font-semibold">Top Startups</h2>
<p className="text-gray-600 mt-2">Explore promising startups seeking investment.</p>
{/* placeholder cards */}
<div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
<div className="bg-white p-4 rounded shadow">Sample Startup 1</div>
<div className="bg-white p-4 rounded shadow">Sample Startup 2</div>
<div className="bg-white p-4 rounded shadow">Sample Startup 3</div>
</div>
</section>
</main>
<Footer />
</div>
)
}