import SearchBar from './SearchBar'

export default function Navbar (){
    return (
        <div className="flex justify-between items-center p-4 shadow">
            <h1 className="text-xl font-bold">ShopEasy</h1>
            <SearchBar />
             <div>🛒 0</div>
        </div>
    )
}