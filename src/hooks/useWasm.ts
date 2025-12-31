import { useState, useEffect } from "react";
export default function useWasm() {
  const [wasm, setWasm] = useState<any>(null);
  useEffect(() => {
    async function loadWasm() {
      try {
        const wasmModule = await import("@/wasm-math/wasm_math");
        // Ensure the module is initialized (the default export is the init function)
        if (typeof wasmModule.default === "function") {
          await wasmModule.default();
        }
        // After init, the wrapper/query functions will work (they read from the internal `wasm`)
        setWasm(wasmModule);
      } catch (err) {
        console.error("Failed to load WASM:", err);
      }
    }
    loadWasm();
  }, []);
  return wasm;
}