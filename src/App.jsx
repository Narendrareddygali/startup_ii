import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'


export default function App(){
return (
<div className="min-h-screen flex flex-col">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/explore" element={<Explore/>} />
<Route path="/login" element={<Login/>} />
<Route path="/register" element={<Register/>} />
<Route path="/dashboard" element={<Dashboard/>} />
</Routes>
</div>
)
}