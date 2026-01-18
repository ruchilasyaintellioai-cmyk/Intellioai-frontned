import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme/ThemeToggle"
import { cn } from "@/lib/utils"

const products = [
    { name: "Docx Tool", href: "/docx-tool", description: "Document automation" },
    { name: "Analytics Pro", href: "/analytics-pro", description: "Data visualization" },
    { name: "Automation", href: "/automation", description: "Workflow automation" },
    { name: "Workflows", href: "/workflows", description: "Process management" },
]

const navLinks = [
    { name: "Products", href: "#", hasDropdown: true },
    { name: "Documentation", href: "/docs" },
    { name: "About", href: "/about" },
]

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isProductsOpen, setIsProductsOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    useEffect(() => {
        setIsMobileMenuOpen(false)
        setIsProductsOpen(false)
    }, [location])

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                isScrolled
                    ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-lg"
                    : "bg-transparent"
            )}
        >
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 lg:h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl group-hover:scale-105 transition-transform">
                            I
                        </div>
                        <span className="text-xl font-bold text-foreground">
                            Intellio<span className="text-primary">AI</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <div key={link.name} className="relative">
                                {link.hasDropdown ? (
                                    <div
                                        className="relative"
                                        onMouseEnter={() => setIsProductsOpen(true)}
                                        onMouseLeave={() => setIsProductsOpen(false)}
                                    >
                                        <button
                                            className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.name}
                                            <ChevronDown className={cn(
                                                "w-4 h-4 transition-transform duration-200",
                                                isProductsOpen && "rotate-180"
                                            )} />
                                        </button>

                                        <AnimatePresence>
                                            {isProductsOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute top-full left-0 mt-2 w-64 p-2 bg-card/95 backdrop-blur-xl border border-border rounded-xl shadow-2xl"
                                                >
                                                    {products.map((product) => (
                                                        <Link
                                                            key={product.name}
                                                            to={product.href}
                                                            className="block px-4 py-3 rounded-lg hover:bg-muted transition-colors group"
                                                        >
                                                            <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                                                                {product.name}
                                                            </div>
                                                            <div className="text-sm text-muted-foreground">
                                                                {product.description}
                                                            </div>
                                                        </Link>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <Link
                                        to={link.href}
                                        className={cn(
                                            "px-4 py-2 text-sm font-medium transition-colors",
                                            location.pathname === link.href
                                                ? "text-primary"
                                                : "text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <Button variant="gradient" size="sm" className="hidden sm:flex">
                            Get Started
                        </Button>

                        {/* Mobile menu button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="lg:hidden"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-4 space-y-4">
                            <div className="space-y-2">
                                <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wider px-2">
                                    Products
                                </div>
                                {products.map((product) => (
                                    <Link
                                        key={product.name}
                                        to={product.href}
                                        className="block px-4 py-2 rounded-lg hover:bg-muted transition-colors"
                                    >
                                        <div className="font-medium text-foreground">{product.name}</div>
                                        <div className="text-sm text-muted-foreground">{product.description}</div>
                                    </Link>
                                ))}
                            </div>

                            <div className="border-t border-border pt-4 space-y-2">
                                <Link
                                    to="/docs"
                                    className="block px-4 py-2 rounded-lg hover:bg-muted transition-colors font-medium"
                                >
                                    Documentation
                                </Link>
                                <Link
                                    to="/about"
                                    className="block px-4 py-2 rounded-lg hover:bg-muted transition-colors font-medium"
                                >
                                    About
                                </Link>
                            </div>

                            <div className="pt-2">
                                <Button variant="gradient" className="w-full">
                                    Get Started
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
