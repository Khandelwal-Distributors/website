// Registry of prerendered pages (redesigned product pages and jobs) for scripts/generate-meta-html.mjs.
// Each entry overrides that route's meta and bakes its JSON-LD and a plain-HTML
// summary into the built HTML. Add a page here when it gets its own SEO module.
import { VRV_META, buildVrvJsonLd, renderVrvHtml } from "./vrv";
import { HEAT_PUMP_META, buildHeatPumpJsonLd, renderHeatPumpHtml } from "./heat-pump";
import { COLD_ROOM_META, buildColdRoomJsonLd, renderColdRoomHtml } from "./cold-room";
import { DUCTABLE_META, buildDuctableJsonLd, renderDuctableHtml } from "./ductable";
import { AHU_META, buildAhuJsonLd, renderAhuHtml } from "./ahu";
import { CASSETTE_META, buildCassetteJsonLd, renderCassetteHtml } from "./cassette";
import { CHILLER_META, buildChillerJsonLd, renderChillerHtml } from "./chillers";
import { FLOOR_STANDING_META, buildFloorStandingJsonLd, renderFloorStandingHtml } from "./floor-standing";
import { VENTILATION_META, buildVentilationJsonLd, renderVentilationHtml } from "./ventilation";
import { STABILIZERS_META, buildStabilizersJsonLd, renderStabilizersHtml } from "./stabilizers";
import { JOBS_META, buildJobJsonLd, buildJobsIndexJsonLd, jobMeta, renderJobHtml, renderJobsHtml } from "./jobs";
import { JOBS } from "@/data/jobs";
import { jsonLdString } from "@/lib/product-jsonld";

export interface PrerenderedPage {
  path: string;
  title: string;
  description: string;
  /** Site-relative social image. */
  ogImage: string;
  jsonLd: () => string;
  html: () => string;
}

export const PRERENDERED_PAGES: PrerenderedPage[] = [
  { ...VRV_META, jsonLd: () => jsonLdString(buildVrvJsonLd()), html: renderVrvHtml },
  { ...HEAT_PUMP_META, jsonLd: () => jsonLdString(buildHeatPumpJsonLd()), html: renderHeatPumpHtml },
  { ...COLD_ROOM_META, jsonLd: () => jsonLdString(buildColdRoomJsonLd()), html: renderColdRoomHtml },
  { ...VENTILATION_META, jsonLd: () => jsonLdString(buildVentilationJsonLd()), html: renderVentilationHtml },
  { ...AHU_META, jsonLd: () => jsonLdString(buildAhuJsonLd()), html: renderAhuHtml },
  { ...DUCTABLE_META, jsonLd: () => jsonLdString(buildDuctableJsonLd()), html: renderDuctableHtml },
  { ...CASSETTE_META, jsonLd: () => jsonLdString(buildCassetteJsonLd()), html: renderCassetteHtml },
  { ...CHILLER_META, jsonLd: () => jsonLdString(buildChillerJsonLd()), html: renderChillerHtml },
  { ...FLOOR_STANDING_META, jsonLd: () => jsonLdString(buildFloorStandingJsonLd()), html: renderFloorStandingHtml },
  { ...STABILIZERS_META, jsonLd: () => jsonLdString(buildStabilizersJsonLd()), html: renderStabilizersHtml },
  { ...JOBS_META, jsonLd: () => jsonLdString(buildJobsIndexJsonLd()), html: renderJobsHtml },
  ...JOBS.map((j) => ({ ...jobMeta(j), jsonLd: () => jsonLdString(buildJobJsonLd(j)), html: () => renderJobHtml(j) })),
];
