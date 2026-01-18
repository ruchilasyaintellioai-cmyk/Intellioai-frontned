import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/shared/AnimatedSection"

export function CTASection() {
    return (
        <section className="py-24 lg:py-32 relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10" />

            {/* Animated orbs */}
            <motion.div
                className="absolute top-0 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl"
                animate={{
                    y: [0, -20, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"
                animate={{
                    y: [0, 20, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <AnimatedSection>
                    <div className="max-w-3xl mx-auto text-center glass-card p-8 lg:p-16 rounded-3xl">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                            Ready to{" "}
                            <span className="text-gradient-blue-purple">Get Started?</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                            Join thousands of businesses already transforming their operations
                            with Intellio AI. Start building today.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button asChild variant="gradient" size="xl">
                                <Link to="/docx-tool">
                                    Start Free Trial
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="xl">
                                <Link to="/contact">
                                    Contact Sales
                                </Link>
                            </Button>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
