import type { LucideIcon } from "lucide-react";

interface BenefitCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
}

export default function BenefitCard({
    icon: Icon,
    title,
    description,
}: BenefitCardProps) {
    return (
        <article className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors duration-300 group-hover:bg-blue-700 group-hover:text-white">
                <Icon size={24} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
            </p>

        </article>
    );
}
