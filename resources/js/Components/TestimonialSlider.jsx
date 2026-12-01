import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Star } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const TestimonialSlider = ({ testimonials }) => {
  const [swiperRef, setSwiperRef] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    swiperRef?.slidePrev();
  };

  const handleNext = () => {
    swiperRef?.slideNext();
  };

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1 items-center justify-center">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={16}
              className={i < rating ? 'fill-orange-400 text-orange-400' : 'fill-gray-300 text-gray-300'}
            />
          ))}
        </div>
        <span className="text-sm font-bold text-gray-900 ml-2">{rating}.0</span>
      </div>
    );
  };

  return (
    <section className="w-full min-h-screen bg-gradient-to-b from-purple-300 via-purple-400 to-purple-500 flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-7xl">
        {/* Titre */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ce que disent <br /> nos clients
          </h2>
        </div>

        {/* Slider Container - Effet 3D Personnalisé */}
        <div className="relative flex items-center justify-center pb-20" style={{ perspective: '1200px' }}>
          <Swiper
            onSwiper={setSwiperRef}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={1}
            loop={true}
            spaceBetween={60}
            pagination={{
              clickable: true,
              dynamicBullets: false,
            }}
            className="w-full"
            breakpoints={{
              768: {
                slidesPerView: 3,
                spaceBetween: 60,
              },
            }}
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index} className="!w-80 !h-auto flex items-center justify-center swiper-slide-3d">
                <div
                  className="bg-white rounded-3xl shadow-2xl p-8 md:p-10 flex flex-col items-center w-72 md:w-80 h-full transition-transform duration-500"
                  style={{
                    transformStyle: 'preserve-3d',
                  }}
                >

                      {/* Image profil - Circulaire avec bordure pourpre */}
                      <div className="mb-6">
                        <div className="relative w-24 h-24">
                          {/* Bordure pourpre externe */}
                          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 p-1">
                            {/* Image */}
                            <img
                              src={testimonial.image_url}
                              alt={testimonial.name}
                              className="w-full h-full rounded-full object-cover border-4 border-white"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Nom du client */}
                      <h3 className="font-bold text-gray-900 text-lg text-center mb-2">
                        {testimonial.name}
                      </h3>

                      {/* Poste */}
                      <p className="text-xs text-gray-600 text-center mb-4">
                        {testimonial.title}
                      </p>

                      {/* Système de notation */}
                      <div className="mb-6">
                        {renderStars(testimonial.rating)}
                      </div>

                      {/* Texte du témoignage */}
                      <p className="text-gray-700 text-sm leading-relaxed text-center">
                        "{testimonial.message}"
                      </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Boutons Navigation - Circulaires Pourpre */}
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-0 top-1/2 -translate-y-1/2 z-40 w-10 h-10 md:w-12 md:h-12 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg transition-all duration-300 flex items-center justify-center hover:scale-110"
            aria-label="Témoignage précédent"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 md:right-0 top-1/2 -translate-y-1/2 z-40 w-10 h-10 md:w-12 md:h-12 bg-purple-600 hover:bg-purple-700 text-white rounded-full shadow-lg transition-all duration-300 flex items-center justify-center hover:scale-110"
            aria-label="Témoignage suivant"
          >
            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .swiper-wrapper {
          align-items: center;
          perspective: 1200px;
        }

        .swiper-slide {
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.6s ease-out;
          transform-style: preserve-3d;
        }

        .swiper-slide-active {
          transform: scale(1) rotateY(0deg) translateZ(0px);
          z-index: 30;
        }

        .swiper-slide-next {
          transform: scale(0.7) rotateY(-40deg) translateZ(-150px);
          z-index: 10;
          opacity: 0.6;
        }

        .swiper-slide-prev {
          transform: scale(0.7) rotateY(40deg) translateZ(-150px);
          z-index: 10;
          opacity: 0.6;
        }

        .swiper-pagination-bullet {
          background-color: rgba(192, 132, 250, 0.4);
          opacity: 1;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          transition: all 0.4s;
        }

        .swiper-pagination-bullet-active {
          background-color: #a855f7;
          width: 10px;
        }
      `}</style>
    </section>
  );
};

export default TestimonialSlider;
