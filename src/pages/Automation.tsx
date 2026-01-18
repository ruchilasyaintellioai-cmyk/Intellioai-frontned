import { motion } from "framer-motion"
import { Zap, Clock, Bell, Repeat, Settings, Plug, ArrowRight, Play, CheckCircle } from "lucide-react"
import { ProductHero } from "@/components/products/ProductHero"
import { BenefitsGrid } from "@/components/products/BenefitsGrid"
import { ProductCTA } from "@/components/products/ProductCTA"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const benefits = [
    {
        icon: Clock,
        title: "Scheduled Tasks",
        description: "Set up automated tasks to run at specific times or intervals.",
    },
    {
        icon: Bell,
        title: "Smart Triggers",
        description: "React to events from webhooks, APIs, or internal system changes.",
    },
    {
        icon: Repeat,
        title: "Workflow Chains",
        description: "Chain multiple automations together for complex business logic.",
    },
    {
        icon: Plug,
        title: "Integrations",
        description: "Connect with 200+ apps and services out of the box.",
    },
]

const automationExamples = [
    {
        trigger: "New Order",
        actions: ["Send confirmation email", "Update inventory", "Notify warehouse"],
        color: "from-amber-500 to-orange-500",
    },
    {
        trigger: "User Signs Up",
        actions: ["Create profile", "Send welcome email", "Add to CRM"],
        color: "from-blue-500 to-cyan-500",
    },
    {
        trigger: "Invoice Overdue",
        actions: ["Send reminder", "Update status", "Alert finance team"],
        color: "from-red-500 to-pink-500",
    },
]

// Automation Flow Visual
function AutomationVisual() {
    return (
        <div className="relative">
            <div className="glass-card p-6 rounded-2xl">
                <div className="space-y-4">
                    {automationExamples.map((example, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.15 }}
                            className="p-4 bg-card/50 rounded-xl border border-border"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                <div className={cn(
                                    "w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center",
                                    example.color
                                )}>
                                    <Zap className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">TRIGGER</div>
                                    <div className="font-medium text-foreground">{example.trigger}</div>
                                </div>
                            </div>

                            <div className="ml-5 pl-5 border-l-2 border-dashed border-border space-y-2">
                                {example.actions.map((action, actionIndex) => (
                                    <motion.div
                                        key={actionIndex}
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.15 + actionIndex * 0.1 + 0.3 }}
                                        className="flex items-center gap-2 text-sm"
                                    >
                                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                                        <span className="text-muted-foreground">{action}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-3xl blur-2xl -z-10" />
        </div>
    )
}

// Integration Logos Section
function IntegrationsSection() {
    const integrations = [
        "Slack", "Gmail", "Salesforce", "Shopify", "Stripe", "Twilio",
        "HubSpot", "Zendesk", "Jira", "GitHub", "AWS", "Zapier"
    ]

    return (
        <section className="py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Connect with{" "}
                        <span className="text-gradient-blue-purple">200+ Apps</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Integrate with your favorite tools and services. No code required.
                    </p>
                </AnimatedSection>

                <StaggerContainer className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {integrations.map((integration, index) => (
                        <StaggerItem key={index}>
                            <div className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 text-center group">
                                <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                                    <Plug className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                                </div>
                                <div className="text-sm font-medium text-foreground">{integration}</div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}

export default function Automation() {
    return (
        <>
            <ProductHero
                title="Automate Your"
                highlight="Business Workflows"
                description="Connect apps, automate tasks, and build powerful workflows without writing code. Save hours of manual work every day."
                icon={Zap}
                gradient="from-amber-500 to-orange-500"
                primaryCTA={{ text: "Start Automating", href: "/docs/automation" }}
                secondaryCTA={{ text: "View Templates", href: "/docs/templates" }}
                visual={<AutomationVisual />}
            />

            <BenefitsGrid
                title="Automation"
                highlight="Features"
                subtitle="Powerful automation capabilities to streamline your business operations."
                benefits={benefits}
            />

            <IntegrationsSection />

            <ProductCTA
                title="Start Automating"
                highlight="Today"
                description="Create your first automation in minutes. No coding required."
                primaryCTA={{ text: "Get Started Free", href: "/docs/automation" }}
                secondaryCTA={{ text: "View Documentation", href: "/docs" }}
            />
        </>
    )
}
