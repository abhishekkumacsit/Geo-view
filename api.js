const BASE='https://restcountries.com/v3.1'
export async function fetchAllCountries(){return (await fetch(BASE+'/all')).json()}
export async function fetchCountryByCode(c){return (await fetch(BASE+'/alpha/'+c)).json()}