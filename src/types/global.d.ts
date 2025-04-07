
declare global {
  interface Window {
    google: {
      maps: {
        event: {
          trigger: (element: HTMLElement, eventName: string) => void;
        };
      };
    };
  }
}

export {};
