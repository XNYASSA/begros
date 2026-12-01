import * as React from "react"
import { Swiper, SwiperSlide } from 'swiper/react'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/pagination'

interface Testimonial {
  id: number | string
  name: string
  avatar: string
  description: string
  title?: string
}

interface TestimonialCarouselProps
  extends React.HTMLAttributes<HTMLDivElement> {
  testimonials: Testimonial[]
  showArrows?: boolean
  showDots?: boolean
}

const cn = (...classes: any[]) => {
  return classes.filter(Boolean).join(' ')
}

const TestimonialCarousel = React.forwardRef<
  HTMLDivElement,
  TestimonialCarouselProps
>(
  (
    { className, testimonials, showArrows = true, showDots = true, ...props },
    ref,
  ) => {
    const [swiperRef, setSwiperRef] = React.useState<any>(null)

    const handlePrev = () => {
      swiperRef?.slidePrev()
    }

    const handleNext = () => {
      swiperRef?.slideNext()
    }

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col items-center justify-center py-12 px-4",
          className
        )}
        {...props}
      >
        {/* Carousel */}
        <div className="relative w-full">
          <Swiper
            onSwiper={setSwiperRef}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            loopAdditionalSlides={1}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            grabCursor={true}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="px-16 pb-20"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id} className="!h-auto">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 h-80 flex flex-col items-center justify-center">
                  {/* Avatar */}
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover border-4 border-purple-500 mb-4"
                  />

                  {/* Name */}
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {testimonial.name}
                  </h3>

                  {/* Title */}
                  {testimonial.title && (
                    <p className="text-sm text-gray-600 mb-4">
                      {testimonial.title}
                    </p>
                  )}

                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="fill-orange-400 text-orange-400"
                      />
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-center text-gray-700 text-sm leading-relaxed">
                    "{testimonial.description}"
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Navigation Controls - Bottom */}
        <div className="flex items-center justify-center gap-6 mt-8">
          {/* Previous Button */}
          {showArrows && (
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center transition-all hover:scale-110 shadow-lg active:scale-95"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* Pagination Dots */}
          {showDots && (
            <div className="swiper-pagination flex gap-2"></div>
          )}

          {/* Next Button */}
          {showArrows && (
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center transition-all hover:scale-110 shadow-lg active:scale-95"
            >
              <ChevronRight size={24} />
            </button>
          )}
        </div>

        <style>{`
          .swiper-pagination {
            display: flex;
            justify-content: center;
            gap: 8px;
            margin-top: 24px;
          }

          .swiper-pagination-bullet {
            background-color: #d1d5db;
            opacity: 1;
            width: 10px;
            height: 10px;
            border-radius: 50%;
            transition: all 0.4s;
            cursor: pointer;
          }

          .swiper-pagination-bullet-active {
            background-color: #a855f7;
            width: 10px;
          }
        `}</style>
      </div>
    )
  },
)
TestimonialCarousel.displayName = "TestimonialCarousel"

export { TestimonialCarousel, type Testimonial }
