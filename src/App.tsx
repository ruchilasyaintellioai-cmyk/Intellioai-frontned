import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "@/components/theme/ThemeProvider"
import { Layout } from "@/components/layout/Layout"
import Home from "@/pages/Home"
import DocxTool from "@/pages/DocxTool"
import AnalyticsPro from "@/pages/AnalyticsPro"
import Automation from "@/pages/Automation"
import Workflows from "@/pages/Workflows"
import "@/styles/globals.css"

function App() {
    return (
        <ThemeProvider defaultTheme="dark">
            <BrowserRouter>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/docx-tool" element={<DocxTool />} />
                        <Route path="/analytics-pro" element={<AnalyticsPro />} />
                        <Route path="/automation" element={<Automation />} />
                        <Route path="/workflows" element={<Workflows />} />
                        {/* Fallback routes - redirect to home or show 404 */}
                        <Route path="/docs/*" element={<Home />} />
                        <Route path="/about" element={<Home />} />
                        <Route path="*" element={<Home />} />
                    </Routes>
                </Layout>
            </BrowserRouter>
        </ThemeProvider>
    )
}

export default App
