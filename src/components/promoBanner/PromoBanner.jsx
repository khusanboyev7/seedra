const PromoBanner = () => {
  return (
    <section className="w-full flex justify-center mt-4">
      <div
        className="
          container
          h-[105px]
          bg-[#fffbe9]
          rounded-[14px]
          flex
          flex-col
          items-center
          justify-center
          text-center
        "
      >
        <h2 className="text-[22px] font-extrabold text-[#1f2937]">
          We sell seeds
        </h2>

        <p className="text-sm text-[#6b7280] mt-1">
          that always sprout and gardening supplies which never break
        </p>
      </div>
    </section>
  );
};

export default PromoBanner;
