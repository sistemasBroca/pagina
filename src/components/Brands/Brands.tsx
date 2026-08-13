import { ArrowRight, BadgeCheck } from "lucide-react";

import BrandCard from "./BrandCard";
import { brands } from "./brands";

export default function Brands() {
    return (
        <section className="bg-slate-50 py-20 lg:py-24">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Encabezado */}
                <div className="mb-12 text-center">

                    <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                        <BadgeCheck size={17} />
                        Marcas de confianza
                    </div>

                    <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Trabajamos con las mejores marcas
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                        Productos de marcas reconocidas para ofrecerte calidad,
                        rendimiento y confianza en cada compra.
                    </p>

                </div>

                {/* Marcas */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

                    {brands.map((brand) => (
                        <BrandCard
                            key={brand.id}
                            name={brand.name}
                            image={brand.image}
                        />
                    ))}

                </div>

                {/* CTA */}
                <div className="mt-10 text-center">

                    <button
                        type="button"
                        className="group inline-flex items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
                    >
                        Conoce todas nuestras marcas

                        <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>

                </div>

            </div>

        </section>
    );
}