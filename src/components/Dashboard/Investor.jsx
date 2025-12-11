import React from 'react'


export default function InvestorList({investors=[]}){
if(investors.length===0) return <div className="text-gray-600">No investors yet.</div>
return (
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{investors.map((inv, i) => (
<div key={i} className="bg-white p-4 rounded shadow">
<div className="font-semibold">{inv.name}</div>
<div className="text-sm text-gray-600">Preferred: {inv.sectors.join(', ')}</div>
</div>
))}
</div>
)
}