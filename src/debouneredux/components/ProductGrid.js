import ProductCard from './ProductCard'

const dummyProducts = [
    { id: 1, title: 'iPhone', price: 999, category: 'electronics' },
  { id: 2, title: 'Shoes', price: 199, category: 'clothing' },
  { id: 3, title: 'Watch', price: 299, category: 'electronics' },
  { id: 4, title: 'Laptop', price: 1299, category: 'electronics' },
]


export default function ProductGrid(){
    return(
        <div className="gird grid-col-3 gap-4 p-4">
          {dummyProducts.map(product=>(
            <productCard key={product.id} product={product}/>
          ))}
        </div>
    )
}