import { motion } from "framer-motion"
import { BarChart3, TrendingUp, PieChart, Activity, Download, Share2, Brain, Layers } from "lucide-react"
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RechartsPie, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { ProductHero } from "@/components/products/ProductHero"
import { BenefitsGrid } from "@/components/products/BenefitsGrid"
import { ProductCTA } from "@/components/products/ProductCTA"
import { AnimatedSection } from "@/components/shared/AnimatedSection"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

const benefits = [
    {
        icon: TrendingUp,
        title: "Real-time Analytics",
        description: "Monitor your metrics in real-time with live-updating dashboards.",
    },
    {
        icon: Layers,
        title: "Custom Dashboards",
        description: "Build personalized dashboards with drag-and-drop widgets.",
    },
    {
        icon: Download,
        title: "Export & Share",
        description: "Export reports to PDF, Excel, or share live dashboards with your team.",
    },
    {
        icon: Brain,
        title: "AI Insights",
        description: "Get intelligent insights and anomaly detection powered by machine learning.",
    },
]

// Mock data for charts
const lineData = [
    { name: "Jan", value: 4000, prev: 2400 },
    { name: "Feb", value: 3000, prev: 2210 },
    { name: "Mar", value: 5000, prev: 2290 },
    { name: "Apr", value: 4780, prev: 2000 },
    { name: "May", value: 5890, prev: 2181 },
    { name: "Jun", value: 6390, prev: 2500 },
    { name: "Jul", value: 7490, prev: 3100 },
]

const barData = [
    { name: "Mon", sales: 120, orders: 85 },
    { name: "Tue", sales: 150, orders: 102 },
    { name: "Wed", sales: 180, orders: 125 },
    { name: "Thu", sales: 140, orders: 92 },
    { name: "Fri", sales: 220, orders: 148 },
    { name: "Sat", sales: 280, orders: 195 },
    { name: "Sun", sales: 190, orders: 130 },
]

const pieData = [
    { name: "Direct", value: 400, color: "#6366f1" },
    { name: "Organic", value: 300, color: "#a855f7" },
    { name: "Referral", value: 200, color: "#ec4899" },
    { name: "Social", value: 150, color: "#14b8a6" },
]

const kpiData = [
    { title: "Total Revenue", value: "$124,592", change: "+12.5%", positive: true },
    { title: "Active Users", value: "8,429", change: "+8.2%", positive: true },
    { title: "Conversion Rate", value: "3.42%", change: "-0.4%", positive: false },
    { title: "Avg. Session", value: "4m 23s", change: "+15.3%", positive: true },
]

// Mock Dashboard Component
function AnalyticsDashboard() {
    return (
        <div className="relative">
            <div className="glass-card p-4 rounded-2xl overflow-hidden">
                {/* KPI Cards */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                    {kpiData.map((kpi, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-card/50 rounded-lg p-3 border border-border"
                        >
                            <div className="text-xs text-muted-foreground mb-1">{kpi.title}</div>
                            <div className="text-lg font-bold text-foreground">{kpi.value}</div>
                            <div className={cn(
                                "text-xs font-medium",
                                kpi.positive ? "text-emerald-500" : "text-red-500"
                            )}>
                                {kpi.change}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Mini Area Chart */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-card/50 rounded-lg p-3 border border-border h-[180px]"
                >
                    <div className="text-xs text-muted-foreground mb-2">Revenue Trend</div>
                    <ResponsiveContainer width="100%" height="85%">
                        <AreaChart data={lineData}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#6366f1"
                                strokeWidth={2}
                                fill="url(#colorValue)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </motion.div>
            </div>

            {/* Decorative glow */}
            <div className="absolute -inset-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl -z-10" />
        </div>
    )
}

// Full Dashboard Section
function DashboardShowcase() {
    return (
        <section className="py-24 lg:py-32">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <AnimatedSection className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
                        Powerful{" "}
                        <span className="text-gradient-blue-purple">Visualizations</span>
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Create stunning dashboards with our extensive chart library and customization options.
                    </p>
                </AnimatedSection>

                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Line/Area Chart */}
                    <AnimatedSection delay={0.1} className="lg:col-span-2">
                        <Card variant="glass" className="h-full">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5 text-primary" />
                                    Revenue Overview
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[300px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={lineData}>
                                            <defs>
                                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                                </linearGradient>
                                                <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--card))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="value"
                                                stroke="#6366f1"
                                                strokeWidth={2}
                                                fill="url(#colorRevenue)"
                                                name="This Year"
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="prev"
                                                stroke="#a855f7"
                                                strokeWidth={2}
                                                fill="url(#colorPrev)"
                                                name="Last Year"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </AnimatedSection>

                    {/* Pie Chart */}
                    <AnimatedSection delay={0.2}>
                        <Card variant="glass" className="h-full">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <PieChart className="w-5 h-5 text-primary" />
                                    Traffic Sources
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[300px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RechartsPie>
                                            <Pie
                                                data={pieData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={100}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--card))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Legend />
                                        </RechartsPie>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </AnimatedSection>

                    {/* Bar Chart */}
                    <AnimatedSection delay={0.3} className="lg:col-span-2">
                        <Card variant="glass">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5 text-primary" />
                                    Weekly Performance
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[250px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={barData}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--card))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Bar dataKey="sales" fill="#6366f1" radius={[4, 4, 0, 0]} name="Sales" />
                                            <Bar dataKey="orders" fill="#a855f7" radius={[4, 4, 0, 0]} name="Orders" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </AnimatedSection>

                    {/* KPI Metrics */}
                    <AnimatedSection delay={0.4}>
                        <div className="grid gap-4 h-full">
                            {kpiData.slice(0, 2).map((kpi, index) => (
                                <Card key={index} variant="glass" className="p-4">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <div className="text-sm text-muted-foreground">{kpi.title}</div>
                                            <div className="text-2xl font-bold text-foreground mt-1">{kpi.value}</div>
                                        </div>
                                        <div className={cn(
                                            "px-3 py-1 rounded-full text-sm font-medium",
                                            kpi.positive
                                                ? "bg-emerald-500/10 text-emerald-500"
                                                : "bg-red-500/10 text-red-500"
                                        )}>
                                            {kpi.change}
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}

export default function AnalyticsPro() {
    return (
        <>
            <ProductHero
                title="Data Intelligence,"
                highlight="Visualized"
                description="Transform raw data into actionable insights with our powerful analytics platform. Build custom dashboards, track KPIs, and make data-driven decisions."
                icon={BarChart3}
                gradient="from-purple-500 to-pink-500"
                primaryCTA={{ text: "Start Analyzing", href: "/docs/analytics-pro" }}
                secondaryCTA={{ text: "View Demo", href: "/docs/api/analytics" }}
                visual={<AnalyticsDashboard />}
            />

            <DashboardShowcase />

            <BenefitsGrid
                title="Analytics"
                highlight="Features"
                subtitle="Everything you need to understand your data and make smarter decisions."
                benefits={benefits}
            />

            <ProductCTA
                title="Start Analyzing"
                highlight="Your Data Today"
                description="Connect your data sources and build your first dashboard in minutes."
                primaryCTA={{ text: "Get Started Free", href: "/docs/analytics-pro" }}
                secondaryCTA={{ text: "Schedule Demo", href: "/contact" }}
            />
        </>
    )
}
