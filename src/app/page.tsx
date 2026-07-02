import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AsSeenIn from "@/components/AsSeenIn";
import Biography from "@/components/Biography";
import Community from "@/components/Community";
import Badges from "@/components/Badges";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import StarterPack from "@/components/StarterPack";
import Footer from "@/components/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <main className="flex-grow">
                <Hero />
                <AsSeenIn />
                <Biography />
                <Community />
                <Badges />
                <Services />
                <Testimonials />
                <CTASection />
                <StarterPack />
            </main>
            <Footer />
        </>
    );
}
