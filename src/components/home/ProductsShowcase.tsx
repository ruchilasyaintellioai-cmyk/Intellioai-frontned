import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { FileText, BarChart3, Zap, GitBranch, ArrowRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection"

const products = [
    {
        name: "Docx Tool",
        description: "Transform templates into structured documents with powerful data binding and automation.",
        icon: FileText,
        href: "/docx-tool",
        gradient: "from-blue-500 to-cyan-500",
        glow: "group-hover:shadow-blue-500/25",
    },
    {
        name: "Analytics Pro",
        description: "Visualize and analyze your data with interactive dashboards and real-time insights.",
        icon: BarChart3,
        href: "/analytics-pro",
        gradient: "from-purple-500 to-pink-500",
        glow: "group-hover:shadow-purple-500/25",
    },
    {
        name: "Automation",
        description: "Automate repetitive tasks and workflows with intelligent triggers and actions.",
        icon: Zap,
        href: "/automation",
        gradient: "from-amber-500 to-orange-500",
        glow: "group-hover:shadow-amber-500/25",
    },
    {
        name: "Workflows",
        description: "Design and manage complex business processes with visual workflow builders.",
        icon: GitBranch,
        href: "/workflows",
        gradient: "from-emerald-500 to-teal-500",
        glow: "group-hover:shadow-emerald-500/25",
    },
]

export function ProductsShowcase() {
    return (
        <section className="py-24 lg:py-32 relative">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Our{" "}
                        <span className="text-gradient-blue-purple">Product Suite</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        A collection of powerful, independent tools designed to transform how
                        your business operates.
                    </p>
                </AnimatedSection>

                <StaggerContainer className="grid md:grid-cols-2 gap-6 lg:gap-8">
                    {products.map((product) => (
                        <StaggerItem key={product.name}>
                            <Link to={product.href} className="block group">
                                <Card
                                    variant="glass"
                                    className={`p-6 lg:p-8 h-full hover-lift ${product.glow} group-hover:shadow-2xl transition-all duration-300 group-hover:border-white/20`}
                                >
                                    <div className="flex items-start gap-4">
                                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${product.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                            <product.icon className="w-7 h-7 text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors flex items-center gap-2">
                                                {product.name}
                                                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                            </h3>
                                            <p className="text-muted-foreground leading-relaxed">
                                                {product.description}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}
