import {
  InstagramIcon,
  FecebookIcon,
  SearchIcon,
  HeartIcon,
  CartIcon,
} from "../../components/icons";

const NavbarTop = () => {
  return (
    <header className="h-[72px] bg-white border-b border-[#eaeaea] flex items-center">
      <div className="container mx-auto px-4 w-full">
        <div className="flex items-center">
  
          <div className="flex items-center gap-10">
      
            <div className="text-[22px] font-extrabold tracking-[1.2px] text-[#2dbf64] cursor-pointer">
              SEEDRA
            </div>

            <nav className="flex gap-8">
              {["ALL PRODUCTS", "ABOUT SEEDRA", "OUR BLOG", "CONTACTS"].map(
                (item) => (
                  <span
                    key={item}
                    className="text-sm font-bold text-[#3a3a3a] cursor-pointer transition-colors hover:text-[#2dbf64]"
                  >
                    {item}
                  </span>
                )
              )}
            </nav>
          </div>

          <div className="flex items-center ml-auto">
      
            <div className="flex items-center gap-3 ml-[10px]">
              <InstagramIcon className="cursor-pointer transition-opacity hover:opacity-70" />
              <FecebookIcon className="cursor-pointer transition-opacity hover:opacity-70" />
            </div>

            <div className="flex items-center gap-5 ml-10">
       
              <div className="relative w-[260px] h-[40px]">
                <SearchIcon className="absolute left-[14px] top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full h-full rounded-full border border-[#eaeaea] pl-[42px] pr-4 text-sm outline-none focus:border-[#2dbf64] focus:ring-1 focus:ring-[#2dbf64]"
                />
              </div>

              <HeartIcon className="cursor-pointer transition-transform hover:scale-105" />
              <CartIcon className="cursor-pointer transition-transform hover:scale-105" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavbarTop;
