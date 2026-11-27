export const products = Array.from({length:1000},(_,i)=>({
    id:i,
    name:`Product ${i}`,
    price:Math.floor(Math.random()*1000)
}))