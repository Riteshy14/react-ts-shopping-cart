import {Link} from 'react-router-dom'
import { ShoppingCart } from "lucide-react";

export default function Navbar(){
    return <>
   <nav className="flex items-center justify-between px-4 py-3 mb-3 shadow-sm bg-white">
      {/* Left side: Links */}
      <div className="flex space-x-6 text-gray-500 text-lg font-medium">
        <Link className='hover:text-black transition-colors' to={'/'} >Home</Link>
        <Link className='hover:text-black transition-colors' to={'/store'} >Store</Link>
        <Link className='hover:text-black transition-colors' to={'/about'} >About</Link>
      </div>

      {/* Right side: Cart icon */}
      <button className="border hover:bg-gray-300 border-gray-300 relative rounded-full p-2 hover:shadow-md transition">
        <ShoppingCart className="text-blue-600 w-6 h-6" />
        <div className='rounded-full w-5 absolute bottom-0 right-0 bg-red-400 flex justify-center translate-1 items-center'>1</div>
      </button>
    </nav> 
    </>
}

