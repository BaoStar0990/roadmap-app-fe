import { StorageKeys } from "../constants/storage-key";
import socket from "./socket";

const COLORS = ["#F54927", "#F5276C", "#F5B027", "#009AEB", "#18DD39"];
const svgNS = "http://www.w3.org/2000/svg";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mouseSender(room: string, reactFlowInstance: any) {
  const profile = JSON.parse(localStorage.getItem(StorageKeys.PROFILE) || "{}");
  const name = profile.firstName + " " + profile.lastName;
  const userId = profile.id;

  const handleMove = (e: MouseEvent) => {
    if (!reactFlowInstance) return;

    // Convert từ tọa độ màn hình sang tọa độ flow
    const flowPos = reactFlowInstance.screenToFlowPosition({
      x: e.clientX,
      y: e.clientY,
    });

    socket.emit("update_move_mouse_roadmap", {
      x: flowPos.x,
      y: flowPos.y,
      userId: userId,
      name,
      roadmapId: room,
    });
  };

  document.addEventListener("mousemove", handleMove);
  return () => document.removeEventListener("mousemove", handleMove);
}

export function createMouse(userId: string, name: string) {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  // tính độ dài name
  let usernameSlice = name;
  let textLength = name.length * 7;
  if (textLength > 100) {
    usernameSlice = name.slice(0, 100 / 7) + "...";
    textLength = (usernameSlice.length - 1) * 7;
  }
  // SVG wrapper
  const pointerSvg = document.createElementNS(svgNS, "svg");

  pointerSvg.setAttribute("data-socket-id", userId);
  console.log("create mousse", userId);
  pointerSvg.setAttribute("height", "24");
  pointerSvg.style.position = "absolute";
  pointerSvg.style.pointerEvents = "none";
  pointerSvg.style.zIndex = "999";

  // Nhóm icon + text
  const group = document.createElementNS(svgNS, "g");

  // Icon pointer
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    "M7.92098 2.29951C6.93571 1.5331 5.5 2.23523 5.5 3.48349V20.4923C5.5 21.9145 7.2945 22.5382 8.17661 21.4226L12.3676 16.1224C12.6806 15.7267 13.1574 15.4958 13.6619 15.4958H20.5143C21.9425 15.4958 22.5626 13.6887 21.4353 12.8119L7.92098 2.29951Z"
  );
  path.setAttribute("fill", COLORS[randomIndex]);

  // Nền text (tính width theo chữ)
  const rect = document.createElementNS(svgNS, "rect");
  rect.setAttribute("x", "30"); // bắt đầu sau icon
  rect.setAttribute("y", "0");
  rect.setAttribute("rx", "7"); // bo tròn
  rect.setAttribute("ry", "7");
  rect.setAttribute("width", `${textLength + 10}`);
  rect.setAttribute("height", "20");
  rect.setAttribute("fill", COLORS[randomIndex]);

  // Text
  const text = document.createElementNS(svgNS, "text");
  text.setAttribute("x", "37");
  text.setAttribute("y", "14");
  text.setAttribute("fill", "white");
  text.setAttribute("font-size", "12");
  text.textContent = name;

  group.appendChild(path);
  group.appendChild(rect);
  group.appendChild(text);

  pointerSvg.appendChild(group);
  return pointerSvg;
}
