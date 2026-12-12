import init, { solve_packing } from "./pkg/tud_optimization_algorithms.js";

const ready = init();

self.onmessage = async (event) => {
  const { id, n, min1, max1, min2, max2, l, seed, algo, finalOnly } = event.data;
  try {
    await ready;
    const json = solve_packing(
      Number(n),
      Number(min1),
      Number(max1),
      Number(min2),
      Number(max2),
      Number(l),
      BigInt(seed),
      String(algo),
      Boolean(finalOnly)
    );
    self.postMessage({ id, json });
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    self.postMessage({ id, error });
  }
};
