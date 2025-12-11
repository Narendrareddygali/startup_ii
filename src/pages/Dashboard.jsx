import React, {useState} from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import StartupForm from '../components/Dashboard/StartupForm'
import StartupList from '../components/Dashboard/StartupList'


export default function Dashboard(){
const [startups, setStartups] = useState([
{name:'Acme AI', description:'AI tooling', sector:'AI', fundingRequired:500000}
])


const addStartup = (s) => {
const normalized = {...s, fundingRequired: Number(s.fundingRequired || 0)}
setStartups(prev => [normalized, ...prev])
}


return (
<div className="flex flex-col min-h-screen">
<Navbar />
<main className="container mx-auto px-4 py-12 flex-1">
<h1 className="text-2xl font-semibold mb-4">Dashboard</h1>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="md:col-span-1">
<StartupForm onSubmit={addStartup} />
</div>
<div className="md:col-span-2">
<StartupList items={startups} />
</div>
</div>
</main>
<Footer />
</div>
)
}