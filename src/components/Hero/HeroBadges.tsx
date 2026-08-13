import {
    BadgeCheck,
    Truck,
    ReceiptText
} from "lucide-react";

export default function HeroBadges() {

    const badges = [

        {
            icon: BadgeCheck,
            text: "Productos Originales"
        },

        {
            icon: ReceiptText,
            text: "Facturación CFDI"
        },

        {
            icon: Truck,
            text: "Entrega Rápida"
        }

    ];

    return (

        <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4">

            {badges.map(({ icon: Icon, text }) => (
                
                <div
                    key={text}
                    className="flex items-center gap-3"
                >

                    <div className="rounded-full bg-green-100 p-2">

                        <Icon
                            size={18}
                            className="text-green-700"
                        />

                    </div>

                    <span className="font-medium text-slate-700">

                        {text}

                    </span>

                </div>

            ))}

        </div>

    );

}