import { GEO_SOURCE } from "./GeoMap";
import { GeoMapLazy } from "./GeoMapLazy";
import { GeographyPanel } from "./GeographyPanel";

export function Geography() {
  return (
    <section className="section dark env-forest geo" data-chapter="05 / 10 · Géographie" data-tone="dark" aria-labelledby="geo-title">
      <GeographyPanel source={GEO_SOURCE}>
        <GeoMapLazy />
      </GeographyPanel>
    </section>
  );
}
