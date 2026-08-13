import { Link } from "react-router-dom";
import {
    
    Search,
    User,
    Heart,
    ShoppingCart,
   
} from "lucide-react";

import Logo from "../assets/logo.png";

export default function Navbar() {
    return (
        <header className="sticky top-0 z-50 bg-white shadow-md">

            {/* Barra principal */}
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4">

                {/* Logo */}
                <Link to="/" className="flex-shrink-0">
                    <img
                        src={Logo}
                        alt="Ferretería La Broca"
                        className="h-14"
                    />
                </Link>

                {/* Buscador */}
                <div className="hidden flex-1 lg:block">
                    <div className="relative">

                        <Search
                            size={20}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                        />

                        <input
                            type="text"
                            placeholder="Buscar herramientas, materiales, marcas..."
                            className="w-full rounded-full border border-gray-300 py-3 pl-12 pr-5 outline-none focus:border-blue-700"
                        />

                    </div>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-6">

                    <button className="flex flex-col items-center text-gray-700 hover:text-blue-700">
                        <User size={22} />
                        <span className="text-xs">Cuenta</span>
                    </button>

                    <button className="flex flex-col items-center text-gray-700 hover:text-blue-700">
                        <Heart size={22} />
                        <span className="text-xs">Cotizar</span>
                    </button>

                    <button className="relative flex flex-col items-center text-gray-700 hover:text-blue-700">

                        <ShoppingCart size={22} />

                        <span className="absolute -right-2 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] text-white">
                            0
                        </span>

                        <span className="text-xs">
                            Carrito
                        </span>

                    </button>

                </div>

            </div>

            {/* Menú */}
            {/* 
            <nav className="border-t bg-gray-50">

                <div className="mx-auto flex h-14 max-w-7xl items-center gap-8 px-4">

                    <button className="flex items-center gap-2 rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800">

                        <Menu size={18} />

                        Categorías

                        <ChevronDown size={16} />

                    </button>

                    <Link className="font-medium hover:text-blue-700" to="/">
                        Inicio
                    </Link>

                    <Link className="font-medium hover:text-blue-700" to="/productos">
                        Productos
                    </Link>

                    <Link className="font-medium hover:text-blue-700" to="/marcas">
                        Marcas
                    </Link>

                    <Link className="font-medium hover:text-blue-700" to="/promociones">
                        Promociones
                    </Link>

                    <Link className="font-medium hover:text-blue-700" to="/contacto">
                        Contacto
                    </Link>

                </div>

            </nav>
            */}

        </header>
    );
}