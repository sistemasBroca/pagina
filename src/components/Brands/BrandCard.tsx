import { ArrowUpRight } from "lucide-react";

interface BrandCardProps {
    name: string;
    image: string;
}

export default function BrandCard({
    name,
    image,
}: BrandCardProps) {
    return (
        <article className="group relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-white px-8 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Logo */}
            <img
                src={image}
                alt={name}
                loading="lazy"
                className="max-h-20 max-w-[170px] object-contain grayscale opacity-70 transition-all duration-300 group-hover:scale-105 group-hover:grayscale-0 group-hover:opacity-100"
            />

            {/* Indicador */}
            <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 opacity-0 transition-all duration-300 group-hover:bg-blue-700 group-hover:text-white group-hover:opacity-100">
                <ArrowUpRight size={16} />
            </div>

        </article>
    );
}