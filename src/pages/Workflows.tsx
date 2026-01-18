import { motion } from "framer-motion"
import { GitBranch, Users, History, Lock, CheckSquare, ArrowRight, Circle, ArrowDown } from "lucide-react"
import { ProductHero } from "@/components/products/ProductHero"
import { BenefitsGrid } from "@/components/products/BenefitsGrid"
import { ProductCTA } from "@/components/products/ProductCTA"
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/shared/AnimatedSection"
import { cn } from "@/lib/utils"

const benefits = [
    {
        icon: Users,
        title: "Team Collaboration",
        description: "Work together on workflows with role-based access and real-time updates.",
    },
    {
        icon: History,
        title: "Version Control",
        description: "Track changes, roll back to previous versions, and audit all modifications.",
    },
    {
        icon: Lock,
        title: "Access Control",
        description: "Define who can view, edit, or execute each workflow with granular permissions.",
    },
    {
        icon: CheckSquare,
        title: "Task Management",
        description: "Assign tasks, set deadlines, and track progress through each workflow stage.",
    },
]

// Workflow Builder Visual
function WorkflowBuilderVisual() {
    const nodes = [
        { id: 1, label: "Start", type: "start", x: 50, y: 20 },
        { id: 2, label: "Review Request", type: "task", x: 50, y: 35 },
        { id: 3, label: "Approved?", type: "decision", x: 50, y: 50 },
        { id: 4, label: "Process", type: "task", x: 25, y: 65 },
        { id: 5, label: "Reject", type: "task", x: 75, y: 65 },
        { id: 6, label: "Complete", type: "end", x: 50, y: 80 },
    ]

    return (
        <div className="relative">
            <div className="glass-card p-6 rounded-2xl">
                {/* Toolbar */}
                <div className="flex items-center gap-2 mb-4 p-2 bg-card/50 rounded-lg border border-border">
                    <div className="w-8 h-8 rounded bg-emerald-500/20 flex items-center justify-center">
                        <Circle className="w-4 h-4 text-emerald-500" />
                    </div>
                    <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center">
                        <CheckSquare className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="w-8 h-8 rounded bg-amber-500/20 flex items-center justify-center">
                        <GitBranch className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="w-8 h-8 rounded bg-red-500/20 flex items-center justify-center">
                        <Circle className="w-4 h-4 text-red-500" />
                    </div>
                    <div className="flex-1" />
                    <div className="text-xs text-muted-foreground">Drag to add</div>
                </div>

                {/* Workflow Canvas */}
                <div className="relative h-[280px] bg-card/30 rounded-lg border border-border overflow-hidden">
                    <div className="absolute inset-0 bg-dots" />

                    {/* Nodes */}
                    {nodes.map((node, index) => (
                        <motion.div
                            key={node.id}
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className={cn(
                                "absolute transform -translate-x-1/2 -translate-y-1/2",
                            )}
                            style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        >
                            {node.type === "start" && (
                                <div className="w-16 h-8 rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center">
                                    <span className="text-xs font-medium text-emerald-500">{node.label}</span>
                                </div>
                            )}
                            {node.type === "end" && (
                                <div className="w-16 h-8 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center">
                                    <span className="text-xs font-medium text-red-500">{node.label}</span>
                                </div>
                            )}
                            {node.type === "task" && (
                                <div className="px-3 py-2 rounded-lg bg-blue-500/20 border-2 border-blue-500 flex items-center justify-center">
                                    <span className="text-xs font-medium text-blue-400">{node.label}</span>
                                </div>
                            )}
                            {node.type === "decision" && (
                                <div className="w-20 h-10 bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center" style={{ transform: "rotate(45deg)" }}>
                                    <span className="text-xs font-medium text-amber-500" style={{ transform: "rotate(-45deg)" }}>{node.label}</span>
                                </div>
                            )}
                        </motion.div>
                    ))}

                    {/* Connections - simplified visual */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none">
                        <motion.path
                            d="M 100 50 L 100 85"
                            stroke="hsl(var(--border))"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                        />
                        <motion.path
                            d="M 100 105 L 100 130"
                            stroke="hsl(var(--border))"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ delay: 0.7, duration: 0.5 }}
                        />
                    </svg>
                </div>

                {/* Status */}
                <div className="mt-4 flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        <span>Saved</span>
                    </div>
                    <div className="text-muted-foreground">6 nodes • 5 connections</div>
                </div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-3xl blur-2xl -z-10" />
        </div>
    )
}

// Use Cases Section
function UseCasesSection() {
    const useCases = [
        {
            title: "Employee Onboarding",
            description: "Automate new hire setup with equipment requests, account creation, and training assignments.",
            steps: ["HR submits request", "IT provisions accounts", "Manager assigns tasks", "Training scheduled"],
        },
        {
            title: "Approval Workflows",
            description: "Route documents through multi-level approvals with automatic escalation and notifications.",
            steps: ["Submit request", "Manager review", "Finance approval", "Final sign-off"],
        },
        {
            title: "Support Tickets",
            description: "Triage and route customer issues to the right team with SLA tracking and escalation.",
            steps: ["Ticket created", "Auto-categorize", "Assign to agent", "Resolution tracking"],
        },
    ]

    return (
        <section className="py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Built for{" "}
                        <span className="text-gradient-blue-purple">Every Team</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        From HR to Finance to Operations, our workflow builder adapts to your needs.
                    </p>
                </AnimatedSection>

                <StaggerContainer className="grid md:grid-cols-3 gap-6">
                    {useCases.map((useCase, index) => (
                        <StaggerItem key={index}>
                            <div className="p-6 rounded-2xl bg-card border border-border h-full hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 group">
                                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                                    {useCase.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mb-4">
                                    {useCase.description}
                                </p>
                                <div className="space-y-2">
                                    {useCase.steps.map((step, stepIndex) => (
                                        <div key={stepIndex} className="flex items-center gap-2 text-sm">
                                            <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium text-primary">
                                                {stepIndex + 1}
                                            </div>
                                            <span className="text-muted-foreground">{step}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </section>
    )
}

export default function Workflows() {
    return (
        <>
            <ProductHero
                title="Visual"
                highlight="Workflow Builder"
                description="Design, automate, and manage complex business processes with our intuitive drag-and-drop workflow builder. No coding required."
                icon={GitBranch}
                gradient="from-emerald-500 to-teal-500"
                primaryCTA={{ text: "Build Your First Workflow", href: "/docs/workflows" }}
                secondaryCTA={{ text: "View Templates", href: "/docs/templates" }}
                visual={<WorkflowBuilderVisual />}
            />

            <BenefitsGrid
                title="Workflow"
                highlight="Features"
                subtitle="Everything you need to design and manage enterprise workflows."
                benefits={benefits}
            />

            <UseCasesSection />

            <ProductCTA
                title="Start Building"
                highlight="Workflows Today"
                description="Create your first workflow in minutes with our intuitive builder."
                primaryCTA={{ text: "Get Started Free", href: "/docs/workflows" }}
                secondaryCTA={{ text: "Contact Sales", href: "/contact" }}
            />
        </>
    )
}
