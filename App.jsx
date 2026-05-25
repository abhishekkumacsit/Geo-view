import React from 'react'
import {Routes,Route,Link} from 'react-router-dom'
import Home from './pages/Home'
import CountryPage from './pages/Country'
import Compare from './pages/Compare'
import Favorites from './pages/Favorites'

export default function App(){
 return(<div>
   <header><Link to="/">GeoView</Link> | <Link to="/compare">Compare</Link> | <Link to="/favorites">Fav</Link></header>
   <Routes>
     <Route path="/" element={<Home/>}/>
     <Route path="/country/:code" element={<CountryPage/>}/>
     <Route path="/compare" element={<Compare/>}/>
     <Route path="/favorites" element={<Favorites/>}/>
   </Routes>
 </div>)
}