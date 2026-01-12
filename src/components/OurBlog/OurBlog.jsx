import { ClockIcon } from "../icons";

import SpinachImg from "../../assets/images/blog-spinach.png";
import WomanImg from "../../assets/images/blog-woman.png";
import StrawberryImg from "../../assets/images/blog-strawberry.png";

const OurBlog = () => {
  return (
    <section className="mx-auto mt-20 w-[1250px]">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-[32px] font-extrabold text-[#1f2937]">Our blog.</h2>

        <button className="text-sm text-[#2dbf64] border border-[#e5e7eb] px-5 py-2 rounded-full hover:bg-[#f9fafb]">
          Go to our blog
        </button>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-[900px_350px] grid-rows-[300px_300px] gap-6">
        {/* SPINACH */}
        <div className="bg-[#eef5ee] rounded-2xl p-6 flex justify-between overflow-hidden">
          <div className="max-w-[45%]">
            <div className="flex items-center gap-2 text-sm text-[#6b7280] mb-3">
              <ClockIcon />
              <span>12.09.2021</span>
            </div>

            <h3 className="text-xl font-bold text-[#1f2937] mb-3">
              How to plant spinach correctly in winter
            </h3>

            <p className="text-sm text-[#6b7280] leading-6 mb-6">
              In most areas, successive sowing can be done from early spring
              until early winter, but more often during hotter months...
            </p>

            <button className="px-5 py-2 rounded-lg bg-white text-sm text-[#2dbf64] font-medium">
              Read
            </button>
          </div>

          <img
            src={SpinachImg}
            alt="Spinach"
            className="w-full h-full object-cover"
          />
        </div>

        {/* WOMAN */}
        <div className="row-span-2 bg-[#f1f5f9] rounded-2xl p-6 flex flex-col justify-between overflow-hidden">
          <div>
            <div className="flex items-center gap-2 text-sm text-[#6b7280] mb-3">
              <ClockIcon />
              <span>12.09.2021</span>
            </div>

            <h3 className="text-xl font-bold text-[#1f2937] mb-4">
              How to plant spinach correctly in winter
            </h3>

            <p className="text-sm text-[#6b7280] mb-6">
              In most areas, successive sowing can be done from early spring
              until early winter, but more often during hotter months...
            </p>

            <button className="px-5 py-2 rounded-lg bg-white text-sm text-[#2dbf64] font-medium">
              Read
            </button>
          </div>

          <img
            src={WomanImg}
            alt="Woman"
            className="w-full h-full object-cover"
          />
        </div>
        {/* STRAWBERRY WRAPPER (900px) */}
        <div className="grid grid-cols-2 gap-6">
          {/* STRAWBERRY 1 */}
          <div className="bg-[#f1f5f9] rounded-2xl p-6 h-[300px] flex flex-col overflow-hidden">
            <div>
              <div className="flex items-center gap-2 text-sm text-[#6b7280] mb-2">
                <ClockIcon />
                <span>12.09.2021</span>
              </div>

              <h3 className="text-lg font-bold text-[#1f2937] mb-3">
                How to plant spinach correctly in winter
              </h3>

              <button className="px-4 py-1.5 rounded-lg bg-white text-sm text-[#2dbf64] font-medium">
                Read
              </button>
            </div>

            <img
              src={StrawberryImg}
              alt="Strawberry"
              className="mt-auto h-[160px] w-full object-cover rounded-xl"
            />
          </div>

          {/* STRAWBERRY 2 */}
          <div className="bg-[#f1f5f9] rounded-2xl p-6 h-[300px] flex flex-col overflow-hidden">
            <div>
              <div className="flex items-center gap-2 text-sm text-[#6b7280] mb-2">
                <ClockIcon />
                <span>12.09.2021</span>
              </div>

              <h3 className="text-lg font-bold text-[#1f2937] mb-3">
                How to plant spinach correctly in winter
              </h3>

              <button className="px-4 py-1.5 rounded-lg bg-white text-sm text-[#2dbf64] font-medium">
                Read
              </button>
            </div>

            <img
              src={StrawberryImg}
              alt="Strawberry"
              className="mt-auto h-[160px] w-full object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurBlog;
