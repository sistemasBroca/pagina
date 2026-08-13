import { ArrowRight, Sparkles } from "lucide-react";

import ProductCard from "./ProductCard";
import { products } from "./products";

export default function Products() {
    return (
        <section className="bg-white py-20 lg:py-24">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Encabezado */}
                <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

                    <div>

                        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                            <Sparkles size={16} />
                            Productos destacados
                        </div>

                        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Lo más buscado
                        </h2>

                        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                            Encuentra algunos de nuestros productos más
                            solicitados para construcción, mantenimiento,
                            industria y hogar.
                        </p>

                    </div>

                    <button
                        type="button"
                        className="group flex w-fit items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
                    >
                        Ver catálogo completo

                        <ArrowRight
                            size={19}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>

                </div>

                {/* Productos */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
}