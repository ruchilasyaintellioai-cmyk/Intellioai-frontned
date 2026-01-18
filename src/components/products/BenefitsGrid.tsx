import { LucideIcon } from "lucide-react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection"

interface Benefit {
    icon: LucideIcon
    title: string
    description: string
}

interface BenefitsGridProps {
    title?: string
    highlight?: string
    subtitle?: string
    benefits: Benefit[]
}

export function BenefitsGrid({
    title = "Key",
    highlight = "Benefits",
    subtitle,
    benefits,
}: BenefitsGridProps) {
    return (
        <section className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-30" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        {title}{" "}
                        <span className="text-gradient-blue-purple">{highlight}</span>
                    </h2>
                    {subtitle && (
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            {subtitle}
                        </p>
                    )}
                </AnimatedSection>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {benefits.map((benefit, index) => (
                        <StaggerItem key={index}>
                            <div className="group p-6 lg:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl text-center h-full">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                                    <benefit.icon className="w-7 h-7 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                    {benefit.title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}
