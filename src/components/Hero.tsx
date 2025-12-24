import React from 'react';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
    return (
        <section className="pt-32 pb-20 md:pt-40 md:pb-32 px-4 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-50 -z-10 rounded-bl-[100px] hidden md:block" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-50 rounded-full blur-3xl -z-10 opacity-60" />

            <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="inline-block px-4 py-1.5 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-6">
                        Сделаем город лучше
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] mb-6">
                        Вместе к <span className="text-primary-600">чистому</span> городу
                    </h1>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                        Tazalyk — это простое приложение для жителей Казахстана. Сообщайте о проблемах, отслеживайте их решение и делайте свой город комфортнее.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex items-center justify-center gap-3 bg-slate-900 text-white px-6 py-3.5 rounded-xl hover:bg-slate-800 transition-all hover:scale-[1.02]">
                            <Download size={20} />
                            <div className="text-left">
                                <div className="text-[10px] uppercase opacity-80 leading-none">Скачать в</div>
                                <div className="font-bold leading-none mt-1">App Store</div>
                            </div>
                        </button>
                        <button className="flex items-center justify-center gap-3 bg-slate-900 text-white px-6 py-3.5 rounded-xl hover:bg-slate-800 transition-all hover:scale-[1.02]">
                            <Download size={20} />
                            <div className="text-left">
                                <div className="text-[10px] uppercase opacity-80 leading-none">Скачать в</div>
                                <div className="font-bold leading-none mt-1">Google Play</div>
                            </div>
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="relative z-10 bg-white rounded-[2.5rem] shadow-2xl border-8 border-slate-900 mx-auto max-w-[300px] overflow-hidden">
                        {/* Mockup screen */}
                        <div className="h-[600px] bg-white flex flex-col">
                            {/* Header */}
                            <div className="px-5 py-4 flex justify-between items-center border-b border-gray-100">
                                <div className="font-bold text-lg">Заявки</div>
                                <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                                    <img src="https://img.freepik.com/free-vector/blond-man-with-eyeglasses-icon-isolated_24911-100831.jpg?semt=ais_hybrid&w=740&q=80" alt="Profile" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            {/* Content */}
                            <div className="p-4 space-y-4 bg-gray-50 flex-1">
                                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-md font-medium">В работе</span>
                                        <span className="text-xs text-gray-400">10:42</span>
                                    </div>
                                    <div className="font-medium text-slate-800 mb-1">Сломанная скамейка</div>
                                    <p className="text-sm text-gray-500 mb-3">ул. Абая 45, парк</p>
                                    <div className="h-32 bg-gray-200 rounded-lg w-full overflow-hidden">
                                        <img src="https://biwork.ru/picture/70596/840x.jpg" alt="Broken bench" className="w-full h-full object-cover" />
                                    </div>
                                </div>

                                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="bg-green-100 text-green-600 text-xs px-2 py-1 rounded-md font-medium">Решено</span>
                                        <span className="text-xs text-gray-400">Вчера</span>
                                    </div>
                                    <div className="font-medium text-slate-800 mb-1">Мусор на тротуаре</div>
                                    <p className="text-sm text-gray-500 mb-3">пр. Достык 120</p>
                                    <div className="h-32 bg-gray-200 rounded-lg w-full overflow-hidden">
                                        <img src="https://img.freepik.com/premium-photo/garbage-footpath-against-wall_1048944-22633792.jpg" alt="Garbage" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                            {/* FAB */}
                            <div className="absolute bottom-6 right-6 w-14 h-14 bg-primary-600 rounded-full flex items-center justify-center shadow-lg shadow-primary-500/30 text-white text-2xl">
                                +
                            </div>
                        </div>
                    </div>

                    {/* Decorative elements behind phone */}
                    <div className="absolute top-20 -right-8 w-24 h-24 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                    <div className="absolute top-20 -left-8 w-24 h-24 bg-primary-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                    <div className="absolute -bottom-8 left-20 w-24 h-24 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
