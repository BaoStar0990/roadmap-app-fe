import Button from "../components/Button/Button";
import { FaCirclePlus } from "react-icons/fa6";

function Dashboard() {
  return (
    <div>
      <div
        className="absolute inset-0 position-fixed
       bg-[#0F1415] m-3 z-0 h-[564px] rounded-b-[32px] ml-10 mr-10"
      >
        <div className="relative overflow-hidden">
          <div
            className="absolute -top-1/2 left-1/2 -translate-x-1/2 
               w-[728px] h-[506px] 
               bg-gradient-to-b from-[#00FFD1] to-[#2400FF] 
               opacity-60 blur-3xl rounded-full"
          />
          <div
            className="relative w-[720px] left-1/2 -translate-x-1/2  
                        z-10 text-white pt-40 text-center flex flex-col items-center"
          >
            <p className="font-bold text-7xl mb-5">
              Everything About Website & Beyond
            </p>
            <p className="text-2xl w-[600px] ">
              Pellentesque vel consequat amet tincidunt sodales. Idetac
              tristique lectus sed eu consequat egestas dui faucibus.
            </p>
          </div>
        </div>
      </div>
      <div className="z-10 pt-[500px] m-10 pb-[40px]">
        <div className="flex flex-col mb-[30px]">
          <div className="text-white text-2xl font-bold text-center pb-[24px]">
            Your progress
          </div>
          <div
            className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1  gap-4 border-[#157EFF] border-solid 
             bg-[#0F1415] rounded-[32px] p-[40px] border-t-[1.5px] p-[40px]"
          >
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex justify-between items-center pb-[24px]">
            <div className="text-white text-2xl font-bold text-center">
              Your custom roadmaps
            </div>
            <Button
              text="Create"
              icon={<FaCirclePlus />}
              backgroundColor="#157EFF"
              textColor="#FFFFFF"
              paddingBottom={8}
              paddingTop={8}
              hoverColor="#157effda"
            />
          </div>

          <div
            className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4 border-[#157EFF] border-solid 
             bg-[#0F1415] rounded-[32px] p-[40px] border-t-[1.5px] p-[40px]"
          >
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
            <RoadmapItem />
          </div>
        </div>
      </div>
    </div>
  );
}

function RoadmapItem() {
  return (
    <div
      className="bg-[#212A2B] p-[24px] rounded-[24px] shadow-inner cursor-pointer"
      style={{
        boxShadow:
          "inset 0 2px 6px rgba(255, 255, 255, 0.1), inset 0 -2px 6px rgba(0, 0, 0, 0.5)",
      }}
    >
      <div className="text-white font-[26px] font-bold pb-2">
        Why Every Brand Needs a Design System for Strategic Business
      </div>
      <div className="flex gap-3">
        <div className="flex gap-1 items-center">
          <img
            src="/images/avatar.png"
            className="rounded-full w-[20px] h-[20px]"
          />
          <div className="text-[#6C8184]">Xuan Huong</div>
        </div>

        <div className="text-[#6C8184]">Category</div>
        <div className="text-[#6C8184]">12 module</div>
      </div>
    </div>
  );
}

export default Dashboard;
