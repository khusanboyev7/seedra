import React from "react";
import { InstagramIcon, FecebookIcon } from "../../components/icons";

const Footer = () => {
  return (
    <footer className="w-full border-t border-[#eaeaea] mt-24">
      <div className="max-w-[1440px] mx-auto px-6">
        {/* TOP */}
        <div className="flex items-center justify-between py-7">
          {/* LEFT */}
          <div className="flex items-center gap-6 text-sm font-bold">
            <span className="text-[#2dbf64] cursor-pointer">ALL PRODUCTS</span>
            <span className="text-[#cfcfcf]">|</span>
            <span className="text-[#3a3a3a] cursor-pointer hover:text-[#2dbf64]">
              ABOUT SEEDRA
            </span>
            <span className="text-[#cfcfcf]">|</span>
            <span className="text-[#3a3a3a] cursor-pointer hover:text-[#2dbf64]">
              OUR BLOG
            </span>
          </div>

          {/* CENTER LOGO */}
          <div className="text-[22px] font-extrabold tracking-[1.2px] text-[#2dbf64]">
            SEEDRA
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-6 text-sm font-bold">
            <span className="text-[#3a3a3a] cursor-pointer hover:text-[#2dbf64]">
              Terms&Conditions
            </span>
            <span className="text-[#cfcfcf]">|</span>
            <span className="text-[#3a3a3a] cursor-pointer hover:text-[#2dbf64]">
              Privacy Policy
            </span>
          </div>
        </div>

        <div className="w-full h-[1px] bg-[#eaeaea]" />

        {/* BOTTOM */}
        <div className="flex items-center justify-between py-6">
          <div className="flex items-center gap-4">
            <InstagramIcon className="cursor-pointer hover:opacity-70 transition" />
            <FecebookIcon className="cursor-pointer hover:opacity-70 transition" />
          </div>

          <div className="text-sm text-[#9ca3af]">All rights reserved</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
