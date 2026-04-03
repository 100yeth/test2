import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ArticlesSection from "@/components/ArticlesSection";
import IssuesSection from "@/components/IssuesSection";
import ReportsSection from "@/components/ReportsSection";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ArticlesSection />
      <IssuesSection />
      <ReportsSection />
      <Newsletter />
      <Footer />
    </>
  );
}
