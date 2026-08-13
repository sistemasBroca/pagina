import { ArrowRight, PackageSearch } from "lucide-react";
import CategoryCard from "./CategoryCard";
import { categories } from "./categories";

export default function Categories() {
    return (
        <section className="bg-slate-50 py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Encabezado */}
                <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                            Encuentra lo que necesitas
                        </span>

                        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Explora nuestras categorías
                        </h2>

                        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                            Encuentra herramientas, materiales y soluciones para
                            construcción, mantenimiento, hogar e industria.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="group flex w-fit items-center gap-2 font-semibold text-blue-700 transition hover:text-blue-900"
                    >
                        Ver todo el catálogo
                        <ArrowRight
                            size={19}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>

                </div>

                {/* Categorías */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map((category) => (
                        <CategoryCard
                            key={category.id}
                            title={category.title}
                            image={category.image}
                        />
                    ))}
                </div>

                {/* CTA inferior */}
                <div className="mt-10 overflow-hidden rounded-2xl bg-[#0D2F6F]">
                    <div className="flex flex-col items-start justify-between gap-6 px-6 py-7 sm:flex-row sm:items-center sm:px-8">

                        <div className="flex items-center gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                <PackageSearch
                                    size={25}
                                    className="text-white"
                                />
                            </div>

                            <div>
                                <h3 className="font-bold text-white">
                                    ¿Buscas algún producto en específico?
                                </h3>

                                <p className="mt-1 text-sm text-blue-100">
                                    Pregúntanos y te ayudamos a encontrarlo.
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-[#0D2F6F] transition hover:bg-blue-50"
                        >
                            Solicitar información
                            <ArrowRight size={18} />
                        </button>

                    </div>
                </div>

            </div>
        </section>
    );
}