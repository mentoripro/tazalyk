import React from 'react';
import { Smartphone, MapPin, Bell, MessageSquare } from 'lucide-react';

const Features: React.FC = () => {
    const features = [
        {
            icon: Smartphone,
            title: "Легкая отправка",
            description: "Интуитивно понятный интерфейс позволяет создать заявку за пару кликов.",
            bg: "bg-blue-50",
            text: "text-blue-600"
        },
        {
            icon: MapPin,
            title: "Геолокация",
            description: "Автоматическое определение адреса проблемы для точного выезда служб.",
            bg: "bg-green-50",
            text: "text-green-600"
        },
        {
            icon: Bell,
            title: "Уведомления",
            description: "Получайте пуш-уведомления при изменении статуса вашей заявки.",
            bg: "bg-orange-50",
            text: "text-orange-600"
        },
        {
            icon: MessageSquare,
            title: "Обратная связь",
            description: "Оценивайте качество выполненных работ и оставляйте комментарии.",
            bg: "bg-purple-50",
            text: "text-purple-600"
        }
    ];

    return (
        <section id="features" className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Возможности приложения</h2>
                    <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                        Мы продумали каждую деталь, чтобы использование Tazalyk было максимально удобным и эффективным.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all hover:-translate-y-1 group">
                            <div className={`w-14 h-14 rounded-xl ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                <feature.icon className={feature.text} size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                            <p className="text-slate-500 leading-relaxed">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
