export default function SearchBar({value,onChange}){
 return <input className='border p-2 w-full' value={value} onChange={e=>onChange(e.target.value)} placeholder='Search...'/>
}