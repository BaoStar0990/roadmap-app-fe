import { io } from "socket.io-client";

const socket = io("ws://localhost:3000");

socket.on("connect", () => {
  console.log("Connect succesfullly: ", socket.id);
});

export default socket;
