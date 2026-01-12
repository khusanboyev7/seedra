import React from "react";
import SeedImg from "../../assets/images/banner-seed.png";
import LeafImg from "../../assets/images/leaf.png";

const Banner = () => {
  return (
    <section className="w-full flex justify-center mt-6">

      <div
        className="
          w-[1250px]
          h-[440px]
          bg-[#eef5ee]
          rounded-[22px]
          px-[70px]
          flex
          items-center
          justify-between
          relative
          overflow-hidden
        "
      >
  
        <div className="max-w-[560px]">
          <h1 className="text-[44px] leading-[1.15] font-extrabold text-[#1f2937]">
            SEEDRA Basil Seeds for <br />
            Indoor and Outdoor Planting
          </h1>

          <p className="mt-4 text-sm leading-6 text-[#6b7280]">
            Be sure of our quality – the freshest batches of this season.
            Non-GMO, Heirloom – our seeds were tested and have the best
            germination ratings. Your easy growing experience is our guarantee.
          </p>

          <div className="flex items-center gap-4 mt-7">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ef4444]" />
              <span className="text-[30px] font-extrabold text-[#1f2937]">
                $12.56
              </span>
            </div>

            <span className="text-lg line-through text-[#9ca3af]">$15.56</span>
          </div>

          <div className="flex items-center gap-4 mt-7">
            <button className="h-[48px] px-9 rounded-full bg-[#2dbf64] text-white font-semibold hover:bg-[#26a85a] transition">
              Add to card
            </button>

            <button className="h-[48px] px-9 rounded-full bg-white text-[#2dbf64] font-semibold border border-[#e5e7eb] hover:bg-[#f9fafb] transition">
              Discover
            </button>
          </div>
        </div>

        <div className="relative w-[460px] flex justify-end">
          <img
            src={SeedImg}
            alt="Seedra Seeds"
            className="w-[360px] relative z-10"
          />

          <img
            src={LeafImg}
            alt=""
            className="absolute -left-12 top-14 w-24 opacity-80"
          />
          <img
            src={LeafImg}
            alt=""
            className="absolute right-0 bottom-8 w-28 opacity-80 rotate-12"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
