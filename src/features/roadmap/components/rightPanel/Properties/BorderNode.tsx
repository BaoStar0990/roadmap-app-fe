import ColorPicker from "./ColorPicker";
interface BorderNodeProps {
  color: string;
  onChange: (color: string) => void;
}

function BorderNode({ color, onChange }: BorderNodeProps) {
  return (
    <div>
      <div className="flex flex-row place-content-between">
        <div className="font-thin text-sm text-gray-600 text-[14px]">
          BORDER
        </div>
        <ColorPicker color={color} onChange={onChange} />
      </div>
    </div>
  );
}

export default BorderNode;
