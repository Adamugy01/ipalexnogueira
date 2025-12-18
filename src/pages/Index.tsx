import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductShowcase from "@/components/ProductShowcase";
import Categories from "@/components/Categories";
import Testimonials from "@/components/Testimonials";
import Differentials from "@/components/Differentials";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProductShowcase />
        <Categories />
        <Testimonials />
        <Differentials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
