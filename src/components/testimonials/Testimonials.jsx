import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import userImg from "../../assets/images/user.png";
import { StarHalfIcon } from "../icons";

const Testimonials = () => {
  return (
    <section className="mx-auto mt-32 max-w-[1250px] px-4">
      <h2 className="text-center text-[32px] font-extrabold text-[#1f2937] mb-14">
        What our clients say
      </h2>

      <Swiper
        modules={[Pagination]}
        slidesPerView={3}
        spaceBetween={30}
        centeredSlides={true}
        slideToClickedSlide={true}
        loop={false} // ⚠️ 3 ta bo‘lgani uchun loop o‘chiriladi
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-14"
      >
        {[1, 2, 3].map((item) => (
          <SwiperSlide key={item}>
            {({ isActive }) => (
              <div
                className={`rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 cursor-pointer
                ${isActive ? "scale-105 opacity-100" : "scale-95 opacity-40"}`}
              >
                {/* USER */}
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={userImg}
                    alt="User"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-sm font-semibold text-[#1f2937]">
                      Carla Samantoes-Diego
                    </h4>
                    <span className="text-xs text-[#6b7280]">12.09.2021</span>
                  </div>
                </div>

                {/* RATING */}
                <div className="flex gap-1 mb-4">
                  <StarHalfIcon />
                  <StarHalfIcon />
                  <StarHalfIcon />
                  <StarHalfIcon />
                  <StarHalfIcon />
                </div>

                {/* TEXT */}
                <p className="text-sm leading-6 text-[#6b7280]">
                  SEEDRA Spinach Seeds – contains 600 seeds in 2 Packs and
                  professional instructions created by PhD Helga George.
                  Non-GMO, Heirloom – our seeds were tested and have the best
                  germination ratings.
                </p>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;
