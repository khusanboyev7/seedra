import NavbarTop from "./Navbar/NavbarTop";
import Footer from "./Footer/Footer";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <NavbarTop />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;
