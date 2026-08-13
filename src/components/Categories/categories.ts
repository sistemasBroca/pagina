import herramientas from "../../assets/categories/herramientas.webp";
import electrico from "../../assets/categories/electrico.webp";
import plomeria from "../../assets/categories/plomeria.webp";
import pinturas from "../../assets/categories/pinturas.webp"

export interface Category {
    id: number;
    title: string;
    image: string;
}

export const categories: Category[] = [
    {
        id: 1,
        title: "Herramientas",
        image: herramientas,
    },
    {
        id: 2,
        title: "Material Eléctrico",
        image: electrico,
    },
    {
        id: 3,
        title: "Plomería",
        image: plomeria,
    },
    {
        id: 4,
        title: "Pinturas",
        image: pinturas,
    },
    
];