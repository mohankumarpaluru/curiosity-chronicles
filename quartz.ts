import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"
import type { QuartzComponent } from "./quartz/components/types"

// Register Vercel Speed Insights via Quartz's official component resource pipeline
// so Body.tsx stays identical to upstream and no npm runtime package is needed.
const VercelSpeedInsights: QuartzComponent = () => null
VercelSpeedInsights.beforeDOMLoaded = `
  window.si = window.si || function () { (window.siq = window.siq || []).push(arguments); };
`
VercelSpeedInsights.afterDOMLoaded = `
  if (!window.quartzOffline && !document.querySelector('script[src="/_vercel/speed-insights/script.js"]')) {
    const siScript = document.createElement("script");
    siScript.src = "/_vercel/speed-insights/script.js";
    siScript.defer = true;
    document.head.appendChild(siScript);
  }
`
componentRegistry.register("VercelSpeedInsights", () => VercelSpeedInsights, "local:speed-insights")

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
