import React from 'react';
import { Download, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const CallToAction: React.FC = () => {
    return (
        <section id="download" className="py-24 bg-primary-600 text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] hover:opacity-20 transition-opacity duration-700"></div>

            <div className="container mx-auto px-4 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="flex justify-center mb-8">
                        <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Star key={i} className="text-yellow-400 fill-current" size={24} />
                            ))}
                        </div>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">
                        Готовы сделать свой город лучше?
                    </h2>
                    <p className="text-primary-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                        Присоединяйтесь к тысячам неравнодушных жителей. Скачайте Tazalyk прямо сейчас и начните менять мир вокруг себя.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="flex items-center justify-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-xl hover:bg-slate-100 transition-all font-bold shadow-lg shadow-primary-900/20 hover:shadow-xl hover:-translate-y-1">
                            <Download size={24} />
                            <span>Скачать в App Store</span>
                        </button>
                        <button className="flex items-center justify-center gap-3 bg-primary-700 text-white px-8 py-4 rounded-xl hover:bg-primary-800 transition-all font-bold shadow-lg shadow-primary-900/20 hover:shadow-xl hover:-translate-y-1 border border-primary-500">
                            <Download size={24} />
                            <span>Скачать в Google Play</span>
                        </button>
                    </div>

                    <p className="mt-8 text-sm text-primary-200">
                        Доступно бесплатно для iOS и Android
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default CallToAction;
