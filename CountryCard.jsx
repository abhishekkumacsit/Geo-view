import {Link} from 'react-router-dom'
export default function CountryCard({c}){
 return(<Link to={`/country/${c.cca3}`} className='border block p-2'>
   <img src={c.flags?.png} className='w-32'/>
   <div>{c.name?.common}</div>
 </Link>)
}