import MainLayout from '@/Layouts/MainLayout';
import PremiumHeroSlider from '@/Components/PremiumHeroSlider';
import { ServicesCarousel } from '@/Components/ServicesCarousel';
import { MagneticButton } from '@/Components/MagneticButton';
import { AfricaMapAnimation } from '@/Components/AfricaMapAnimation';
import { CinematicHeroSection } from '@/Components/CinematicHeroSection';
import { TestimonialCarousel } from '@/Components/ui/testimonial';
import { TESTIMONIALS_CAROUSEL_DATA } from '@/Data/testimonialsCarouselData';
import { HOTEL_PARTNERS } from '@/Data/hotelPartners';
import { useLanguage } from '@/i18n/LanguageContext';
import {
    CheckCircle, Download, Send, Users, Globe, Clock, Shield, Phone, Mail, MapPin,
    Car, Compass, Siren, UserCheck, Hotel, BedDouble, FileText,
} from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
    const { t } = useLanguage();

    // ---------------- Contact form ----------------
    const [contactData, setContactData] = useState({
        name: '', email: '', phone: '', subject: '', message: '',
    });

    const handleContactChange = (e) => {
        const { name, value } = e.target;
        setContactData((prev) => ({ ...prev, [name]: value }));
    };

    const handleContactSubmit = async (e) => {
        e.preventDefault();
        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
            const response = await fetch('/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrfToken },
                body: JSON.stringify(contactData),
            });
            const data = await response.json();
            if (data.success) {
                alert('✅ ' + data.message);
                setContactData({ name: '', email: '', phone: '', subject: '', message: '' });
            } else {
                alert('❌ ' + data.message);
            }
        } catch (error) {
            alert('❌ ' + t('hotelBooking.error'));
        }
    };

    // ---------------- Hotel booking form ----------------
    const [hotelData, setHotelData] = useState({
        name: '', email: '', phone: '', destination: '', checkin: '', checkout: '', guests: '1', notes: '',
    });

    const handleHotelChange = (e) => {
        const { name, value } = e.target;
        setHotelData((prev) => ({ ...prev, [name]: value }));
    };

    const handleHotelSubmit = async (e) => {
        e.preventDefault();
        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
            const response = await fetch('/hotel-booking', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrfToken },
                body: JSON.stringify(hotelData),
            });
            const data = await response.json();
            if (data.success) {
                alert('✅ ' + t('hotelBooking.success'));
                setHotelData({ name: '', email: '', phone: '', destination: '', checkin: '', checkout: '', guests: '1', notes: '' });
            } else {
                alert('❌ ' + t('hotelBooking.error'));
            }
        } catch (error) {
            alert('❌ ' + t('hotelBooking.error'));
        }
    };

    // ---------------- Quotation (devis) form ----------------
    const [quoteData, setQuoteData] = useState({
        name: '', email: '', phone: '', company: '', service_type: '', currency: 'EUR', budget: '', special_requests: '',
    });

    const handleQuoteChange = (e) => {
        const { name, value } = e.target;
        setQuoteData((prev) => ({ ...prev, [name]: value }));
    };

    const handleQuoteSubmit = async (e) => {
        e.preventDefault();
        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';
            const response = await fetch('/quotation', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrfToken },
                body: JSON.stringify(quoteData),
            });
            const data = await response.json();
            if (data.success) {
                alert('✅ ' + t('quotation.success'));
                setQuoteData({ name: '', email: '', phone: '', company: '', service_type: '', currency: 'EUR', budget: '', special_requests: '' });
            } else {
                alert('❌ ' + t('quotation.error'));
            }
        } catch (error) {
            alert('❌ ' + t('quotation.error'));
        }
    };

    const whatsappLink = 'https://wa.me/237677988929';

    return (
        <MainLayout>
            {/* ==================== PREMIUM HERO SLIDER ==================== */}
            <PremiumHeroSlider />

            {/* ==================== REASSURANCE BAR ==================== */}
            <section className="bg-begros-blue text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        <div className="flex flex-col items-center">
                            <Clock size={32} className="mb-2 text-begros-lightblue" />
                            <h3 className="font-semibold">{t('reassurance.support')}</h3>
                            <p className="text-sm text-gray-200">{t('reassurance.supportDesc')}</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <Globe size={32} className="mb-2 text-begros-lightblue" />
                            <h3 className="font-semibold">{t('reassurance.cemac')}</h3>
                            <p className="text-sm text-gray-200">{t('reassurance.cemacDesc')}</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <Users size={32} className="mb-2 text-begros-lightblue" />
                            <h3 className="font-semibold">{t('reassurance.team')}</h3>
                            <p className="text-sm text-gray-200">{t('reassurance.teamDesc')}</p>
                        </div>
                        <div className="flex flex-col items-center">
                            <Shield size={32} className="mb-2 text-begros-lightblue" />
                            <h3 className="font-semibold">{t('reassurance.standards')}</h3>
                            <p className="text-sm text-gray-200">{t('reassurance.standardsDesc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== SERVICES CAROUSEL SECTION ==================== */}
            <section id="services" className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                    <div className="text-center">
                        <h2 className="text-4xl font-bold text-begros-darkblue mb-4">{t('services.title')}</h2>
                        <p className="text-lg text-gray-600">{t('services.subtitle')}</p>
                    </div>
                </div>
                <ServicesCarousel />
            </section>

            {/* ==================== CINEMATIC HERO SECTION ==================== */}
            <CinematicHeroSection />

            {/* ==================== HOSTESSES SECTION ==================== */}
            <section id="hostesses" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-begros-darkblue mb-4">{t('hostesses.title')}</h2>
                            <p className="text-lg text-gray-600 mb-8">{t('hostesses.subtitle')}</p>
                            <div className="space-y-6">
                                <div className="flex gap-4 items-start">
                                    <UserCheck size={24} className="text-begros-orange flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-1">{t('hostesses.point1Title')}</h4>
                                        <p className="text-gray-600">{t('hostesses.point1Desc')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <Globe size={24} className="text-begros-orange flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-1">{t('hostesses.point2Title')}</h4>
                                        <p className="text-gray-600">{t('hostesses.point2Desc')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <Clock size={24} className="text-begros-orange flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-1">{t('hostesses.point3Title')}</h4>
                                        <p className="text-gray-600">{t('hostesses.point3Desc')}</p>
                                    </div>
                                </div>
                            </div>
                            <MagneticButton distance={0.5}>
                                <a href="#quotation" className="inline-block mt-8 bg-begros-orange hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition duration-300">
                                    {t('hostesses.cta')}
                                </a>
                            </MagneticButton>
                        </div>
                        <div className="rounded-2xl overflow-hidden shadow-xl h-96">
                            <img src="/images/assistance_passager.jpg" alt="Hôtesses Begro's Group" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== PREMIUM FLEET SECTION ==================== */}
            <section id="fleet" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="rounded-2xl overflow-hidden shadow-xl h-96 order-2 md:order-1">
                            <img src="/images/reservation.jpg" alt="Flotte premium Begro's Group" className="w-full h-full object-cover" />
                        </div>
                        <div className="order-1 md:order-2">
                            <h2 className="text-4xl font-bold text-begros-darkblue mb-4">{t('fleet.title')}</h2>
                            <p className="text-lg text-gray-600 mb-8">{t('fleet.subtitle')}</p>
                            <div className="space-y-6">
                                <div className="flex gap-4 items-start">
                                    <Car size={24} className="text-begros-blue flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-1">{t('fleet.point1Title')}</h4>
                                        <p className="text-gray-600">{t('fleet.point1Desc')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <UserCheck size={24} className="text-begros-blue flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-1">{t('fleet.point2Title')}</h4>
                                        <p className="text-gray-600">{t('fleet.point2Desc')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <Globe size={24} className="text-begros-blue flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-1">{t('fleet.point3Title')}</h4>
                                        <p className="text-gray-600">{t('fleet.point3Desc')}</p>
                                    </div>
                                </div>
                            </div>
                            <MagneticButton distance={0.5}>
                                <a href="#quotation" className="inline-block mt-8 bg-begros-blue hover:bg-begros-darkblue text-white px-8 py-3 rounded-full font-semibold transition duration-300">
                                    {t('fleet.cta')}
                                </a>
                            </MagneticButton>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== SPECIAL SERVICES SECTION ==================== */}
            <section id="special-services" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-begros-darkblue mb-4">{t('specialServices.title')}</h2>
                        <p className="text-lg text-gray-600">{t('specialServices.subtitle')}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition duration-300">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-begros-orange/10 mb-6">
                                <Compass size={32} className="text-begros-orange" />
                            </div>
                            <h3 className="text-xl font-bold text-begros-darkblue mb-3">{t('specialServices.terroirTitle')}</h3>
                            <p className="text-gray-600">{t('specialServices.terroirDesc')}</p>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition duration-300">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-begros-blue/10 mb-6">
                                <UserCheck size={32} className="text-begros-blue" />
                            </div>
                            <h3 className="text-xl font-bold text-begros-darkblue mb-3">{t('specialServices.hostessTitle')}</h3>
                            <p className="text-gray-600">{t('specialServices.hostessDesc')}</p>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition duration-300">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 mb-6">
                                <Siren size={32} className="text-red-500" />
                            </div>
                            <h3 className="text-xl font-bold text-begros-darkblue mb-3">{t('specialServices.ambulanceTitle')}</h3>
                            <p className="text-gray-600">{t('specialServices.ambulanceDesc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== WHY US / ABOUT SECTION ==================== */}
            <section id="about" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="flex justify-center">
                            <div className="bg-begros-darkblue text-white p-8 rounded-lg w-full max-w-md overflow-hidden">
                                <h3 className="text-2xl font-bold mb-6 text-center">{t('whyUs.zoneTitle')}</h3>
                                <div className="rounded-lg h-80 overflow-hidden relative bg-gray-800">
                                    <AfricaMapAnimation />
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold text-begros-darkblue mb-8">{t('whyUs.title')}</h2>
                            <div className="space-y-6">
                                <div className="flex gap-4 items-start">
                                    <CheckCircle size={24} className="text-begros-orange flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-2">{t('whyUs.expertiseTitle')}</h4>
                                        <p className="text-gray-600">{t('whyUs.expertiseDesc')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <CheckCircle size={24} className="text-begros-orange flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-2">{t('whyUs.reactivityTitle')}</h4>
                                        <p className="text-gray-600">{t('whyUs.reactivityDesc')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <CheckCircle size={24} className="text-begros-orange flex-shrink-0 mt-1" />
                                    <div>
                                        <h4 className="font-semibold text-begros-darkblue mb-2">{t('whyUs.certifiedTitle')}</h4>
                                        <p className="text-gray-600">{t('whyUs.certifiedDesc')}</p>
                                    </div>
                                </div>
                                <div className="bg-begros-orange bg-opacity-10 border-l-4 border-begros-orange p-6 mt-8">
                                    <p className="text-begros-darkblue font-semibold">{t('whyUs.basedNote')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== TESTIMONIALS SECTION ==================== */}
            <section className="py-20 bg-gradient-to-b from-sky-300 via-sky-400 to-sky-500">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('testimonials.title')}</h2>
                        <p className="text-white text-lg opacity-90">{t('testimonials.subtitle')}</p>
                    </div>
                    <TestimonialCarousel
                        testimonials={TESTIMONIALS_CAROUSEL_DATA}
                        className="max-w-4xl mx-auto"
                        showArrows={true}
                        showDots={true}
                    />
                </div>
            </section>

            {/* ==================== HOTEL BOOKING SECTION ==================== */}
            <section id="hotel-booking" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-begros-darkblue mb-4">{t('hotelBooking.title')}</h2>
                        <p className="text-lg text-gray-600">{t('hotelBooking.subtitle')}</p>
                    </div>

                    {/* Hôtels partenaires */}
                    <div className="mb-12">
                        <h3 className="text-xl font-semibold text-begros-darkblue mb-2 flex items-center gap-2">
                            <Hotel size={22} className="text-begros-orange" /> {t('hotelBooking.partnersTitle')}
                        </h3>
                        <p className="text-sm text-gray-500 mb-6">{t('hotelBooking.partnersNote')}</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {HOTEL_PARTNERS.map((hotel, index) => (
                                <div key={index} className="rounded-xl overflow-hidden shadow-md relative h-48">
                                    <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4">
                                        <div className="flex items-center gap-2 text-white/80 text-xs mb-1">
                                            <BedDouble size={14} /> {hotel.city}
                                        </div>
                                        <p className="text-white font-semibold">{hotel.name}</p>
                                        {hotel.comingSoon && (
                                            <span className="inline-block mt-1 text-xs bg-begros-orange text-white px-2 py-0.5 rounded-full w-fit">
                                                {t('hotelBooking.partnerComingSoon')}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Formulaire de réservation */}
                    <form onSubmit={handleHotelSubmit} className="bg-gray-50 rounded-lg p-8 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.name')}</label>
                            <input type="text" name="name" value={hotelData.name} onChange={handleHotelChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.email')}</label>
                            <input type="email" name="email" value={hotelData.email} onChange={handleHotelChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.phone')}</label>
                            <input type="tel" name="phone" value={hotelData.phone} onChange={handleHotelChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.destination')}</label>
                            <input type="text" name="destination" value={hotelData.destination} onChange={handleHotelChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.checkin')}</label>
                            <input type="date" name="checkin" value={hotelData.checkin} onChange={handleHotelChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.checkout')}</label>
                            <input type="date" name="checkout" value={hotelData.checkout} onChange={handleHotelChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.guests')}</label>
                            <input type="number" min="1" name="guests" value={hotelData.guests} onChange={handleHotelChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('hotelBooking.notes')}</label>
                            <textarea name="notes" value={hotelData.notes} onChange={handleHotelChange} rows="3" placeholder={t('hotelBooking.notesPlaceholder')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div className="md:col-span-2">
                            <MagneticButton distance={0.5}>
                                <button type="submit" className="w-full bg-begros-orange hover:bg-orange-600 text-white py-3 rounded-full font-semibold transition duration-300 flex items-center justify-center gap-2">
                                    <Send size={20} /> {t('hotelBooking.submit')}
                                </button>
                            </MagneticButton>
                        </div>
                    </form>
                </div>
            </section>

            {/* ==================== QUOTATION SECTION ==================== */}
            <section id="quotation" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-begros-darkblue mb-4">{t('quotation.title')}</h2>
                        <p className="text-lg text-gray-600">{t('quotation.subtitle')}</p>
                    </div>

                    <form onSubmit={handleQuoteSubmit} className="bg-white rounded-lg p-8 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.name')}</label>
                            <input type="text" name="name" value={quoteData.name} onChange={handleQuoteChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.email')}</label>
                            <input type="email" name="email" value={quoteData.email} onChange={handleQuoteChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.phone')}</label>
                            <input type="tel" name="phone" value={quoteData.phone} onChange={handleQuoteChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.company')}</label>
                            <input type="text" name="company" value={quoteData.company} onChange={handleQuoteChange} placeholder={t('quotation.companyPh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.serviceType')}</label>
                            <select name="service_type" value={quoteData.service_type} onChange={handleQuoteChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange bg-white">
                                <option value="">{t('quotation.serviceTypePlaceholder')}</option>
                                {t('quotation.serviceOptions').map((option, index) => (
                                    <option key={index} value={option}>{option}</option>
                                ))}
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.currency')}</label>
                                <select name="currency" value={quoteData.currency} onChange={handleQuoteChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange bg-white">
                                    <option value="EUR">EUR €</option>
                                    <option value="USD">USD $</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.budget')}</label>
                                <input type="text" name="budget" value={quoteData.budget} onChange={handleQuoteChange} placeholder={t('quotation.budgetPh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                            </div>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('quotation.specialRequests')}</label>
                            <textarea name="special_requests" value={quoteData.special_requests} onChange={handleQuoteChange} rows="4" placeholder={t('quotation.specialRequestsPh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                        </div>
                        <div className="md:col-span-2">
                            <MagneticButton distance={0.5}>
                                <button type="submit" className="w-full bg-begros-blue hover:bg-begros-darkblue text-white py-3 rounded-full font-semibold transition duration-300 flex items-center justify-center gap-2">
                                    <Send size={20} /> {t('quotation.submit')}
                                </button>
                            </MagneticButton>
                        </div>
                    </form>
                </div>
            </section>

            {/* ==================== RESOURCES SECTION ==================== */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-begros-darkblue mb-12">{t('resources.title')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-gradient-to-r from-begros-blue to-begros-darkblue text-white rounded-lg p-8 hover:shadow-lg transition duration-300">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Download size={28} />
                                        <h3 className="text-2xl font-bold">{t('resources.res1Title')}</h3>
                                    </div>
                                    <p className="text-gray-200 mb-4">{t('resources.res1Desc')}</p>
                                    <MagneticButton distance={0.5}>
                                        <button className="bg-begros-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition duration-300">
                                            {t('resources.download')}
                                        </button>
                                    </MagneticButton>
                                </div>
                            </div>
                        </div>
                        <div className="bg-gradient-to-r from-begros-lightblue to-begros-blue text-white rounded-lg p-8 hover:shadow-lg transition duration-300">
                            <div className="flex items-start justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Download size={28} />
                                        <h3 className="text-2xl font-bold">{t('resources.res2Title')}</h3>
                                    </div>
                                    <p className="text-gray-200 mb-4">{t('resources.res2Desc')}</p>
                                    <MagneticButton distance={0.5}>
                                        <button className="bg-begros-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition duration-300">
                                            {t('resources.download')}
                                        </button>
                                    </MagneticButton>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== DOCUMENTS SECTION ==================== */}
            <section id="documents" className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-begros-darkblue mb-4">{t('documents.title')}</h2>
                        <p className="text-lg text-gray-600">{t('documents.subtitle')}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-lg p-8 shadow-md hover:shadow-lg transition duration-300">
                            <FileText size={32} className="text-begros-orange mb-4" />
                            <h3 className="text-xl font-bold text-begros-darkblue mb-2">{t('documents.guideTitle')}</h3>
                            <p className="text-gray-600 mb-6">{t('documents.guideDesc')}</p>
                            <MagneticButton distance={0.5}>
                                <a href={t('documents.guideFile')} className="inline-flex items-center gap-2 bg-begros-orange hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition duration-300">
                                    <Download size={18} /> {t('documents.download')}
                                </a>
                            </MagneticButton>
                        </div>
                        <div className="bg-white rounded-lg p-8 shadow-md opacity-80">
                            <FileText size={32} className="text-gray-400 mb-4" />
                            <h3 className="text-xl font-bold text-begros-darkblue mb-2">{t('documents.agreementTitle')}</h3>
                            <p className="text-gray-600 mb-6">{t('documents.agreementDesc')}</p>
                            <span className="inline-block bg-gray-200 text-gray-600 px-6 py-2 rounded-full font-semibold">
                                {t('documents.comingSoon')}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ==================== CONTACT SECTION ==================== */}
            <section id="contact" className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center text-begros-darkblue mb-12">{t('contact.title')}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-begros-darkblue text-white rounded-lg p-8">
                            <h3 className="text-2xl font-bold mb-8">{t('contact.opsDesk')}</h3>
                            <div className="space-y-6">
                                <div className="flex gap-4 items-start">
                                    <Clock size={24} className="flex-shrink-0 text-begros-lightblue" />
                                    <div>
                                        <p className="font-semibold">{t('contact.availability')}</p>
                                        <p className="text-gray-200">{t('contact.availabilityValue')}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <Phone size={24} className="flex-shrink-0 text-begros-orange" />
                                    <div>
                                        <p className="font-semibold">{t('contact.phone')}</p>
                                        <p className="text-gray-200">(+237) 677-98-89-29</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <Mail size={24} className="flex-shrink-0 text-begros-orange" />
                                    <div>
                                        <p className="font-semibold">{t('contact.email')}</p>
                                        <p className="text-gray-200">Ops@begros-group.com</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 items-start">
                                    <MapPin size={24} className="flex-shrink-0 text-begros-lightblue" />
                                    <div>
                                        <p className="font-semibold">{t('contact.address')}</p>
                                        <p className="text-gray-200" style={{ whiteSpace: 'pre-line' }}>{t('contact.addressValue')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <form onSubmit={handleContactSubmit} className="bg-white rounded-lg p-8 shadow-lg border border-gray-100">
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('contact.formName')}</label>
                                <input type="text" name="name" value={contactData.name} onChange={handleContactChange} required placeholder={t('contact.formNamePh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('contact.formEmail')}</label>
                                <input type="email" name="email" value={contactData.email} onChange={handleContactChange} required placeholder={t('contact.formEmailPh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('contact.formPhone')}</label>
                                <input type="tel" name="phone" value={contactData.phone} onChange={handleContactChange} placeholder={t('contact.formPhonePh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('contact.formSubject')}</label>
                                <input type="text" name="subject" value={contactData.subject} onChange={handleContactChange} required placeholder={t('contact.formSubjectPh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                            </div>
                            <div className="mb-8">
                                <label className="block text-sm font-semibold text-begros-darkblue mb-2">{t('contact.formMessage')}</label>
                                <textarea name="message" value={contactData.message} onChange={handleContactChange} required rows="5" placeholder={t('contact.formMessagePh')} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-begros-orange" />
                            </div>
                            <MagneticButton distance={0.5}>
                                <button type="submit" className="w-full bg-begros-orange hover:bg-orange-600 text-white py-3 rounded-full font-semibold transition duration-300 flex items-center justify-center gap-2">
                                    <Send size={20} /> {t('contact.send')}
                                </button>
                            </MagneticButton>
                        </form>
                    </div>
                </div>
            </section>

            {/* ==================== WHATSAPP FLOATING BUTTON ==================== */}
            <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-8 right-8 rounded-full shadow-2xl transition duration-300 z-40 hover:scale-110"
                title="Contactez-nous sur WhatsApp"
            >
                <img src="/images/whatsapp.png" alt="WhatsApp" className="w-16 h-16 rounded-full" />
            </a>
        </MainLayout>
    );
}
