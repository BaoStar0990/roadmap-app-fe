import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Roadmap" },
  { to: "/social", label: "Community" },
  { to: "/billing", label: "Plan" },
  { to: "/about", label: "About" },
];

function Navbar() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [underline, setUnderline] = useState({
    left: 0,
    width: 0,
    visible: false,
  });
  const location = useLocation();

  useEffect(() => {
    const idx = navItems.findIndex(
      (n) => n.to !== "#" && n.to === location.pathname
    );
    setActiveIndex(idx);
    // move underline to active
    requestAnimationFrame(() => moveUnderlineTo(idx, true));
  }, [location.pathname]);

  // Recompute position on window resize
  useEffect(() => {
    const onResize = () => {
      moveUnderlineTo(activeIndex, true);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex]);

  const moveUnderlineTo = (i: number, show = false): void => {
    const container = containerRef.current;
    if (!container) return;

    const links = Array.from(
      container.querySelectorAll("a[data-nav-index]")
    ) as HTMLAnchorElement[];
    if (i >= 0 && i < links.length) {
      const el = links[i];
      const elRect = el.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const left = elRect.left - containerRect.left;
      const width = elRect.width;
      setUnderline({ left, width, visible: show || true });
    } else {
      // hide underline
      setUnderline((s) => ({ ...s, visible: false }));
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative flex gap-8 justify-between items-center p-3 pl-5 pr-5 rounded-4xl bg-[#212A2B] shadow-lg"
      onMouseLeave={() => {
        if (activeIndex >= 0) moveUnderlineTo(activeIndex, true);
        else moveUnderlineTo(-1, false);
      }}
    >
      {navItems.map((item, i) => (
        <Link
          key={item.label}
          to={item.to}
          data-nav-index={i}
          onMouseEnter={() => moveUnderlineTo(i, true)}
          onClick={() => {
            setActiveIndex(i);
            moveUnderlineTo(i, true);
          }}
          className={
            "relative text-white cursor-pointer transition-opacity " +
            (i === activeIndex ? "opacity-100" : "opacity-90")
          }
        >
          {item.label}
        </Link>
      ))}

      <div
        style={{
          left: underline.left,
          width: underline.width,
          opacity: underline.visible ? 1 : 0,
        }}
        className="pointer-events-none  absolute -bottom-0.25 h-[2px] bg-[#157EFF] rounded transition-all duration-300"
      />
    </div>
  );
}

export default Navbar;
