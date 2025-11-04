import { io } from "socket.io-client";

const URL = import.meta.env.VITE_SOCKET_SERVICE;

const socket = io(`${URL}`, {
  path: "/socket-io-roadmap/socket.io/",
  transports: ["websocket", "polling"],
  withCredentials: true,
});

socket.on("connect", () => {
  console.log("Connect succesfullly: ", socket.id);
});

export default socket;
