import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYelp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-primary py-6 mt-10">
      <div className="flex flex-col items-center gap-4 text-black">
        {/* Social Media Row */}
        <div className="flex gap-6">
          <a href="#" aria-label="Facebook" className="hover:text-gray-600">
            <FaFacebookF size={20} />
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-gray-600">
            <FaInstagram size={20} />
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-gray-600">
            <FaLinkedinIn size={20} />
          </a>
          <a href="#" aria-label="Yelp" className="hover:text-gray-600">
            <FaYelp size={20} />
          </a>
        </div>

        {/* Copyright Row */}
        <p className="text-sm text-center font-cinzel mt-6">
          Copyright © 2023 Marci METZGER Homes – All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;

