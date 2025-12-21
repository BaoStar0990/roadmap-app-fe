import { useEffect } from "react";

type OnReturnCallback = () => void;

export function useSwitchTabDetect(onReturn: OnReturnCallback): void {
  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null;

    const handleVisibilityChange = (): void => {
      if (document.visibilityState === "hidden") {
        // Start timer when user leaves the tab
        timeoutId = setTimeout(() => {
          onReturn();
        }, 30000);
      } else {
        // Clear timeout if user returns before 30s
        if (timeoutId) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [onReturn]);
}