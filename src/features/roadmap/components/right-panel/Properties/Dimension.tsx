import { useEffect, useState } from "react";

interface DimensionProps {
  position?: {
    x?: number | undefined;
    y?: number | undefined;
  };
  measured?: {
    width?: number | undefined;
    height?: number | undefined;
  };
  onPositionChange?: (pos: { x: number; y: number }) => void;
  onMeasuredChange?: (mea: { w: number; h: number }) => void;
}
const round = (value?: number, decimals = 1) => {
  if (value === undefined || isNaN(value)) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
};

function Dimension({
  measured,
  position,
  onPositionChange,
  onMeasuredChange,
}: DimensionProps) {
  const [x, setX] = useState(round(position?.x, 1));
  const [y, setY] = useState(round(position?.y, 1));

  const [w, setW] = useState(round(measured?.width, 1));
  const [h, setH] = useState(round(measured?.height, 1));

  useEffect(() => {
    const pos = { x, y };
    if (onPositionChange) onPositionChange(pos);
  }, [x, y]);

  useEffect(() => {
    const mea = { w, h };
    if (onMeasuredChange) onMeasuredChange(mea);
  }, [w, h]);

  return (
    <div className="grid grid-flow-row grid-cols-2 gap-4">
      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">X</div>
        <input
          className="min-w-15"
          type="number"
          value={round(position?.x, 1)}
          onChange={(e) => {
            setX(Number(e.target.value));
          }}
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">Y</div>
        <input
          className="min-w-15"
          type="number"
          value={round(position?.y, 1)}
          onChange={(e) => {
            setY(Number(e.target.value));
          }}
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">W</div>
        <input
          className="min-w-15"
          type="number"
          value={round(measured?.width, 1)}
          onChange={(e) => {
            setW(Number(e.target.value));
          }}
        />
      </div>
      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">H</div>
        <input
          className="min-w-15"
          type="number"
          value={round(measured?.height, 1)}
          onChange={(e) => {
            setH(Number(e.target.value));
          }}
        />
      </div>
    </div>
  );
}

export default Dimension;
