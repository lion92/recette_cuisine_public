import { Link } from "react-router-dom"

export default function Home() {
    return (
        <>
            {/* Hero */}
            <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-base-200">
                {/* Background decorative circles */}
                <div className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full bg-primary/10 blur-3xl pointer-events-none" />
                <div className="absolute bottom-[-80px] left-[-80px] w-[350px] h-[350px] rounded-full bg-accent/10 blur-3xl pointer-events-none" />

                <div className="relative z-10 text-center max-w-3xl mx-auto px-6 py-20">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-primary/20">
                        🌿 Cuisine faite maison
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold text-base-content mb-6 leading-tight tracking-tight">
                        La Table<br />
                        <span className="text-primary">Gourmande</span>
                    </h1>
                    <p className="text-lg text-base-content/60 mb-10 leading-relaxed max-w-xl mx-auto">
                        Découvrez nos recettes savoureuses, faites maison avec amour.
                        De l'entrée au dessert, laissez-vous guider par notre passion.
                    </p>
                    <div className="flex gap-3 justify-center flex-wrap">
                        <Link to="/recipe" className="btn btn-primary px-8 rounded-xl text-base shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-200">
                            Voir les recettes →
                        </Link>
                        <Link to="/contact" className="btn bg-base-100 text-base-content border border-base-300 px-8 rounded-xl text-base hover:bg-base-200 hover:-translate-y-0.5 transition-all duration-200">
                            Nous contacter
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="py-24 px-6 bg-base-100">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold text-base-content mb-3">Pourquoi nous rejoindre ?</h2>
                        <p className="text-base-content/50 text-lg">Tout ce qu'il faut pour cuisiner avec passion</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { icon: "👨‍🍳", title: "Recettes Authentiques", desc: "Des recettes traditionnelles testées et approuvées par nos chefs.", color: "bg-orange-50 text-orange-400" },
                            { icon: "⏱️", title: "Rapide & Facile", desc: "Des étapes claires et simples pour cuisiner en toute sérénité.", color: "bg-amber-50 text-amber-400" },
                            { icon: "🌿", title: "Ingrédients Frais", desc: "Nous privilégions les produits locaux et de saison.", color: "bg-lime-50 text-lime-500" },
                        ].map(({ icon, title, desc, color }) => (
                            <div key={title} className="p-8 rounded-2xl bg-base-200 border border-base-300 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-5 ${color} group-hover:scale-110 transition-transform duration-300`}>
                                    {icon}
                                </div>
                                <h3 className="text-lg font-bold mb-2 text-base-content">{title}</h3>
                                <p className="text-base-content/55 text-sm leading-relaxed">{desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}
