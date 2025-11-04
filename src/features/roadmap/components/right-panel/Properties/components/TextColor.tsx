import ColorPicker from "../ColorPicker";

function TextColor({
  color,
  onChange,
}: {
  color: string;
  onChange: (color: string) => void;
}) {
  return (
    <div>
      <div className="flex flex-row place-content-between">
        <div className="font-thin text-sm text-gray-600 text-[14px]">TEXT</div>
        <ColorPicker color={color} onChange={onChange} />
      </div>
    </div>
  );
}

export default TextColor;
