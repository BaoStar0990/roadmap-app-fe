import { io, Socket } from 'socket.io-client';

const URL = import.meta.env.VITE_SOCKET_SERVICE;

// Sử dụng object để giữ reference, đảm bảo các module khác luôn lấy được socket mới nhất
const socketManager = {
  socket: null as Socket | null,
};

function createSocketConnection(): Socket {
  const newSocket = io(`${URL}`, {
    path: '/socket-io-roadmap/socket.io/',
    transports: ['websocket', 'polling'],
    withCredentials: true,
  });

  newSocket.on('connect', () => {
    console.log('Socket connected successfully:', newSocket.id);
  });

  newSocket.on('disconnect', (reason) => {
    console.log('Socket disconnected:', reason);
  });

  return newSocket;
}

// Khởi tạo socket lần đầu
socketManager.socket = createSocketConnection();

/**
 * Reconnect socket với cookie mới.
 * Gọi function này khi user đăng nhập hoặc đăng xuất để đảm bảo
 * socket sử dụng đúng token authentication.
 */
export function reconnectSocket(): void {
  console.log('Reconnecting socket with new credentials...');

  // Disconnect socket hiện tại
  if (socketManager.socket?.connected) {
    socketManager.socket.disconnect();
  }

  // Tạo connection mới với cookie mới
  socketManager.socket = createSocketConnection();

  // Connect
  socketManager.socket.connect();
}

/**
 * Disconnect socket hoàn toàn.
 * Gọi khi user đăng xuất.
 */
export function disconnectSocket(): void {
  console.log('Disconnecting socket...');
  if (socketManager.socket?.connected) {
    socketManager.socket.disconnect();
  }
}

/**
 * Lấy socket instance hiện tại.
 */
export function getSocket(): Socket {
  if (!socketManager.socket) {
    socketManager.socket = createSocketConnection();
  }
  return socketManager.socket;
}

// Export socket như một getter để luôn lấy socket mới nhất
// Sử dụng Proxy để các module import default luôn lấy socket hiện tại
const socketProxy = new Proxy({} as Socket, {
  get(_target, prop: keyof Socket) {
    const currentSocket = getSocket();
    const value = currentSocket[prop];
    if (typeof value === 'function') {
      return value.bind(currentSocket);
    }
    return value;
  },
});

export default socketProxy;
