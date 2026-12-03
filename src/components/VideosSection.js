import React from 'react';

const VideosSection = () => {
  // Placeholder ImageKit video URLs - replace with actual testimonial videos
  const testimonials = [
    {
      url: 'https://ik.imagekit.io/lnidb3pca/videos/tour%20video.mp4',
      name: 'John Doe',
      location: 'USA',
      testimonial: 'Shuk Tours made our India trip unforgettable!'
    }
    

  ];

  return (
    <section id="videos" className="py-20 bg-stone-50/80 border-y border-stone-200/60 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-orange-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center pb-12 md:pb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold tracking-wider uppercase mb-3">
            <span>🎥</span>
            <span>Real Traveler Stories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Memories That Last a Lifetime
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Listen directly to guests from around the globe sharing their authentic journey with Shuk Tours India.
          </p>
        </div>

        {/* Guest Video Spotlight Showcase */}
        {testimonials.length === 1 ? (
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-stone-200/80 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Video Player */}
              <div className="lg:col-span-7 bg-black relative flex items-center justify-center min-h-[300px] sm:min-h-[360px]">
                <video
                  className="w-full h-full max-h-[420px] object-cover"
                  controls
                  preload="metadata"
                  poster={`https://ik.imagekit.io/demo/tr:w-600,h-400/sample-video-poster.jpg`}
                >
                  <source src={testimonials[0].url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Testimonial & Credibility Details */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center">
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-amber-400 text-lg mb-4">
                  {"★".repeat(5)}
                </div>

                <blockquote className="text-base sm:text-lg font-medium text-slate-800 leading-relaxed italic mb-6">
                  &ldquo;{testimonials[0].testimonial}&rdquo;
                </blockquote>

                {/* Reviewer Profile */}
                <div className="flex items-center gap-3.5 pt-4 border-t border-stone-100">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 text-white font-bold flex items-center justify-center text-sm shadow-md">
                    {testimonials[0].name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold text-slate-900 text-sm sm:text-base">
                      {testimonials[0].name}
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-1">
                      <span>Traveler from {testimonials[0].location}</span>
                    </div>
                  </div>
                </div>

                {/* Trust Points */}
                <div className="mt-6 pt-4 border-t border-stone-100 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>100% Verified Guest Experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Private AC Chauffeur & English Guide</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg border border-stone-200/80 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-64 bg-black">
                  <video
                    className="w-full h-full object-cover"
                    controls
                    preload="metadata"
                    poster={`https://ik.imagekit.io/demo/tr:w-400,h-225/sample-video-poster.jpg`}
                  >
                    <source src={testimonial.url} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="p-5">
                  <div className="text-amber-400 text-sm mb-2">★★★★★</div>
                  <p className="text-slate-700 text-sm italic mb-4">
                    &ldquo;{testimonial.testimonial}&rdquo;
                  </p>
                  <div className="font-semibold text-slate-900 text-sm">
                    {testimonial.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default VideosSection;
