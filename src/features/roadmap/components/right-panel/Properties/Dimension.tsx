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
  const [x, setX] = useState<number>(round(position?.x, 1));
  const [y, setY] = useState<number>(round(position?.y, 1));
  const [w, setW] = useState<number>(round(measured?.width, 1));
  const [h, setH] = useState<number>(round(measured?.height, 1));

  useEffect(() => {
    const active = document.activeElement as HTMLElement | null;
    const isInputFocused =
      active?.tagName === "INPUT" && active.closest(".dimension-root");

    if (!isInputFocused) {
      setX(round(position?.x, 1));
      setY(round(position?.y, 1));
      setW(round(measured?.width, 1));
      setH(round(measured?.height, 1));
    }
  }, [position?.x, position?.y, measured?.width, measured?.height]);

  const handleXBlur = () => {
    if (onPositionChange) onPositionChange({ x, y });
  };
  const handleYBlur = () => {
    if (onPositionChange) onPositionChange({ x, y });
  };
  const handleWBlur = () => {
    if (onMeasuredChange) onMeasuredChange({ w, h });
  };
  const handleHBlur = () => {
    if (onMeasuredChange) onMeasuredChange({ w, h });
  };

  return (
    <div className="grid grid-flow-row grid-cols-2 gap-4 dimension-root">
      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">X</div>
        <input
          className="min-w-15"
          type="number"
          value={Number.isFinite(x) ? x : ""}
          onChange={(e) => {
            const val = e.target.value === "" ? 0 : Number(e.target.value);
            setX(val);
          }}
          onBlur={handleXBlur}
        />
      </div>

      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">Y</div>
        <input
          className="min-w-15"
          type="number"
          value={Number.isFinite(y) ? y : ""}
          onChange={(e) => {
            const val = e.target.value === "" ? 0 : Number(e.target.value);
            setY(val);
          }}
          onBlur={handleYBlur}
        />
      </div>

      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">W</div>
        <input
          className="min-w-15"
          type="number"
          value={Number.isFinite(w) ? w : ""}
          onChange={(e) => {
            const val = e.target.value === "" ? 0 : Number(e.target.value);
            setW(val);
          }}
          onBlur={handleWBlur}
        />
      </div>

      <div className="flex flex-row items-center gap-2">
        <div className="font-thin text-sm text-gray-600 text-[14px]">H</div>
        <input
          className="min-w-15"
          type="number"
          value={Number.isFinite(h) ? h : ""}
          onChange={(e) => {
            const val = e.target.value === "" ? 0 : Number(e.target.value);
            setH(val);
          }}
          onBlur={handleHBlur}
        />
      </div>
    </div>
  );
}

export default Dimension;
