import TopBar from "../../components/TopBar";
import Navbar from "../../components/NavBar";
import Categories from "../../components/Categories/Categories";
import Brands from "../../components/Brands/Brands";
import Hero from "../../components/Hero/index"
import Products from "../../components/Products/Products";
import Benefits from "../../components/Benefits/Benefits";
import Footer from "../../components/Footer/Footer";
export default function IndexTienda() {
    return (
        <>
        <TopBar />
        <Navbar />
        <Hero />
        <Categories />
        <Brands/>
        <Products/>
        <Benefits />
        <Footer />
    {/*
        
            
            <Categories />
            <BrandCarousel />
            <FeaturedProducts />
            <Features />
            <Footer />
        */}
        </>
    );
}