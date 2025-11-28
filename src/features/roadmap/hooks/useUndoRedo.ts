import { useCallback, useRef, useState } from 'react';
import type { Edge, Node } from '@xyflow/react';

interface HistoryState {
  nodes: Node[];
  edges: Edge[];
}

interface UseUndoRedoOptions {
  maxHistorySize?: number;
}

interface UseUndoRedoReturn {
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  takeSnapshot: () => void;
}

export function useUndoRedo(
  nodes: Node[],
  edges: Edge[],
  setNodes: (nodes: Node[]) => void,
  setEdges: (edges: Edge[]) => void,
  options: UseUndoRedoOptions = {}
): UseUndoRedoReturn {
  const { maxHistorySize = 50 } = options;

  // Sử dụng ref để tránh re-render không cần thiết
  const historyRef = useRef<HistoryState[]>([]);
  const futureRef = useRef<HistoryState[]>([]);
  const [, forceUpdate] = useState(0);

  // Flag để bỏ qua snapshot khi đang undo/redo
  const isUndoRedoRef = useRef(false);

  // Chụp snapshot hiện tại
  const takeSnapshot = useCallback(() => {
    // Không chụp snapshot khi đang thực hiện undo/redo
    if (isUndoRedoRef.current) return;

    const currentState: HistoryState = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };

    // Thêm vào history
    historyRef.current = [
      ...historyRef.current.slice(-maxHistorySize + 1),
      currentState,
    ];

    // Xóa future khi có thay đổi mới
    futureRef.current = [];

    forceUpdate((n) => n + 1);
  }, [nodes, edges, maxHistorySize]);

  // Undo - quay lại trạng thái trước
  const undo = useCallback(() => {
    if (historyRef.current.length === 0) return;

    isUndoRedoRef.current = true;

    // Lưu trạng thái hiện tại vào future
    const currentState: HistoryState = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };
    futureRef.current = [currentState, ...futureRef.current];

    // Lấy trạng thái trước đó
    const previousState = historyRef.current[historyRef.current.length - 1];
    historyRef.current = historyRef.current.slice(0, -1);

    // Áp dụng trạng thái
    setNodes(previousState.nodes);
    setEdges(previousState.edges);

    forceUpdate((n) => n + 1);

    // Reset flag sau một tick
    setTimeout(() => {
      isUndoRedoRef.current = false;
    }, 0);
  }, [nodes, edges, setNodes, setEdges]);

  // Redo - quay lại trạng thái sau
  const redo = useCallback(() => {
    if (futureRef.current.length === 0) return;

    isUndoRedoRef.current = true;

    // Lưu trạng thái hiện tại vào history
    const currentState: HistoryState = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };
    historyRef.current = [...historyRef.current, currentState];

    // Lấy trạng thái tiếp theo
    const nextState = futureRef.current[0];
    futureRef.current = futureRef.current.slice(1);

    // Áp dụng trạng thái
    setNodes(nextState.nodes);
    setEdges(nextState.edges);

    forceUpdate((n) => n + 1);

    // Reset flag sau một tick
    setTimeout(() => {
      isUndoRedoRef.current = false;
    }, 0);
  }, [nodes, edges, setNodes, setEdges]);

  return {
    undo,
    redo,
    canUndo: historyRef.current.length > 0,
    canRedo: futureRef.current.length > 0,
    takeSnapshot,
  };
}
