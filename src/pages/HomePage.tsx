import { AiOutlineFileDone, AiOutlineThunderbolt } from "react-icons/ai";
import { BsFileText, BsLightningCharge, BsPeople, BsRocket } from "react-icons/bs";
import { FaRoad, FaGraduationCap, FaBrain, FaChartLine, FaUsers, FaLightbulb } from "react-icons/fa6";
import { MdOutlineEmail, MdOutlineTrackChanges } from "react-icons/md";
import { HiOutlineSparkles, HiOutlineAcademicCap } from "react-icons/hi2";
import { SiOpenai } from "react-icons/si";
import InteractiveDemo from "../components/InteractiveDemo/InteractiveDemo";

function HomePage() {
  const features = [
    { name: "AI-Powered", icon: <SiOpenai /> },
    { name: "Smart Learning", icon: <FaBrain /> },
    { name: "Progress Tracking", icon: <FaChartLine /> },
    { name: "Collaborate", icon: <FaUsers /> },
    { name: "Personalized", icon: <FaLightbulb /> },
    { name: "Goal-Oriented", icon: <FaGraduationCap /> },
  ];

  return (
    <div className="flex flex-col justify-center items-center overflow-hidden">
      <div className="relative text-white max-w-[860px] text-center my-14">
        <div className="flex justify-center mb-6 animate-fade-in-down">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm hover-scale cursor-default">
            <HiOutlineSparkles className="w-4 h-4 text-[#00FFD1] animate-pulse" />
            AI-Powered Learning Platform
          </span>
        </div>
        <div className="text-7xl pb-10 animate-fade-in-up animate-delay-100">
          Build Your Perfect{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] bg-clip-text text-transparent">Learning Path</span>

            <div className="absolute left-1/2 -translate-x-1/2 translate-y-1 h-5">
              <svg
                width="454"
                height="12"
                viewBox="0 0 454 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M192.819 1.14924C171.49 1.54308 150.411 2.02734 129.856 2.55676C100.758 3.30569 71.6711 4.08046 42.7596 5.30716C33.6589 5.69454 24.417 5.93986 15.3732 6.42409C9.6961 6.72753 2.16836 7.16005 1.18043 7.25044C0.663711 7.30209 0.438283 7.37964 0.365441 7.40546C-0.14673 7.58624 -0.053278 7.76049 0.235814 7.89607C0.351906 7.95418 0.645468 8.09627 1.46039 8.11564C55.9599 9.43919 111.689 6.85666 166.254 6.5855C260.881 6.12064 358.375 7.96715 452.25 11.9959C453.07 12.0282 453.867 11.8667 453.98 11.6278C454.117 11.3954 453.525 11.1694 452.706 11.1372C358.671 7.10195 261.017 5.24898 166.209 5.72029C115.356 5.97209 63.4991 8.2383 12.5756 7.46355C13.7457 7.39898 14.893 7.33439 15.9401 7.27629C24.9475 6.79206 34.1506 6.5532 43.2149 6.16582C72.0649 4.93912 101.092 4.16436 130.152 3.42188C166.209 2.49217 203.836 1.69158 241.76 1.31711C255.326 1.37522 268.848 1.43335 282.369 1.50437C311.62 1.65933 341.007 2.11127 370.189 2.71816C378.976 2.9054 387.762 3.09907 396.549 3.26694C399.463 3.32504 406.975 3.49288 408.022 3.47997C409.319 3.46705 409.569 3.15718 409.592 3.10553C409.661 2.98932 409.615 2.8279 408.978 2.69231C408.909 2.67295 408.5 2.60834 407.589 2.5696C354.528 0.284066 297.871 -0.0967975 241.805 0.45199C182.666 0.213106 123.3 0.109757 64.3118 0C63.4673 0 62.7775 0.193718 62.7707 0.432602C62.7661 0.671486 63.4467 0.86521 64.2912 0.871666C107.004 0.949142 149.933 1.02657 192.819 1.14924Z"
                  fill="url(#gradient)"
                />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="454" y2="0">
                    <stop stopColor="#00FFD1" />
                    <stop offset="1" stopColor="#00A3FF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </span>
        </div>
        <div className="text-xl p-5 px-10 text-gray-300 animate-fade-in-up animate-delay-200">
          Create personalized learning roadmaps, track your progress with AI assistance, 
          and achieve your goals faster with our intelligent learning platform.
        </div>
        
        {/* CTA Buttons */}
        <div className="flex justify-center gap-4 mt-6 animate-fade-in-up animate-delay-300">
          <a href="/auth/?section=sign-up" className="px-8 py-3 bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] text-black font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-cyan-500/25 hover-scale hover-glow">
            Get Started Free
          </a>
          <a href="/dashboard" className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 transition-all hover-lift">
            View Dashboard
          </a>
        </div>
      </div>

      <div className="min-h-[804.83px] animate-fade-in-up animate-delay-400">
        <div className="relative flex justify-center">
          <img
            className="max-w-[1070.71px] rounded-2xl shadow-2xl border border-white/10 hover-lift"
            src="https://res.cloudinary.com/duknvzvix/image/upload/v1763107077/Screenshot_2025-11-14_145711_dgjpeq.png"
            alt="Roadmap Editor"
          ></img>
          <img
            className="absolute top-[20px] left-0 -translate-x-2/3 max-h-[361.93px] rounded-xl shadow-2xl border border-white/10 animate-float"
            src="https://res.cloudinary.com/duknvzvix/image/upload/v1763107411/Screenshot_2025-11-14_150254_j4i0xk.png"
            alt="Progress Tracking"
          ></img>
          <img
            className="absolute bottom-0 right-0 translate-x-2/4 translate-y-1/3 max-h-[442.9px] rounded-xl shadow-2xl border border-white/10 animate-float"
            style={{ animationDelay: '1s' }}
            src="https://res.cloudinary.com/duknvzvix/image/upload/v1763108221/Screenshot_2025-11-14_151641_dkqsoa.png"
            alt="Learning Content"
          ></img>
        </div>
      </div>

      {/* Features bar */}
      <div className="w-full mb-8 mt-12 animate-fade-in-up animate-delay-500">
        <div className="px-6 py-4 flex items-center justify-center gap-12">
          {features.map((f, index) => (
            <div
              key={f.name}
              className="text-xl select-none text-gray-400 hover:text-white font-medium flex flex-row gap-2 items-center transition-all cursor-default hover-scale"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              {f.icon} {f.name}
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="max-h-[1396px] bg-[#0b0f10] text-white flex flex-col items-center py-10 px-6">
          {/* Hero */}
          <div className="w-full max-w-[1140px]">
            <div className="text-center mb-8 animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-4 hover-scale cursor-default">
                <FaRoad className="w-3 h-3" />
                Why Choose Us
              </span>
              <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
                Your Learning Journey Starts Here
              </h1>
              <p className="mt-4 text-[#bfc6c6] max-w-2xl mx-auto">
                Everything you need to create, manage, and track your learning roadmaps 
                with AI-powered assistance and collaboration features.
              </p>
            </div>

            {/* Content grid (masonry like) */}
            <div className="grid grid-cols-4 grid-rows-5 gap-6 min-h-[696px]">
              {/* central video large */}
              <div className="col-span-4 md:col-span-1 lg:col-span-2 row-span-2 animate-fade-in-up animate-delay-100">
                <div className="rounded-2xl bg-[#111418] p-6 h-full flex flex-col justify-center items-center shadow-inner border border-gray-800/50 hover-lift">
                  <div className="aspect-video w-full rounded-lg bg-gradient-to-br from-[#1f2526] to-[#0f1415] flex items-center justify-center">
                    <button className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full p-4 shadow-lg shadow-cyan-500/30 hover:scale-110 transition-transform">
                      <span className="text-white text-xl">▶</span>
                    </button>
                  </div>
                  <p className="mt-4 text-sm text-[#9ca3a3]">
                    See how to create your first learning roadmap
                  </p>
                </div>
              </div>
              
              {/* Stats highlight card */}
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-3 animate-fade-in-up animate-delay-200">
                <div
                  className="rounded-2xl bg-gradient-to-br from-[#00FFD1] to-[#00A3FF] text-black p-6 h-full shadow-lg 
                flex flex-col justify-between hover-lift animate-pulse-glow"
                >
                  <div className="text-4xl font-bold">+95%</div>
                  <div>
                    <h2 className="mt-4 font-semibold text-2xl">Learning Success</h2>

                    <p className="mt-2 text-sm opacity-80">
                      Students who follow structured roadmaps achieve their goals 
                      faster and more effectively.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2 animate-fade-in-up animate-delay-300">
                <div className="text-justify rounded-2xl bg-[#1a2021] h-full p-5 shadow-inner border border-gray-800/50 flex flex-col justify-between hover-lift">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-3">
                    <HiOutlineSparkles className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">AI Content Generation</h3>
                    <p className="text-gray-400 text-sm">Generate learning content automatically with our AI assistant.</p>
                  </div>
                </div>
              </div>

              {/* Left tall cyan card */}
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-3 animate-fade-in-up animate-delay-400">
                <div className="flex flex-col justify-between text-white rounded-2xl bg-gradient-to-b from-[#8B5CF6] to-[#6D28D9] p-6 h-full shadow-inner hover-lift">
                  <div className="text-4xl font-bold">∞</div>
                  <div>
                    <div className="mt-6 text-2xl font-semibold">Roadmaps</div>
                    <p className="mt-3 text-sm opacity-90">
                      Create unlimited learning paths with customizable nodes, 
                      progress tracking, and rich content.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2 animate-fade-in-right animate-delay-200">
                <div className="text-justify rounded-2xl bg-[#1a2021] h-full p-5 shadow-inner border border-gray-800/50 flex flex-col justify-between hover-lift">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-3">
                    <BsPeople className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Real-time Collaboration</h3>
                    <p className="text-gray-400 text-sm">Work together with your team on shared roadmaps.</p>
                  </div>
                </div>
              </div>
              
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2 animate-fade-in-right animate-delay-300">
                <div className="rounded-2xl bg-[#1a2021] h-full p-5 shadow-inner border border-gray-800/50 flex flex-col justify-between hover-lift">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center mb-3">
                    <MdOutlineTrackChanges className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Progress Tracking</h3>
                    <p className="text-gray-400 text-sm">Track your learning progress with visual indicators.</p>
                  </div>
                </div>
              </div>
              
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-2 animate-fade-in-right animate-delay-400">
                <div className="rounded-2xl bg-[#1a2021] h-full p-5 shadow-inner border border-gray-800/50 flex flex-col justify-between hover-lift">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center mb-3">
                    <HiOutlineAcademicCap className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Rich Learning Content</h3>
                    <p className="text-gray-400 text-sm">Add videos, images, code snippets, and more to your roadmaps.</p>
                  </div>
                </div>
              </div>
              
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-1 animate-fade-in-up animate-delay-500">
                <div className="rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner border border-gray-800/50 flex items-center gap-3 hover-lift">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                    <BsFileText className="text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-medium">Smart Notes</h3>
                    <p className="text-sm text-gray-400">Rich text editor with AI support</p>
                  </div>
                </div>
              </div>
              
              <div className="col-span-4 md:col-span-1 lg:col-span-1 row-span-1 animate-fade-in-up animate-delay-600">
                <div className="rounded-2xl bg-[#1a2021] h-full p-4 shadow-inner border border-gray-800/50 flex items-center gap-3 hover-lift">
                  <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
                    <MdOutlineEmail className="text-pink-400" />
                  </div>
                  <div>
                    <h3 className="font-medium">Share & Export</h3>
                    <p className="text-sm text-gray-400">Share roadmaps with anyone</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* bottom small chips */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <div className="rounded-xl bg-[#1a2021] p-4 shadow-inner border border-gray-800/50 min-w-[280px] flex items-center gap-3 animate-fade-in-up animate-delay-300 hover-lift">
                <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <AiOutlineThunderbolt className="text-yellow-400 text-xl" />
                </div>
                <div>
                  <h3 className="font-medium">Lightning Fast</h3>
                  <p className="text-sm text-gray-400">Optimized for speed</p>
                </div>
              </div>
              
              <div className="rounded-xl bg-[#1a2021] p-4 shadow-inner border border-gray-800/50 min-w-[280px] flex items-center gap-3 animate-fade-in-up animate-delay-400 hover-lift">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <AiOutlineFileDone className="text-green-400 text-xl" />
                </div>
                <div>
                  <h3 className="font-medium">Best Practices</h3>
                  <p className="text-sm text-gray-400">Built with modern standards</p>
                </div>
              </div>
              
              <div className="rounded-xl bg-[#1a2021] p-4 shadow-inner border border-gray-800/50 min-w-[280px] flex items-center gap-3 animate-fade-in-up animate-delay-500 hover-lift">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <BsRocket className="text-blue-400 text-xl" />
                </div>
                <div>
                  <h3 className="font-medium">Always Improving</h3>
                  <p className="text-sm text-gray-400">Regular updates & new features</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Demo Section */}
        <div className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12 animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm mb-4">
                <BsLightningCharge className="w-4 h-4" />
                Try It Yourself
              </span>
              <h2 className="text-4xl font-bold text-white mb-4">
                Interactive Roadmap Demo
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Experience the power of our roadmap builder. Drag nodes around, zoom in/out, 
                and click on topics to mark them as complete. This is just a taste of what you can create!
              </p>
            </div>

            {/* Interactive Flow Demo */}
            <div className="animate-fade-in-up animate-delay-200">
              <InteractiveDemo />
            </div>

            {/* CTA after demo */}
            <div className="text-center mt-10 animate-fade-in-up animate-delay-300">
              <p className="text-gray-400 mb-4">Ready to create your own learning journey?</p>
              <a 
                href="/auth/?section=sign-up" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] text-black font-semibold rounded-xl hover-scale hover-glow transition-all"
              >
                <FaRoad className="w-4 h-4" />
                Start Building Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
