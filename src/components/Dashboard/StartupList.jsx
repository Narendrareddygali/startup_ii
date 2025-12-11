import React from 'react'
import StartupCard from '../StartupCard'


export default function StartupList({items=[]}){
if(items.length===0) return <div className="text-gray-600">No startups yet — add one!</div>
return (
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
{items.map((s,idx)=> <StartupCard key={idx} startup={s} />)}
</div>
)
}