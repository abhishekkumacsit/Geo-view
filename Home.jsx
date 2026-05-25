import useCountries from '../hooks/useCountries'
import SearchBar from '../components/SearchBar'
import FilterPanel from '../components/FilterPanel'
import CountryCard from '../components/CountryCard'
import {useState} from 'react'

export default function Home(){
 const{countries,loading}=useCountries()
 const[q,sQ]=useState(''),[r,sR]=useState('')
 if(loading)return'Loading...'
 const list=countries.filter(c=>c.name.common.toLowerCase().includes(q.toLowerCase()) && (r?c.region===r:true))
 return(<div>
   <SearchBar value={q} onChange={sQ}/>
   <FilterPanel region={r} setRegion={sR}/>
   <div className='grid grid-cols-2 gap-2'>
     {list.map(c=><CountryCard key={c.cca3} c={c}/>)}
   </div>
 </div>)
}