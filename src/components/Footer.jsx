import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-[#EFE9F5] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 md:flex-row">
        <Logo />
        <p className="text-sm text-[#8A84A0]">
          © {new Date().getFullYear()} Bellcorp International. Sourcing &amp; shipping from China.
        </p>
        <div className="flex gap-5 text-sm font-medium">
          <Link to="/services" className="text-brand-violet hover:opacity-70">Services</Link>
          <Link to="/products" className="text-brand-violet hover:opacity-70">Products</Link>
          <Link to="/contact" className="text-brand-violet hover:opacity-70">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
