import flatMinimalThumb from "../assets/showcase/flat-minimal.webp";
import neoThumb from "../assets/showcase/neo-brutalist.webp";
import neonThumb from "../assets/showcase/neon-gradient.webp";

/* One thumbnail per preset lane, shared by the preset showcase card and the
   home style gallery. The custom slot has no lane shot of its own. */
export const STYLE_THUMBS: Record<string, string> = {
  "neo-brutalist": neoThumb,
  "neon-gradient": neonThumb,
  "flat-minimal": flatMinimalThumb,
};
