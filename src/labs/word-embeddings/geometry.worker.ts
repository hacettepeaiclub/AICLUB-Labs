import type { EmbeddingSet } from "./dataset";
import { geometryOf } from "./geometry";

self.onmessage = ({ data }: MessageEvent<EmbeddingSet>) => {
  self.postMessage(geometryOf(data));
};
