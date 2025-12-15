import Header from "@/Components/Header/Header";
import HeroSlider from "@/Components/HeroSlider/HeroSlider";
import Discount from "@/Components/Discount/Discount";
import Category from "@/Components/Category/Category";
import AvailableNow from "@/Components/AvailableNow/AvailableNow";
import FAQ from "@/Components/FAQ/FAQ";
import Bestseller from "@/Components/Bestseller/Bestseller";
import MehboobBrands from "@/Components/MehboobBrands/MehboobBrands";
import LatestArticles from "@/Components/LatestArticles/LatestArticles";
import Footer from "@/Components/Footer/Footer";
const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="pt-28  lg:bg-[#00000005]">
        <HeroSlider />
        <Discount />
        <Category />
        <AvailableNow />
        <FAQ />
        <Bestseller />
        <MehboobBrands />
        <LatestArticles />
      </main>
      <Footer />
    </div>

  );
}

export default Home;