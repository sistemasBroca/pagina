import truper from "../../assets/brands/truper.webp";
import pretul from "../../assets/brands/pretul.webp";
import urrea from "../../assets/brands/urrea.webp";
import makita from "../../assets/brands/makita.webp";
import bosh from "../../assets/brands/bosh.webp"

export interface Brand {
    id: number;
    name: string;
    image: string;
}

export const brands: Brand[] = [
    {
        id: 1,
        name: "Truper",
        image: truper,
    },
    {
        id: 2,
        name: "Pretul",
        image: pretul,
    },
    {
        id: 3,
        name: "Urrea",
        image: urrea,
    },
    {
        id: 4,
        name: "Makita",
        image: makita,
    },
    {
        id:5,
        name: "Bosh",
        image: bosh 
    }
];