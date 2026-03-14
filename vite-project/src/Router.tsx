import {BrowserRouter, Link, Route, Routes, useLocation} from "react-router-dom"
import Home from "./component/Home.tsx"
import {JSX} from "react";
import RecettePage from "./component/main/RecettePage.tsx";
import ContactPage from "./component/main/ContactPage.tsx";
import RecipeDetail from "./component/main/RecipeDetail.tsx";

function Navbar() {
    const location = useLocation()
    const isActive = (path: string) => location.pathname === path

    return (
        <nav className="navbar bg-base-100/80 backdrop-blur-md border-b border-base-300 px-4 md:px-8 sticky top-0 z-50 h-16 shadow-sm">
            <div className="navbar-start">
                <Link to="/" className="flex items-center gap-2.5 font-bold text-lg text-base-content hover:text-primary transition-colors duration-200">
                    <span className="text-2xl">🍴</span>
                    <span className="hidden sm:inline tracking-tight">La Table Gourmande</span>
                </Link>
            </div>
            <div className="navbar-end flex items-center gap-1">
                <Link
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/') ? 'bg-primary text-primary-content' : 'text-base-content/70 hover:text-base-content hover:bg-base-200'}`}
                    to="/"
                >Accueil</Link>
                <Link
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/recipe') ? 'bg-primary text-primary-content' : 'text-base-content/70 hover:text-base-content hover:bg-base-200'}`}
                    to="/recipe"
                >Recettes</Link>
                <Link
                    className={`ml-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/contact') ? 'bg-secondary text-secondary-content' : 'bg-primary text-primary-content hover:bg-secondary'}`}
                    to="/contact"
                >Contact</Link>
            </div>
        </nav>
    )
}

function AppLayout() {
    return (
        <div className="min-h-screen bg-base-200">
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/recipe" element={<RecettePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/recipe/:id" element={<RecipeDetail />} />
            </Routes>
        </div>
    )
}

const Router = (): JSX.Element => {
    return (
        <BrowserRouter>
            <AppLayout />
        </BrowserRouter>
    )
}

export default Router
