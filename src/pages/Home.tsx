import { Hero } from "@/components/home/Hero"
import { ProductsShowcase } from "@/components/home/ProductsShowcase"
import { FeaturesSection } from "@/components/home/FeaturesSection"
import { CTASection } from "@/components/home/CTASection"

export default function Home() {
    return (
        <>
            <Hero />
            <ProductsShowcase />
            <FeaturesSection />
            <CTASection />
        </>
    )
}
