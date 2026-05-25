import {useEffect,useState} from 'react'
import {fetchAllCountries} from '../utils/api'
export default function useCountries(){
 const[c,sC]=useState(null),[l,sL]=useState(true)
 useEffect(()=>{fetchAllCountries().then(d=>{sC(d);sL(false)})},[])
 return {countries:c,loading:l}
}