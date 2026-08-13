import {
    BadgeCheck,
    Calculator,
    Headphones,
    Truck,
} from "lucide-react";

import BenefitCard from "./BenefitCard";

const benefits = [
    {
        id: 1,
        icon: BadgeCheck,
        title: "Productos de calidad",
        description:
            "Trabajamos con marcas reconocidas para ofrecer productos confiables y de excelente rendimiento.",
    },
    {
        id: 2,
        icon: Headphones,
        title: "Atención personalizada",
        description:
            "Nuestro equipo está disponible para ayudarte a encontrar la solución adecuada para cada proyecto.",
    },
    {
        id: 3,
        icon: Calculator,
        title: "Cotizaciones",
        description:
            "Consulta productos, precios y disponibilidad antes de realizar tu compra.",
    },
    {
        id: 4,
        icon: Truck,
        title: "Soluciones para tu proyecto",
        description:
            "Encuentra herramientas y materiales para mantenimiento, construcción, hogar e industria.",
    },
];

export default function Benefits() {
    return (
        <section className="bg-white py-20 lg:py-24">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Encabezado */}
                <div className="mx-auto mb-12 max-w-3xl text-center">

                    <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
                        Nuestra diferencia
                    </span>

                    <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                        Todo lo que necesitas para tu proyecto
                    </h2>

                    <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                        Queremos que encontrar tus productos sea sencillo,
                        rápido y confiable.
                    </p>

                </div>

                {/* Beneficios */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {benefits.map((benefit) => (
                        <BenefitCard
                            key={benefit.id}
                            icon={benefit.icon}
                            title={benefit.title}
                            description={benefit.description}
                        />
                    ))}

                </div>

            </div>

        </section>
    );
}