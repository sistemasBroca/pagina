import { ArrowUpRight } from "lucide-react";

interface CategoryCardProps {
    title: string;
    image: string;
}

export default function CategoryCard({
    title,
    image,
}: CategoryCardProps) {
    return (
        <article className="group relative overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

            {/* Imagen */}
            <div className="relative h-64 overflow-hidden">

                <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />

                {/* Degradado */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Botón circular */}
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white">
                    <ArrowUpRight
                        size={19}
                        className="transition-transform duration-300 group-hover:rotate-12"
                    />
                </div>

                {/* Título sobre imagen */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-black text-white">
                        {title}
                    </h3>

                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-white/90">
                        Ver productos
                        <span className="h-px w-6 bg-white/70 transition-all duration-300 group-hover:w-10" />
                    </div>
                </div>

            </div>

        </article>
    );
}