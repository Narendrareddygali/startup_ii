import React from 'react'


export default function Footer(){
return (
<footer className="bg-gray-900 text-white mt-auto">
<div className="container mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center">
<div>© {new Date().getFullYear()} StartupFund. All rights reserved.</div>
<div className="flex gap-4 mt-4 md:mt-0">
<a href="#" className="text-sm text-gray-300">Privacy</a>
<a href="#" className="text-sm text-gray-300">Terms</a>
</div>
</div>
</footer>
)
}