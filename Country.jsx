import {useParams} from 'react-router-dom'
import {useEffect,useState} from 'react'
import {fetchCountryByCode} from '../utils/api'
export default function CountryPage(){
 const{code}=useParams(); const[c,sC]=useState(null)
 useEffect(()=>{fetchCountryByCode(code).then(d=>sC(d[0]))},[code])
 if(!c)return'Loading...'
 return(<div><h1>{c.name.common}</h1><img src={c.flags.png}/></div>)
}