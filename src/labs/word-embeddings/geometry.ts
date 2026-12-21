import type { EmbeddingSet } from "./dataset";
import { distortion, pca, type Distortion, type Projection } from "./engine";
import { toViewport, type Viewport } from "./view";

export interface UniverseGeometry {
  readonly projection: Projection;
  readonly distortion: Distortion;
  /** Screen-space frame and point positions, sized to the data's own extent. */
  readonly viewport: Viewport;
}

/** Everything the map draws, from the vectors. About a quarter of a second of arithmetic. */
export function geometryOf({ vectors, count, dimensions }: EmbeddingSet): UniverseGeometry {
  const projection = pca(vectors, count, dimensions, 2);
  return {
    projection,
    distortion: distortion(vectors, count, dimensions, projection),
    viewport: toViewport(projection, count),
  };
}
