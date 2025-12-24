import React from 'react';
import { Mail } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4 text-white">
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
                            <span className="text-xl font-bold">Tazalyk</span>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed mb-6">
                            Делаем города Казахстана чище и лучше вместе с вами. Присоединяйтесь к нам!
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Навигация</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#how-it-works" className="hover:text-primary-400 transition-colors">Как это работает</a></li>
                            <li><a href="#features" className="hover:text-primary-400 transition-colors">Преимущества</a></li>
                            <li><a href="#why-us" className="hover:text-primary-400 transition-colors">О нас</a></li>
                            <li><a href="#download" className="hover:text-primary-400 transition-colors">Скачать</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Документы</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Политика конфиденциальности</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Пользовательское соглашение</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Лицензионное соглашение</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-4">Контакты</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <Mail size={18} className="text-primary-500 shrink-0 mt-0.5" />
                                <span>support@tazalyk.kz</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="w-full">
                                    <p className="text-slate-500 text-xs mb-1">Разработано для</p>
                                    <p>Городов и жителей Казахстана</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                    <p>© 2026 Tazalyk. Все права защищены.</p>
                    <div className="flex gap-6 mt-4 md:mt-0 items-center">
                        <a href="#" className="hover:text-white transition-colors">Служба поддержки</a>
                        <div className="w-1 h-1 bg-slate-700 rounded-full"></div>
                        <div>
                            Разработчик: <a href="https://aibek-32f39.web.app/" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 font-medium transition-colors">Aibek.dev</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
