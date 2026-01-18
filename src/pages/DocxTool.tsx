import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FileText, Zap, Database, FileOutput, ArrowRight, Check, Layers } from "lucide-react"
import { ProductHero } from "@/components/products/ProductHero"
import { BenefitsGrid } from "@/components/products/BenefitsGrid"
import { ProductCTA } from "@/components/products/ProductCTA"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const benefits = [
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Generate thousands of documents in seconds with our optimized engine.",
    },
    {
        icon: Layers,
        title: "Template Library",
        description: "Access pre-built templates or create custom ones with our visual editor.",
    },
    {
        icon: Database,
        title: "Data Integration",
        description: "Connect any data source - APIs, databases, spreadsheets, and more.",
    },
    {
        icon: FileOutput,
        title: "Multiple Formats",
        description: "Export to DOCX, PDF, HTML, and other popular formats.",
    },
]

const howItWorks = [
    {
        step: "01",
        title: "Upload Template",
        description: "Start with your existing Word document or choose from our template library.",
    },
    {
        step: "02",
        title: "Define Data Fields",
        description: "Mark dynamic fields in your template using our simple {{placeholder}} syntax.",
    },
    {
        step: "03",
        title: "Connect Data",
        description: "Link your data source - REST API, database, or upload a spreadsheet.",
    },
    {
        step: "04",
        title: "Generate Documents",
        description: "Run the generation and receive perfectly formatted documents instantly.",
    },
]

// Interactive Demo Component
function DocxDemo() {
    const [isGenerated, setIsGenerated] = useState(false)
    const [isAnimating, setIsAnimating] = useState(false)

    const handleGenerate = () => {
        if (isAnimating) return
        setIsAnimating(true)
        setTimeout(() => {
            setIsGenerated(!isGenerated)
            setIsAnimating(false)
        }, 800)
    }

    return (
        <div className="relative">
            <div className="glass-card p-6 rounded-2xl overflow-hidden">
                {/* Toggle Button */}
                <div className="flex gap-2 mb-4">
                    <Button
                        variant={!isGenerated ? "default" : "ghost"}
                        size="sm"
                        onClick={() => !isGenerated && handleGenerate()}
                    >
                        Template
                    </Button>
                    <Button
                        variant={isGenerated ? "default" : "ghost"}
                        size="sm"
                        onClick={() => isGenerated && handleGenerate()}
                    >
                        Output
                    </Button>
                </div>

                {/* Document Preview */}
                <div className="relative bg-white dark:bg-slate-900 rounded-lg p-6 min-h-[300px] overflow-hidden">
                    <AnimatePresence mode="wait">
                        {!isGenerated ? (
                            <motion.div
                                key="template"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="border-b pb-4 mb-4">
                                    <div className="text-sm text-muted-foreground">INVOICE</div>
                                    <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                                        {"{{company_name}}"}
                                    </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Customer:</span>
                                        <span className="font-mono text-blue-600 dark:text-blue-400">{"{{customer_name}}"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Invoice #:</span>
                                        <span className="font-mono text-blue-600 dark:text-blue-400">{"{{invoice_id}}"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Amount:</span>
                                        <span className="font-mono text-blue-600 dark:text-blue-400">{"{{total_amount}}"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Date:</span>
                                        <span className="font-mono text-blue-600 dark:text-blue-400">{"{{issue_date}}"}</span>
                                    </div>
                                </div>
                                <div className="mt-6 pt-4 border-t text-xs text-muted-foreground">
                                    Template with {"{{placeholders}}"} ready for data binding
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="output"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <div className="border-b pb-4 mb-4">
                                    <div className="text-sm text-muted-foreground">INVOICE</div>
                                    <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                                        Intellio AI Inc.
                                    </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Customer:</span>
                                        <span className="font-medium text-slate-800 dark:text-slate-200">Acme Corporation</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Invoice #:</span>
                                        <span className="font-medium text-slate-800 dark:text-slate-200">INV-2024-0847</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Amount:</span>
                                        <span className="font-medium text-emerald-600 dark:text-emerald-400">$12,500.00</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Date:</span>
                                        <span className="font-medium text-slate-800 dark:text-slate-200">January 17, 2024</span>
                                    </div>
                                </div>
                                <div className="mt-6 pt-4 border-t flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                                    <Check className="w-4 h-4" />
                                    Generated successfully from template
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Animation overlay */}
                    {isAnimating && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-primary/10 backdrop-blur-sm flex items-center justify-center"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 0.8, ease: "linear" }}
                                className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
                            />
                        </motion.div>
                    )}
                </div>

                {/* Generate Button */}
                <Button
                    variant="gradient"
                    className="w-full mt-4"
                    onClick={handleGenerate}
                    disabled={isAnimating}
                >
                    {isGenerated ? "View Template" : "Generate Document"}
                    <ArrowRight className="w-4 h-4" />
                </Button>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl blur-2xl -z-10" />
        </div>
    )
}

export default function DocxTool() {
    return (
        <>
            <ProductHero
                title="Transform Templates into"
                highlight="Structured Documents"
                description="Automate document generation with powerful template binding. Turn static templates into dynamic, data-driven documents at scale."
                icon={FileText}
                gradient="from-blue-500 to-cyan-500"
                primaryCTA={{ text: "Start Generating", href: "/docs/docx-tool" }}
                secondaryCTA={{ text: "View API Docs", href: "/docs/api/docx" }}
                visual={<DocxDemo />}
            />

            <BenefitsGrid
                title="Why Choose"
                highlight="Docx Tool"
                subtitle="Everything you need to automate document generation at enterprise scale."
                benefits={benefits}
            />

            {/* How It Works Section */}
            <section className="py-24 lg:py-32">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <AnimatedSection className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                            How It{" "}
                            <span className="text-gradient-blue-purple">Works</span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            From template to document in four simple steps.
                        </p>
                    </AnimatedSection>

                    <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {howItWorks.map((step, index) => (
                            <StaggerItem key={index}>
                                <div className="relative p-6 rounded-2xl bg-card border border-border h-full group hover:border-primary/30 transition-all duration-300">
                                    <div className="text-5xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors mb-4">
                                        {step.step}
                                    </div>
                                    <h3 className="text-lg font-semibold text-foreground mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                        {step.description}
                                    </p>

                                    {/* Connector line */}
                                    {index < howItWorks.length - 1 && (
                                        <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                                    )}
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            <ProductCTA
                title="Start Using"
                highlight="Docx Tool Today"
                description="Generate your first document in minutes. No credit card required."
                primaryCTA={{ text: "Get Started Free", href: "/docs/docx-tool" }}
                secondaryCTA={{ text: "Contact Sales", href: "/contact" }}
            />
        </>
    )
}
