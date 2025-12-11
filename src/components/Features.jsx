import React from 'react'


const Feature = ({title, desc}) => (
<div className="bg-white rounded-xl shadow p-6">
<h4 className="font-semibold">{title}</h4>
<p className="mt-2 text-sm text-gray-600">{desc}</p>
</div>
)


export default function Features(){
return (
<section className="container mx-auto px-4 py-12">
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<Feature title="Investor Matching" desc="Match with investors who prefer your sector & stage." />
<Feature title="Secure Documents" desc="Encrypted storage for pitch decks, financials, and term sheets." />
<Feature title="Dashboard" desc="Track interest, meetings, and funding status in one place." />
</div>
</section>
)
}