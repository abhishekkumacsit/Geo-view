export default function FilterPanel({region,setRegion}){
 return(<select className='border p-2' value={region} onChange={e=>setRegion(e.target.value)}>
   <option value=''>All</option><option>Africa</option><option>Asia</option><option>Europe</option>
 </select>)
}