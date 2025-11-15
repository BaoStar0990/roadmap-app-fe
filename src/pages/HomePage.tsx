import { AiOutlineFileDone, AiOutlineThunderbolt } from "react-icons/ai";
import { BsAmd, BsFileText } from "react-icons/bs";
import { FaAmazon, FaMicrosoft, FaWebflow, FaYoutube } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineEmail } from "react-icons/md";
import { SiGoogle, SiNvidia, SiOpenai } from "react-icons/si";

function HomePage() {
  const logos = [
    { name: "Webflow", icon: <FaWebflow /> },
    { name: "Microsoft", icon: <FaMicrosoft /> },
    { name: "OpenAI", icon: <SiOpenai /> },
    { name: "Amazon", icon: <FaAmazon /> },
    { name: "YouTube", icon: <FaYoutube /> },
    { name: "Google", icon: <SiGoogle /> },
    { name: "NVIDIA", icon: <SiNvidia /> },
    { name: "AMD", icon: <BsAmd /> },
  ];

  return (
    <div className="flex flex-col justify-center items-center">
      <div className="relative text-white max-w-[860px] text-center my-14">
        <div className="text-7xl  pb-10">
          The Ultimate Template for Your{" "}
          <span className="relative inline-block">
            <span className="text-[#FDC700]">SaaS Project</span>

            <div className="absolute left-1/2 -translate-x-1/2 translate-y-1 h-5">
              <svg
                width="454"
                height="12"
                viewBox="0 0 454 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M192.819 1.14924C171.49 1.54308 150.411 2.02734 129.856 2.55676C100.758 3.30569 71.6711 4.08046 42.7596 5.30716C33.6589 5.69454 24.417 5.93986 15.3732 6.42409C9.6961 6.72753 2.16836 7.16005 1.18043 7.25044C0.663711 7.30209 0.438283 7.37964 0.365441 7.40546C-0.14673 7.58624 -0.053278 7.76049 0.235814 7.89607C0.351906 7.95418 0.645468 8.09627 1.46039 8.11564C55.9599 9.43919 111.689 6.85666 166.254 6.5855C260.881 6.12064 358.375 7.96715 452.25 11.9959C453.07 12.0282 453.867 11.8667 453.98 11.6278C454.117 11.3954 453.525 11.1694 452.706 11.1372C358.671 7.10195 261.017 5.24898 166.209 5.72029C115.356 5.97209 63.4991 8.2383 12.5756 7.46355C13.7457 7.39898 14.893 7.33439 15.9401 7.27629C24.9475 6.79206 34.1506 6.5532 43.2149 6.16582C72.0649 4.93912 101.092 4.16436 130.152 3.42188C166.209 2.49217 203.836 1.69158 241.76 1.31711C255.326 1.37522 268.848 1.43335 282.369 1.50437C311.62 1.65933 341.007 2.11127 370.189 2.71816C378.976 2.9054 387.762 3.09907 396.549 3.26694C399.463 3.32504 406.975 3.49288 408.022 3.47997C409.319 3.46705 409.569 3.15718 409.592 3.10553C409.661 2.98932 409.615 2.8279 408.978 2.69231C408.909 2.67295 408.5 2.60834 407.589 2.5696C354.528 0.284066 297.871 -0.0967975 241.805 0.45199C182.666 0.213106 123.3 0.109757 64.3118 0C63.4673 0 62.7775 0.193718 62.7707 0.432602C62.7661 0.671486 63.4467 0.86521 64.2912 0.871666C107.004 0.949142 149.933 1.02657 192.819 1.14924Z"
                  fill="#FDC700"
                />
              </svg>
            </div>
          </span>
        </div>
        <div className="text-xl p-5 px-10">
          Quickly customizable, addressing all SaaS use cases, built with best
          practices, and shipped together with a design system in Figma.
        </div>
      </div>

      <div className=" min-h-[804.83px]">
        <div className="relative flex justify-center">
          <img
            className="max-w-[1070.71px] rounded-lg shadow"
            src="https://res.cloudinary.com/duknvzvix/image/upload/v1763107077/Screenshot_2025-11-14_145711_dgjpeq.png"
          ></img>
          <img
            className="absolute top-[20px] left-0 -translate-x-2/3 max-h-[361.93px] rounded-lg shadow-lg"
            src="https://res.cloudinary.com/duknvzvix/image/upload/v1763107411/Screenshot_2025-11-14_150254_j4i0xk.png"
          ></img>
          <img
            className="absolute bottom-0 right-0 translate-x-2/4 translate-y-1/3 max-h-[442.9px] rounded-lg shadow-lg"
            src="https://res.cloudinary.com/duknvzvix/image/upload/v1763108221/Screenshot_2025-11-14_151641_dkqsoa.png"
          ></img>
        </div>
      </div>

      {/* Top logo bar */}
      <div className="w-full mb-8">
        <div className=" px-6 py-4 flex items-center justify-center gap-12">
          {logos.map((l) => (
            <div
              key={l.name}
              className="text-2xl select-none text-white font-bold flex flex-row gap-2 items-center"
            >
              {l.icon} {l.name}
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="max-h-[1396px] bg-[#0b0f10] text-white flex flex-col items-center py-10 px-6">
          {/* Hero */}
          <div className="w-full max-w-[1140px] ">
            <div className="text-center mb-8">
              <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight">
                Your Strategic Partner
              </h1>
              <p className="mt-4 text-[#bfc6c6] max-w-2xl mx-auto">
                Only the pages you need designed with purpose based on years of
                experience without any unnecessary extras.
              </p>
            </div>

            {/* Content grid (masonry like) */}
            <div className="grid grid-cols-4 grid-rows-5 gap-6 min-h-[696px]">
              {/* central video large */}
              <div className="col-span-4 md:col-span-1 lg:col-span-2 row-span-2">
                <div className="rounded-2xl bg-[#111418] p-6 h-full flex flex-col justify-center items-center shadow-inner">
                  <div className="aspect-video rounded-lg bg-[#1f2526] flex items-center justify-center">
                    <button className="bg-[#6b7280] rounded-full p-3">▶</button>
                  </div>
                  <p className="mt-3 text-sm text-[#9ca3a3]">
                    How agencies use Envision
                  </p>
                </div>
              </div>
              {/* yellow highlight card */}
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-3">
                <div
                  className="rounded-2xl bg-[#f6ff8c] text-black p-6 h-full shadow-lg 
                flex flex-col justify-between"
                >
                  <div className="text-3xl font-bold">+130%</div>
                  <div>
                    <h2 className="mt-4 font-medium text-2xl">Conversion</h2>

                    <p className="mt-2 text-sm">
                      Close your leads on four different landing pages — each
                      serving different purpose.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2">
                <div className="text-justify rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner flex flex-col justify-between">
                  <img src="https://res.cloudinary.com/duknvzvix/image/upload/v1763122117/bento_img_ejucqz.png" />
                  <p>Free icon pack and design system included in Figma.</p>
                </div>
              </div>

              {/* Left tall cyan card */}
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-3">
                <div className=" flex flex-col justify-between text-white rounded-2xl bg-gradient-to-b from-[#22d3ee] to-[#06b6d4] text-black p-6 h-full shadow-inner">
                  <div className="text-4xl font-bold">230k</div>
                  <div>
                    <div className="mt-6 text-2xl">Students</div>
                    <p className="mt-3 text-sm opacity-90">
                      Educate your customers with university section featuring
                      courses, docs and resources.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2">
                <div className="text-justify rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner flex flex-col justify-between">
                  <img src="https://res.cloudinary.com/duknvzvix/image/upload/v1763122117/bento_img_ejucqz.png" />
                  <p>Built-in Strategy for best ROI.</p>
                </div>
              </div>
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2">
                <div className="rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner flex flex-col justify-between">
                  <img src="https://res.cloudinary.com/duknvzvix/image/upload/v1763122117/bento_img_ejucqz.png" />
                  <p>Client-First version available.</p>
                </div>
              </div>
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2">
                <div className="rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner flex flex-col justify-between">
                  <img src="https://res.cloudinary.com/duknvzvix/image/upload/v1763122117/bento_img_ejucqz.png" />
                  <p>Manage recruitment using built-in careers portal.</p>
                </div>
              </div>
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-1">
                <div className="rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner">
                  <BsFileText />
                  <h3>Blog</h3>
                  <p className="text-sm text-white font-extralight">
                    Bring more leads from organic search.
                  </p>
                </div>
              </div>
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-1">
                <div className="rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner">
                  <MdOutlineEmail />
                  <h3>Newsletter</h3>
                  <p className="text-sm text-white font-extralight">
                    Grow your email base for marketing.
                  </p>
                </div>
              </div>
            </div>
            {/* bottom small chips */}
            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              <div className="rounded-xl bg-[#1a2021] p-3 shadow-inner max-w-[316px]">
                <AiOutlineThunderbolt />
                <h3>Performance</h3>
                <p className="text-sm text-white font-extralight">
                  Loading fast on all devices
                </p>
              </div>
              <div className="rounded-xl bg-[#1a2021] p-3 shadow-inner max-w-[316px]">
                <AiOutlineFileDone />
                <h3>Best practices</h3>
                <p className="text-sm text-white font-extralight">
                  Built with industry best practices
                </p>
              </div>
              <div className="rounded-xl bg-[#1a2021] p-3 shadow-inner max-w-[316px]">
                <IoIosSearch />
                <h3>SEO</h3>
                <p className="text-sm text-white font-extralight">
                  Built-in search engine optimization
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
