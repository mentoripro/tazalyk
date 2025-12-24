import React from 'react';
import { ShieldCheck, Zap, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const FeatureItem = ({ icon: Icon, title, description, color }: { icon: any, title: string, description: string, color: string }) => (
    <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex gap-4"
    >
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
            <Icon size={24} className="text-white" />
        </div>
        <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-slate-600 leading-relaxed">{description}</p>
        </div>
    </motion.div>
);

const WhyUs: React.FC = () => {
    return (
        <section id="why-us" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-accent-200 to-primary-200 rounded-3xl transform rotate-6 scale-95 opacity-50 blur-lg"></div>
                        <img
                            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Group of people cleaning park"
                            className="relative rounded-3xl shadow-2xl z-10 w-full h-[400px] object-cover"
                        />
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-[200px]">
                            <div className="text-4xl font-extrabold text-primary-600 mb-1">15k+</div>
                            <div className="text-sm text-slate-500 font-medium">Решенных проблем за последний месяц</div>
                        </div>
                    </div>

                    <div className="order-1 md:order-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">
                                Почему выбирают <span className="text-primary-600">Tazalyk</span>?
                            </h2>
                            <p className="text-slate-600 text-lg mb-8">
                                Мы создаем экосистему, где каждый житель может влиять на качество жизни в своем городе.
                            </p>
                        </motion.div>

                        <div className="space-y-8">
                            <FeatureItem
                                icon={ShieldCheck}
                                title="Чище города"
                                description="Система помогает выявлять и устранять проблемы быстрее, делая города уютнее и безопаснее."
                                color="bg-primary-500"
                            />
                            <FeatureItem
                                icon={Zap}
                                title="Быстрое реагирование"
                                description="Прямая связь с коммунальными службами исключает бюрократию и ускоряет процесс."
                                color="bg-accent-500"
                            />
                            <FeatureItem
                                icon={Users}
                                title="Вовлечённость жителей"
                                description="Каждый пользователь вносит реальный вклад в развитие своего района и города."
                                color="bg-orange-400"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
