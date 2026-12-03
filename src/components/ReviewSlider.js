"use client";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';

const reviews = [
  {
    name: "Silvia Andreozzi",
    review:"We had a tour with Dinesh who drove us everywhere in Rajasthan (Delhi, Agra, Jaipur, jodhpur, udaipur) and also in Rishikesh. Dinesh is a very experienced driver and he provided an impeccable service. He also knows and is able to share with you a lot of things about the local culture and the places you visit. I highly recommend his services.",
  },
  {
    name: "Sumit Tiwari",
    review:"It was the best tour, it was for 4 days, we went to Rajasthan, then visited Taj Mahal, then Delhi, I understood the Rajasthan culture and about the food, I thank the whole team from the bottom of my heart"
  },
  {
    name: "Emma Rodriguez",
    review:"I am Ngọc- from Vietnam. I have had wonderful experiences in India in a week. My dear friend- Dinesh Sharma and some lovely guides- took me and my husband to the interests such as: Taj Mahal, Amber Fort, Lotus Temple, Red Fort.., especially went to Ganga Arti. I miss this trip, India and the friendly Indian people forever.",
  },
  {
    name: "Manoj kumar",
    review: "Dinesh sharma is perfect for travel. He is running shuk tours india. Perfect car for travel in india"
  },
 
];

export default function ReviewSlider() {
  return (
    <section className="py-20 bg-stone-50/70 border-t border-stone-200/60 relative overflow-hidden">
      {/* Decorative ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-amber-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center pb-12 md:pb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>⭐</span>
            <span>Guest Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Loved by Travelers Worldwide
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Read verified feedback from travelers who explored India in comfort and safety with Shuk Tours.
          </p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
            }}
            loop={true}
            className="review-swiper"
          >
            {reviews.map((review, index) => (
              <SwiperSlide key={index}>
                <div className="bg-white rounded-3xl shadow-xl border border-stone-200/80 p-8 sm:p-12 text-center max-w-3xl mx-auto relative">
                  {/* Rating Stars */}
                  <div className="flex items-center justify-center gap-1 text-amber-400 text-lg mb-6">
                    {"★".repeat(5)}
                  </div>

                  {/* Review Quote */}
                  <blockquote className="text-base sm:text-lg md:text-xl text-slate-700 italic leading-relaxed mb-8 max-w-2xl mx-auto">
                    &ldquo;{review.review}&rdquo;
                  </blockquote>

                  {/* Reviewer Details */}
                  <div className="flex flex-col items-center justify-center gap-2 pt-6 border-t border-stone-100">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-bold text-base flex items-center justify-center shadow-md">
                      {review.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                    </div>
                    <cite className="not-italic text-slate-900 font-bold text-lg">
                      {review.name}
                    </cite>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-xs font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Verified Traveler Review
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom pagination dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {reviews.map((_, index) => (
              <div
                key={index}
                className="w-2.5 h-2.5 bg-orange-300 rounded-full transition-all duration-300 swiper-pagination-bullet"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
