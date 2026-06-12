import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Mission from "@/components/Mission";
import Products from "@/components/Products";
import Story from "@/components/Story";

export default function Home() {
  return (
    <>
      <Hero>
        <Header />
      </Hero>
      <main>
        <Story />
        <Products />
        <Features />
        <Mission />
      </main>
      <Footer />
    </>
  );
}
