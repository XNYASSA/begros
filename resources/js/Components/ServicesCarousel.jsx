import { motion } from 'framer-motion';
import { GlowCard } from '@/Components/GlowCard';
import { ServiceModal } from '@/Components/ServiceModal';
import { MagneticButton } from '@/Components/MagneticButton';
import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const SERVICE_META = [
    { image: '/images/reservation.jpg', glowColor: 'orange' },
    { image: '/images/assistance_passager.jpg', glowColor: 'blue' },
    { image: '/images/recharge_carburant.jpg', glowColor: 'green' },
    { image: '/images/permis.jpg', glowColor: 'red' },
];

export function ServicesCarousel() {
    const { t } = useLanguage();
    const [selectedService, setSelectedService] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const services = t('services.items').map((item, index) => ({
        id: index + 1,
        title: item.title,
        description: item.description,
        image: SERVICE_META[index].image,
        glowColor: SERVICE_META[index].glowColor,
    }));

    const openModal = (service) => {
        setSelectedService(service);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedService(null), 300);
    };

    return (
        <>
            <div className="relative w-full bg-gray-50 py-20">
                {/* Services Grid - Static */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service) => (
                            <motion.div
                                key={service.id}
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.3 }}
                                onClick={() => openModal(service)}
                                className="cursor-pointer"
                            >
                                <GlowCard
                                    glowColor={service.glowColor}
                                    width={280}
                                    height={380}
                                    customSize={true}
                                >
                                    {/* Card Content */}
                                    <div className="absolute inset-0 p-6 flex flex-col items-center justify-between rounded-2xl pointer-events-none">
                                        {/* Background Image - Clean and Sharp */}
                                        <div
                                            className="absolute inset-0 rounded-2xl"
                                            style={{
                                                backgroundImage: `url(${service.image})`,
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center',
                                            }}
                                        />

                                        {/* Text Content with shadow for readability */}
                                        <div className="relative z-10 text-center mt-8">
                                            <h3 className="text-xl font-bold text-white mb-2 drop-shadow-lg">
                                                {service.title}
                                            </h3>
                                        </div>

                                        <div className="relative z-10 text-center mb-6">
                                            <p className="text-sm text-white leading-relaxed drop-shadow-md">
                                                {service.description}
                                            </p>
                                        </div>

                                        {/* Action Button */}
                                        <MagneticButton distance={0.5}>
                                            <motion.button
                                                className="relative z-20 bg-begros-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition duration-300 text-sm pointer-events-auto"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    openModal(service);
                                                }}
                                            >
                                                {t('services.details')}
                                            </motion.button>
                                        </MagneticButton>
                                    </div>
                                </GlowCard>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Info Text */}
                <div className="text-center mt-12 text-gray-600">
                    <p className="text-sm">
                        {t('services.hint')}
                    </p>
                </div>
            </div>

            {/* Service Modal */}
            <ServiceModal
                service={selectedService}
                isOpen={isModalOpen}
                onClose={closeModal}
            />
        </>
    );
}
