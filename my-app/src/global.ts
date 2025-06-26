declare global {
  interface Window {
    smack_tools_engine_object?: {
      url: string;
      nonce: string;
      imagePath: string;
    };
  }
}

export {};
