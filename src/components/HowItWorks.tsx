import React from 'react';
import { Camera, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const StepCard = ({ icon: Icon, title, description, step, delay }: { icon: any, title: string, description: string, step: number, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.5 }}
        className="flex flex-col items-center text-center p-6"
    >
        <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mb-6 relative z-10">
            <Icon className="text-primary-600" size={32} />
            <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent-500 text-white rounded-full flex items-center justify-center font-bold border-4 border-slate-50">
                {step}
            </div>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed max-w-xs">{description}</p>
    </motion.div>
);

const HowItWorks: React.FC = () => {
    return (
        <section id="how-it-works" className="py-24 bg-slate-50 relative overflow-hidden">
            {/* Connecting line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary-200 to-transparent hidden md:block -translate-y-8" />

            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Как это работает?</h2>
                    <p className="text-slate-600 text-lg">Всего три простых шага, чтобы сделать город лучше</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative z-10">
                    <StepCard
                        step={1}
                        icon={Camera}
                        title="Сделайте фото"
                        description="Заметили мусор, яму на дороге или сломанную скамейку? Просто сфотографируйте проблему."
                        delay={0.1}
                    />
                    <StepCard
                        step={2}
                        icon={Send}
                        title="Отправьте заявку"
                        description="Укажите местоположение и краткое описание. Заявка мгновенно отправится ответственным службам."
                        delay={0.3}
                    />
                    <StepCard
                        step={3}
                        icon={CheckCircle2}
                        title="Проблема решена"
                        description="Следите за статусом в реальном времени. Городские службы устранят проблему и пришлют отчет."
                        delay={0.5}
                    />
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
