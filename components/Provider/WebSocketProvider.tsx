"use client";

import { WebSocketContextType, WebSocketProviderProps } from "@/types/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const WebSocketContext = createContext<WebSocketContextType | null>(null);

export const WebSocketProvider = ({
  children,
  workspaceId,
  userId,
}: WebSocketProviderProps) => {
  const [wsConnected, setWsConnected] = useState<null | boolean>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const listenersRef = useRef<Map<string, Set<(payload: any) => void>>>(
    new Map(),
  );

  useEffect(() => {
    if (!workspaceId || !userId) return;

    const wsUri = process.env.NEXT_PUBLIC_WS_URL;
    if (!wsUri) {
      console.error("NEXT_PUBLIC_WS_URL is not configured.");
      setWsConnected(false);
      return;
    }

    let disposed = false;
    let retryDelay = 1000;
    let ws: WebSocket | null = null;

    const connect = () => {
      if (disposed) return;

      const socket = new WebSocket(wsUri);
      ws = socket;
      wsRef.current = socket;

      socket.onopen = () => {
        retryDelay = 1000;
        setWsConnected(true);
        socket.send(JSON.stringify({ type: "SUBSCRIBE", workspaceId, userId }));
      };

      socket.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          const { eventType, payload } = data;

          if (eventType && listenersRef.current.has(eventType)) {
            listenersRef.current.get(eventType)?.forEach((callback) => callback(payload));
          }
        } catch (error) {
          console.error("Failed to parse incoming WebSocket message:", error);
        }
      };

      socket.onclose = () => {
        if (wsRef.current === socket) wsRef.current = null;
        setWsConnected(false);
        if (disposed) return;

        reconnectTimerRef.current = setTimeout(connect, retryDelay);
        retryDelay = Math.min(retryDelay * 2, 30000);
      };

      socket.onerror = (err) => {
        console.error("WebSocket encountered an error:", err);
      };
    };

    connect();

    return () => {
      disposed = true;
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
      ws?.close();
      wsRef.current = null;
    };
  }, [workspaceId, userId]);

  const subscribe = useCallback(
    (eventType: string, callback: (payload: any) => void) => {
      if (!listenersRef.current.has(eventType)) {
        listenersRef.current.set(eventType, new Set());
      }
      listenersRef.current.get(eventType)!.add(callback);

      return () => {
        const callbacks = listenersRef.current.get(eventType);
        if (callbacks) {
          callbacks.delete(callback);
          if (callbacks.size === 0) {
            listenersRef.current.delete(eventType);
          }
        }
      };
    },
    [],
  );

  return (
    <WebSocketContext.Provider value={{ wsConnected, subscribe }}>
      {children}
    </WebSocketContext.Provider>
  );
};

export function useWebSocket() {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error("useWebSocket must be used within a WebSocketProvider");
  }
  return context;
}
