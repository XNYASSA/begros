import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { useLanguage } from '@/i18n/LanguageContext';

export function ServiceModal({ service, isOpen, onClose }) {
    const { t } = useLanguage();
    const modal = t('services.modal');
    const details = modal.details[(service?.id ?? 1) - 1] || modal.details[0];

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/50 z-40"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    >
                        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            {/* Header */}
                            <div className="sticky top-0 bg-gradient-to-r from-begros-darkblue to-begros-blue text-white p-8 flex justify-between items-start">
                                <div>
                                    <h2 className="text-3xl font-bold mb-2">{details.fullTitle}</h2>
                                    <p className="text-begros-lightblue text-sm">{service?.title}</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="ml-4 p-2 hover:bg-white/20 rounded-lg transition"
                                    aria-label={modal.close}
                                >
                                    <X size={24} className="text-white" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-8 space-y-8">
                                {/* Description */}
                                <div>
                                    <h3 className="text-xl font-semibold text-begros-darkblue mb-3">
                                        {modal.overview}
                                    </h3>
                                    <p className="text-gray-700 leading-relaxed">
                                        {details.description}
                                    </p>
                                </div>

                                {/* Features */}
                                <div>
                                    <h3 className="text-xl font-semibold text-begros-darkblue mb-4">
                                        {modal.includes}
                                    </h3>
                                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {details.features.map((feature, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <span className="text-begros-orange font-bold mt-1">✓</span>
                                                <span className="text-gray-700">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Benefits */}
                                <div className="bg-begros-orange/10 border-l-4 border-begros-orange p-6 rounded-lg">
                                    <h3 className="text-lg font-semibold text-begros-darkblue mb-2">
                                        {modal.keyBenefits}
                                    </h3>
                                    <p className="text-gray-700">
                                        {details.benefits}
                                    </p>
                                </div>

                                {/* CTA */}
                                <div className="pt-4 border-t border-gray-200">
                                    <MagneticButton distance={0.5}>
                                        <button className="w-full bg-begros-orange hover:bg-orange-600 text-white py-3 rounded-full font-semibold transition duration-300">
                                            {modal.ctaContact}
                                        </button>
                                    </MagneticButton>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
