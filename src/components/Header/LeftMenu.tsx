import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

type LeftMenuProps = {
  onOpen?: (open: boolean) => void;
};

function LeftMenu({ onOpen }: LeftMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutSide(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onOpen?.(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutSide);
    return () => {
      document.removeEventListener("mousedown", handleClickOutSide);
    };
  }, [onOpen]);
  return (
    <div
      ref={ref}
      className="fixed right-0 top-4  bg-blue-500 flex flex-col gap-2 p-3 rounded-lg shadow-lg"
    >
      <Link to="/" className="text-white hover:underline">
        Home
      </Link>
      <Link to="/dashboard" className="text-white hover:underline">
        Roadmap
      </Link>
      <Link to="/social" className="text-white hover:underline">
        Community
      </Link>
      <Link to="/account/profile" className="text-white hover:underline">
        Profile
      </Link>
      <Link to="/about" className="text-white hover:underline">
        About
      </Link>
    </div>
  );
}

export default LeftMenu;
