import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/shared/AnimatedSection"

interface ProductCTAProps {
    title?: string
    highlight?: string
    description?: string
    primaryCTA?: {
        text: string
        href: string
    }
    secondaryCTA?: {
        text: string
        href: string
    }
}

export function ProductCTA({
    title = "Ready to",
    highlight = "Get Started?",
    description = "Start using this powerful tool today and transform your workflow.",
    primaryCTA = { text: "Start Free Trial", href: "/docs" },
    secondaryCTA = { text: "View Documentation", href: "/docs" },
}: ProductCTAProps) {
    return (
        <section className="py-24 lg:py-32 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />

            {/* Animated orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-48 h-48 bg-primary/20 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-3xl"
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.4, 0.3],
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <AnimatedSection>
                    <div className="max-w-3xl mx-auto text-center glass-card p-8 lg:p-16 rounded-3xl">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                            {title}{" "}
                            <span className="text-gradient-blue-purple">{highlight}</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                            {description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button asChild variant="gradient" size="xl">
                                <Link to={primaryCTA.href}>
                                    {primaryCTA.text}
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="xl">
                                <Link to={secondaryCTA.href}>
                                    {secondaryCTA.text}
                                </Link>
                            </Button>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
