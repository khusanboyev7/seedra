import React from "react";

import girlImg from "../../assets/images/girl.png";
import leaf1 from "../../assets/images/leaf1.png";
import leaf2 from "../../assets/images/leaf2.png";
import leaf3 from "../../assets/images/leaf3.png";

const GrowSection = () => {
  return (
    <section className="mx-auto mt-32 max-w-[1250px] px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-16">
    
        <div>
          <h2 className="text-[36px] font-extrabold text-[#1f2937] mb-6">
            Seedra helps to grow fast and efficient
          </h2>

          <p className="text-sm text-[#6b7280] mb-4 leading-6">
            SEEDRA Spinach Seeds – contains 600 seeds in 2 Packs and
            professional instructions created by PhD Helga George.
          </p>

          <p className="text-sm text-[#6b7280] mb-4 leading-6">
            Be sure of our quality – the freshest batches of this season.
            Non-GMO, Heirloom – our seeds were tested and have the best
            germination ratings.
          </p>

          <p className="text-sm text-[#6b7280] mb-4 leading-6">
            Your easy growing experience is our guarantee. Spinach common
            culinary uses: salads, soups, smoothies, lasagne, pizza, pies,
            risotto, and more.
          </p>

          <p className="text-sm text-[#6b7280] leading-6">
            Proudly sourced in the USA – our garden seeds are grown, harvested,
            and packaged in the USA. We support local farmers and are happy to
            produce this American-made product.
          </p>
        </div>

        <div className="relative flex justify-center">
       
          <div className="absolute w-[420px] h-[420px] rounded-full border-[12px] border-[#cde7c8]" />

          <img
            src={girlImg}
            alt="Girl"
            className="relative z-10 w-[360px] h-[360px] rounded-full object-cover"
          />

          <img src={leaf1} alt="Leaf" className="absolute top-0 left-10 w-12" />
          <img
            src={leaf2}
            alt="Leaf"
            className="absolute bottom-10 left-0 w-16"
          />
          <img
            src={leaf3}
            alt="Leaf"
            className="absolute top-16 right-0 w-14"
          />
        </div>
      </div>
    </section>
  );
};

export default GrowSection;
