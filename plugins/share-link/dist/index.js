export { ShareLink } from "./components/index.js"
import { setConfiguredBaseUrl } from "./components/index.js"

export function init(options) {
  if (options && typeof options.baseUrl === "string" && options.baseUrl.length > 0) {
    setConfiguredBaseUrl(options.baseUrl)
  }
}
