import {
    ArrowRight,
    ShoppingCart,
    Package,
} from "lucide-react";

import type { Product } from "./products";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const formattedPrice = new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
    }).format(product.price);

    return (
        <article className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Imagen */}
            <div className="relative flex h-64 items-center justify-center overflow-hidden bg-slate-50 p-6">

                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />

                {/* Categoría */}
                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-600 shadow-sm">
                    {product.category}
                </span>

            </div>

            {/* Información */}
            <div className="p-5">

                <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                    {product.brand}
                </p>

                <h3 className="mt-2 min-h-[3.5rem] text-lg font-bold leading-6 text-slate-900">
                    {product.name}
                </h3>

                {/* Precio */}
                <div className="mt-4">
                    <span className="text-2xl font-black text-slate-900">
                        {formattedPrice}
                    </span>
                </div>

                {/* Stock */}
                <div className="mt-3 flex items-center gap-2 text-sm">

                    <Package size={16} className="text-slate-500" />

                    {product.stock > 0 ? (
                        <span className="font-medium text-green-600">
                            {product.stock} disponibles
                        </span>
                    ) : (
                        <span className="font-medium text-red-600">
                            Agotado
                        </span>
                    )}

                </div>

                {/* Botón */}
                <button
                    type="button"
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D2F6F] px-4 py-3 font-bold text-white transition hover:bg-blue-800"
                >
                    <ShoppingCart size={18} />

                    Agregar a cotización

                    <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                    />
                </button>

            </div>
        </article>
    );
}