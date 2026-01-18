import { Shield, Zap, Globe, Lock, Cpu, Cloud } from "lucide-react"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection"

const features = [
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Optimized for speed with sub-50ms response times across all endpoints.",
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "SOC 2 compliant with end-to-end encryption and advanced access controls.",
    },
    {
        icon: Globe,
        title: "Global Scale",
        description: "Deployed across multiple regions for low-latency access worldwide.",
    },
    {
        icon: Lock,
        title: "Privacy First",
        description: "Your data stays yours. We never train on customer data.",
    },
    {
        icon: Cpu,
        title: "AI-Powered",
        description: "Advanced machine learning models that learn and improve over time.",
    },
    {
        icon: Cloud,
        title: "Cloud Native",
        description: "Built for the cloud with automatic scaling and 99.9% uptime SLA.",
    },
]

export function FeaturesSection() {
    return (
        <section className="py-24 lg:py-32 bg-muted/30 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-grid opacity-30" />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Why Choose{" "}
                        <span className="text-gradient-blue-purple">Intellio AI</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Built from the ground up for enterprise needs, with the developer
                        experience you deserve.
                    </p>
                </AnimatedSection>

                <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feature) => (
                        <StaggerItem key={feature.title}>
                            <div className="group p-6 lg:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                                    <feature.icon className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}
