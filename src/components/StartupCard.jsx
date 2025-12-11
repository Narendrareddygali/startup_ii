import React from 'react'


export default function StartupCard({startup}){
return (
<div className="bg-white shadow rounded-lg p-4 flex flex-col gap-3">
<div className="flex items-center justify-between">
<h3 className="font-semibold">{startup.name}</h3>
<div className="text-sm text-gray-500">{startup.stage || 'Seed'}</div>
</div>
<p className="text-sm text-gray-600">{startup.description}</p>
<div className="flex items-center justify-between text-sm text-gray-700">
<div>Sector: {startup.sector}</div>
<div>Need: ${startup.fundingRequired?.toLocaleString() || '0'}</div>
</div>
<div className="mt-3">
<button className="px-4 py-2 bg-accent text-white rounded">View</button>
</div>
</div>
)
}