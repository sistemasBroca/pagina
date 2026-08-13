export default function HeroStats() {

    const stats = [

        {
            number: "25K+",
            text: "Productos"
        },

        {
            number: "120+",
            text: "Marcas"
        },

        {
            number: "40+",
            text: "Años"
        }

    ];

    return (

        <div className="mt-14 flex gap-10">

            {stats.map((item) => (

                <div key={item.text}>

                    <h2 className="text-4xl font-black text-blue-700">

                        {item.number}

                    </h2>

                    <p className="mt-2 text-slate-600">

                        {item.text}

                    </p>

                </div>

            ))}

        </div>

    );

}