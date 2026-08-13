export interface Product {
    id: number;
    name: string;
    brand: string;
    price: number;
    stock: number;
    image: string;
    category: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Taladro Percutor 1/2\"",
        brand: "Truper",
        price: 1299,
        stock: 12,
        image: "/products/taladro.webp",
        category: "Herramientas",
    },
    {
        id: 2,
        name: "Juego de Desarmadores 6 Piezas",
        brand: "Truper",
        price: 349,
        stock: 24,
        image: "/products/desarmadores.webp",
        category: "Herramientas",
    },
    {
        id: 3,
        name: "Multímetro Digital",
        brand: "Pretul",
        price: 289,
        stock: 8,
        image: "/products/multimetro.webp",
        category: "Material Eléctrico",
    },
    {
        id: 4,
        name: "Pistola para Pintar",
        brand: "Truper",
        price: 899,
        stock: 6,
        image: "/products/pistola-pintar.webp",
        category: "Pinturas",
    },
];