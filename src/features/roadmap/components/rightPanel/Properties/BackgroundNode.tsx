import ColorPicker from "./ColorPicker";

interface BackgroundNodeProps {
  color: string;
  onChange: (color: string) => void;
}
function BackgroundNode({ color, onChange }: BackgroundNodeProps) {
  return (
    <div>
      <div className="flex flex-row place-content-between">
        <div className="font-thin text-sm text-gray-600 text-[14px]">FILL</div>
        <ColorPicker color={color} onChange={onChange} />
      </div>
    </div>
  );
}

export default BackgroundNode;
