'use client';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, A11y } from 'swiper/modules';
import testimonials from '@/data/testimonials';

// Slides share the height of the tallest quote (instead of autoHeight) so the
// page below doesn't jump as the slider changes; shorter quotes sit centred.
const TestimonialSlider = () => {
  return (
    <div className="container m-auto lg:m-0 relative pb-12">
      <Swiper
        modules={[Pagination, A11y]}
        spaceBetween={50}
        slidesPerView={1}
        pagination={{ clickable: true }}
        loop={true}
        className="max-w-3xl !pb-14 [&_.swiper-slide]:h-auto [&_.swiper-slide]:flex [&_.swiper-slide]:items-center [&_.swiper-pagination-bullet-active]:bg-seance-950"
      >
        {testimonials.map((testimonial, i) => (
          <SwiperSlide key={i}>
            <figure className="w-full md:text-center">
              <blockquote className="text-xl md:text-2xl leading-relaxed md:leading-snug mb-6 md:mb-7 text-seance-950">
                {testimonial.testimonial}
              </blockquote>
              <figcaption className="text-lg">{testimonial.name}</figcaption>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialSlider;
