import {  MapPin, Phone, Truck} from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function TopBar() {
    return (
        <div className="bg-[#0D2F6F] text-white">
            <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4">

                {/* Dirección */}
                <div className="hidden lg:flex items-center gap-2 text-sm">
                    <MapPin size={15} />

                    <span>
                        Av. 16 de Septiembre Sur #216,
                        Col. Centro, Matías Romero, Oax.
                    </span>
                    
                </div>
                <div className="flex items-center gap-2">
                    <Truck size={15}/>
                    <span>Envios locales</span>
                </div>

                {/* Contacto */}
                <div className="flex items-center gap-5 text-sm">

                    <div className="flex items-center gap-2">
                        <Phone size={15} />

                        <a
                            href="tel:+529727220288"
                            className="hover:text-blue-200"
                        >
                            (972) 72 2 02 88
                        </a>

                        <span>|</span>

                        <a
                            href="tel:+529727220376"
                            className="hover:text-blue-200"
                        >
                            (972) 72 2 03 76
                        </a>
                    </div>

                    <div className="flex items-center gap-4">

                        <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-blue-300"
                        >
                            <FaFacebookF />
                        </a>

                        <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-pink-400"
                        >
                            <FaInstagram />
                        </a>

                        <a
                            href="#"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-green-400"
                        >
                            <FaWhatsapp />
                        </a>

                    </div>

                </div>

            </div>
        </div>
    );
}