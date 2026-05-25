export function loadFavorites(){return JSON.parse(localStorage.getItem('fav')||'[]')}
export function toggleFavorite(c){
 let f=loadFavorites(); const i=f.indexOf(c);
 if(i===-1)f.push(c); else f.splice(i,1);
 localStorage.setItem('fav',JSON.stringify(f)); return f;
}