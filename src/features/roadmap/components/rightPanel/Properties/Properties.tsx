import { useState } from "react";
import type { Topic } from "../../../types/Node";
import NodeColor from "./NodeColor";
import BackgroundNode from "./BackgroundNode";
import BorderNode from "./BorderNode";

function Properties(props: Topic) {
  const { id, data } = props;
  const [text, setText] = useState(data.label || "");
  const [bgColor, setBgColor] = useState(
    data?.styles?.backgroundColor || "#fbbf24"
  );
  const [borderColor, setborderColor] = useState(
    data?.styles?.borderColor || "black"
  );

  const handleSetBgColor = (color: string) => {
    setBgColor(color);
    data.onBgColorChange?.(id, color);
  };
  const handleSetBorderColor = (color: string) => {
    setborderColor(color);
    data?.onBorderColorChange?.(id, color);
  };
  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="font-thin text-sm text-gray-600 text-[14px]">LABEL</div>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => data.onLabelChange?.(id, text || "")}
          className="w-full p-2 border border-gray-300 rounded-md mt-1"
        />
      </div>
      <div>
        <div className="font-thin text-sm text-gray-600 text-[14px]">
          NODE COLOR
        </div>
        <NodeColor
          bgColor={bgColor}
          borderColor={borderColor}
          onChangeBg={handleSetBgColor}
          onChangeBorder={handleSetBorderColor}
        />
      </div>
      <BackgroundNode color={bgColor} onChange={handleSetBgColor} />
      <BorderNode color={borderColor} onChange={handleSetBorderColor} />
    </div>
  );
}

export default Properties;
