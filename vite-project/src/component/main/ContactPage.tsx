function ContactPage() {
    return (
        <div className="min-h-screen bg-base-200">
            {/* Header */}
            <div className="bg-base-100 border-b border-base-300 py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <p className="text-primary font-semibold text-sm mb-2 uppercase tracking-widest">Écrivez-nous</p>
                    <h1 className="text-4xl md:text-5xl font-bold text-base-content mb-3">📩 Contactez-nous</h1>
                    <p className="text-base-content/50 text-lg">Une question sur une recette ? On vous répond !</p>
                </div>
            </div>

            {/* Content */}
            <div className="py-14 px-6">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">

                    {/* Info */}
                    <div className="flex flex-col gap-8">
                        <div>
                            <h2 className="text-2xl font-bold text-base-content mb-3">On adore vos retours !</h2>
                            <p className="text-base-content/55 leading-relaxed">
                                Que ce soit pour partager une recette, signaler une erreur ou juste dire bonjour,
                                n'hésitez pas à nous écrire.
                            </p>
                        </div>
                        <div className="flex flex-col gap-3">
                            {[
                                { icon: "📧", label: "Email", value: "contact@lagourmande.fr" },
                                { icon: "📍", label: "Adresse", value: "12 rue des Saveurs, Paris" },
                                { icon: "🕐", label: "Horaires", value: "Lun–Ven, 9h–18h" },
                            ].map(({ icon, label, value }) => (
                                <div key={label} className="flex items-center gap-4 bg-base-100 rounded-xl p-4 border border-base-300 hover:border-primary/40 hover:shadow-md transition-all duration-200 group">
                                    <div className="w-11 h-11 flex items-center justify-center bg-primary/10 rounded-xl text-2xl shrink-0 group-hover:bg-primary/20 transition-colors duration-200">
                                        {icon}
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-base-content/40 uppercase tracking-wider mb-0.5">{label}</p>
                                        <p className="text-sm font-semibold text-base-content">{value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-base-100 rounded-2xl border border-base-300 shadow-sm p-8 flex flex-col gap-5">
                        <div className="form-control gap-1.5">
                            <label className="text-sm font-semibold text-base-content/70">Nom</label>
                            <input
                                type="text"
                                placeholder="Votre nom"
                                className="input input-bordered bg-base-200 border-base-300 focus:border-primary focus:outline-none transition-colors duration-200 rounded-xl"
                            />
                        </div>
                        <div className="form-control gap-1.5">
                            <label className="text-sm font-semibold text-base-content/70">Email</label>
                            <input
                                type="email"
                                placeholder="email@email.com"
                                className="input input-bordered bg-base-200 border-base-300 focus:border-primary focus:outline-none transition-colors duration-200 rounded-xl"
                            />
                        </div>
                        <div className="form-control gap-1.5">
                            <label className="text-sm font-semibold text-base-content/70">Message</label>
                            <textarea
                                className="textarea textarea-bordered bg-base-200 border-base-300 focus:border-primary focus:outline-none transition-colors duration-200 resize-none h-36 rounded-xl"
                                placeholder="Votre message..."
                            ></textarea>
                        </div>
                        <button className="btn btn-primary rounded-xl w-full shadow-md shadow-primary/20 hover:shadow-primary/35 hover:-translate-y-0.5 transition-all duration-200">
                            Envoyer le message ✉️
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default ContactPage;
