import { Link, useNavigate } from "react-router-dom";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
function Footer() {
  const navigate = useNavigate();

  return (
    <div className="text-white pl-10 pr-10 pt-5">
      <div
        className="grid  grid-cols-2 sm:grid-cols-2 md:grid-cols-4
        lg:grid-cols-[0.5fr_1fr_1fr_1fr_2fr]
        justify-items-center rounded-[32px]  gap-3
        bg-[#212A2B] lg:px-[40px] lg:py-[80px] md:px-[20px] lg:py-[40px] 
        sm:px-[10px] sm:py-[20px] px-[10px] py-[20px]"
      >
        <div
          className="cursor-pointer"
          onClick={() => {
            navigate("/");
          }}
        >
          <img
            src="/images/logo-icon.png"
            alt="logo-icon"
            className="w-[64px] h-auto"
          />
        </div>

        <div>
          <p className="font-bold text-white text-[18px] mb-3">Product</p>
          <div className="flex flex-col gap-2">
            <Link to="#" className="text-[#6C8184]">
              Features
            </Link>
            <Link to="#" className="text-[#6C8184]">
              Pricing
            </Link>
            <Link to="#" className="text-[#6C8184]">
              Changelog
            </Link>
            <Link to="#" className="text-[#6C8184]">
              Feedback
            </Link>
          </div>
        </div>
        <div>
          <p className="font-bold text-white text-[18px] mb-3">Company</p>
          <div className="flex flex-col gap-2">
            <Link to="#" className="text-[#6C8184]">
              About
            </Link>
            <Link to="#" className="text-[#6C8184]">
              Blog
            </Link>
            <Link to="#" className="text-[#6C8184]">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <p className="font-bold text-white text-[18px] mb-3">Learn</p>
          <div className="flex flex-col gap-2">
            <Link to="#" className="text-[#6C8184]">
              Tutorials
            </Link>
            <Link to="#" className="text-[#6C8184]">
              Resoures
            </Link>
            <Link to="#" className="text-[#6C8184]">
              Documents
            </Link>
            <Link to="#" className="text-[#6C8184]">
              FAQs
            </Link>
          </div>
        </div>
        <div className="col-span-2 sm:col-span-2 md:col-span-4 lg:col-span-1 ">
          <p className="font-bold text-white text-[18px] mb-3">
            Memap News Weekly
          </p>
          <p className="text-[#6C8184] text-justify pb-4 text-wrap">
            Stay up to date on releases and business tips by joining our
            newsletter. By subscribing, you agree to our Privacy Policy.
          </p>
          <div className="w-full flex gap-0">
            <input
              placeholder="Your email"
              className="flex-1 bg-white text-black lg:px-[24px] lg:py-[15px] rounded-l-[15px]"
            ></input>
            <button className="px-[24px]  py-[15px] bg-[#5818D8] text-white rounded-r-[15px]">
              Subcribe
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap p-4 justify-between items-center">
        <div className="flex gap-4 text-[#6C8184]">
          <p>&copy; 2025 Memap</p>
          <Link to="#">Privacy Policy</Link>
          <Link to="#">Terms of Service</Link>
          <Link to="#">Cookie Settings</Link>
        </div>
        <div className="flex gap-4  text-[#6C8184]">
          <Link to="#">
            <FaFacebook className="w-[24px] h-[24px]" />
          </Link>
          <Link to="#">
            <FaInstagram className="w-[24px] h-[24px]" />
          </Link>
          <Link to="#">
            <FaTwitter className="w-[24px] h-[24px]" />
          </Link>
          <Link to="#">
            <FaLinkedinIn className="w-[24px] h-[24px]" />
          </Link>
          <Link to="#">
            <FaYoutube className="w-[24px] h-[24px]" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Footer;
