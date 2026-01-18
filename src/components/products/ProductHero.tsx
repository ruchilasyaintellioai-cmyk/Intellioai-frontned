import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"

interface ProductHeroProps {
    title: string
    highlight: string
    description: string
    icon: LucideIcon
    gradient: string
    primaryCTA?: {
        text: string
        href: string
    }
    secondaryCTA?: {
        text: string
        href: string
    }
    visual?: React.ReactNode
}

export function ProductHero({
    title,
    highlight,
    description,
    icon: Icon,
    gradient,
    primaryCTA = { text: "Get Started", href: "/docs" },
    secondaryCTA = { text: "View Docs", href: "/docs" },
    visual,
}: ProductHeroProps) {
    return (
        <section className="relative min-h-[80vh] flex items-center overflow-hidden py-20 lg:py-32">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-hero-gradient" />
            <div className="absolute inset-0 bg-grid opacity-50" />

            {/* Animated gradient orb */}
            <motion.div
                className={`absolute top-1/3 -right-48 w-[500px] h-[500px] bg-gradient-to-br ${gradient} opacity-20 rounded-full blur-3xl`}
                animate={{
                    x: [0, -30, 0],
                    y: [0, 20, 0],
                    scale: [1, 1.1, 1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Content */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex items-center gap-3 mb-6"
                        >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                                <Icon className="w-6 h-6 text-white" />
                            </div>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
                        >
                            {title}{" "}
                            <span className="text-gradient-blue-purple">
                                {highlight}
                            </span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-lg"
                        >
                            {description}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4"
                        >
                            <Button asChild variant="gradient" size="lg">
                                <Link to={primaryCTA.href}>
                                    {primaryCTA.text}
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </Button>
                            <Button asChild variant="outline" size="lg">
                                <Link to={secondaryCTA.href}>
                                    {secondaryCTA.text}
                                </Link>
                            </Button>
                        </motion.div>
                    </div>

                    {/* Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        {visual}
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
