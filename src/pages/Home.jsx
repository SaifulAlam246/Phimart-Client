
import  Features  from "../components/Features";
import HeroCarousel from "../components/Carousel/HeroCarousel";
import Product from "./Products/Product";


const Home = () => {
  return (
    <div>
      <h1>This is home</h1>
      <HeroCarousel />
      <Features />
      <Product />
    </div>
  );
};

export default Home;