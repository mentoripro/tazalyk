import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-primary-100">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
                    <div className="w-8 h-8 bg-gradient-to-tr from-primary-500 to-accent-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="w-5 h-5"
                        >
                            <path d="M7 17a5.001 5.001 0 0 1 9.999 0" />
                            <path d="M12 2v13" />
                            <path d="m9 13 3-3 3 3" />
                        </svg>
                    </div>
                    <span className="text-xl font-bold text-slate-800">Tazalyk</span>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex gap-8">
                    <button onClick={() => scrollToSection('how-it-works')} className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Как это работает</button>
                    <button onClick={() => scrollToSection('features')} className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Преимущества</button>
                    <button onClick={() => scrollToSection('why-us')} className="text-slate-600 hover:text-primary-600 font-medium transition-colors">О нас</button>
                </nav>

                <button
                    onClick={() => scrollToSection('download')}
                    className="hidden md:block bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-full font-medium transition-colors"
                >
                    Скачать
                </button>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-slate-600"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X /> : <Menu />}
                </button>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="absolute top-16 left-0 right-0 bg-white border-b border-slate-100 shadow-lg p-4 md:hidden flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
                        <button onClick={() => scrollToSection('how-it-works')} className="text-left py-2 text-slate-600 font-medium border-b border-slate-50">Как это работает</button>
                        <button onClick={() => scrollToSection('features')} className="text-left py-2 text-slate-600 font-medium border-b border-slate-50">Преимущества</button>
                        <button onClick={() => scrollToSection('why-us')} className="text-left py-2 text-slate-600 font-medium border-b border-slate-50">О нас</button>
                        <button
                            onClick={() => scrollToSection('download')}
                            className="bg-primary-600 text-white py-3 rounded-xl font-medium text-center mt-2"
                        >
                            Скачать
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
