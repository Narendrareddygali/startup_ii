import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import StartupCard from '../components/StartupCard'


const sample = [
{name:'Acme AI', description:'AI platform for SMBs', sector:'AI', fundingRequired:500000},
{name:'GreenFarm', description:'AgriTech marketplace', sector:'AgriTech', fundingRequired:200000}
]


export default function Explore(){
return (
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="container mx-auto px-4 py-12 flex-1">
<h1 className="text-2xl font-semibold">Explore Startups</h1>
<div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
{sample.map((s,i) => <StartupCard key={i} startup={s} />)}
</div>
</main>
<Footer />
</div>
)
}