import {
    MapPin,
    Phone,
    Mail,
    Clock,
    ArrowRight,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-slate-950 text-white">

            {/* CTA */}
            <div className="border-b border-white/10">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">

                    <div>
                        <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-400">
                            ¿Necesitas ayuda?
                        </span>

                        <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                            Estamos para ayudarte con tu proyecto
                        </h2>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                            Contáctanos para consultar productos,
                            disponibilidad o solicitar una cotización.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="group flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold transition hover:bg-blue-500"
                    >
                        Solicitar cotización

                        <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </button>

                </div>
            </div>

            {/* Contenido principal */}
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

                <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">

                    {/* Empresa */}
                    <div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 font-black text-xl">
                                F
                            </div>

                            <div>
                                <p className="text-lg font-black">
                                    FERRETERÍA
                                </p>

                                <p className="text-xs font-medium tracking-widest text-slate-400">
                                    SOLUCIONES PARA TU PROYECTO
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
                            Herramientas, materiales y soluciones para
                            construcción, mantenimiento, industria y hogar.
                        </p>

                        {/* Redes */}
                        <div className="mt-6 flex gap-3">

                            <a
                                href="#"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition hover:bg-blue-600 hover:text-white"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="#"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 text-slate-400 transition hover:bg-pink-600 hover:text-white"
                            >
                                <FaInstagram />
                            </a>

                        </div>

                    </div>

                    {/* Navegación */}
                    <div>

                        <h3 className="text-sm font-bold uppercase tracking-wider">
                            Navegación
                        </h3>

                        <ul className="mt-5 space-y-3 text-sm text-slate-400">

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Inicio
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Categorías
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Productos
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Marcas
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Contacto
                                </a>
                            </li>

                        </ul>

                    </div>

                    {/* Categorías */}
                    <div>

                        <h3 className="text-sm font-bold uppercase tracking-wider">
                            Categorías
                        </h3>

                        <ul className="mt-5 space-y-3 text-sm text-slate-400">

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Herramientas
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Material eléctrico
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Plomería
                                </a>
                            </li>

                            <li>
                                <a
                                    href="#"
                                    className="transition hover:text-white"
                                >
                                    Pinturas
                                </a>
                            </li>

                        </ul>

                    </div>

                    {/* Contacto */}
                    <div>

                        <h3 className="text-sm font-bold uppercase tracking-wider">
                            Contáctanos
                        </h3>

                        <ul className="mt-5 space-y-5 text-sm text-slate-400">

                            <li className="flex gap-3">
                                <MapPin
                                    size={19}
                                    className="mt-0.5 shrink-0 text-blue-400"
                                />

                                <span>
                                    Av. 16 de Septiembre Sur #216, Col. Centro, Matías Romero,
                                    <br />
                                    Oaxaca, México
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone
                                    size={18}
                                    className="shrink-0 text-blue-400"
                                />

                                <span>
                                    (972) 72 2 02 88
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Mail
                                    size={18}
                                    className="shrink-0 text-blue-400"
                                />

                                <span>
                                    contacto@ferreteria.com
                                </span>
                            </li>

                            <li className="flex gap-3">
                                <Clock
                                    size={18}
                                    className="mt-0.5 shrink-0 text-blue-400"
                                />

                                <span>
                                    Lunes - Viernes
                                    <br />
                                    8:00 AM - 8:00 PM
                                </span>
                            </li>

                        </ul>

                    </div>

                </div>

            </div>

            {/* Copyright */}
            <div className="border-t border-white/10">

                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

                    <p>
                        © {new Date().getFullYear()} Ferretería. Todos los derechos reservados.
                    </p>

                    <div className="flex gap-5">
                        <a
                            href="#"
                            className="transition hover:text-white"
                        >
                            Aviso de privacidad
                        </a>

                        <a
                            href="#"
                            className="transition hover:text-white"
                        >
                            Términos y condiciones
                        </a>
                    </div>

                </div>

            </div>

        </footer>
    );
}