import { h } from "preact"

const LINK_ICON = [
  h("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }),
  h("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }),
]

const SHARE_LINK_CSS = `
.share-button {
  background-color: var(--highlight);
  border: 1px solid transparent;
  border-radius: 5px;
  cursor: pointer;
  color: var(--secondary);
  padding: 0.3rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}
.share-button:hover {
  background-color: var(--lightgray);
  color: var(--tertiary);
}
.share-button:focus-visible {
  outline: none;
  border: 1px solid var(--tertiary);
}
`

const SHARE_LINK_SCRIPT = `
const ready = new WeakSet()

function createCheckIcon() {
  const ns = "http://www.w3.org/2000/svg"
  const svg = document.createElementNS(ns, "svg")
  svg.setAttribute("width", "20")
  svg.setAttribute("height", "20")
  svg.setAttribute("viewBox", "0 0 24 24")
  svg.setAttribute("fill", "none")
  svg.setAttribute("stroke", "var(--tertiary)")
  svg.setAttribute("stroke-width", "2")
  svg.setAttribute("stroke-linecap", "round")
  svg.setAttribute("stroke-linejoin", "round")
  const polyline = document.createElementNS(ns, "polyline")
  polyline.setAttribute("points", "20 6 9 17 4 12")
  svg.appendChild(polyline)
  return svg
}

function setupShareLinks(root = document) {
  for (const btn of root.querySelectorAll(".share-button")) {
    if (ready.has(btn)) continue
    ready.add(btn)
    const onClick = () => {
      const url = btn.getAttribute("data-share-url")
      if (!url || !navigator.clipboard) return
      const original = Array.from(btn.childNodes).map((n) => n.cloneNode(true))
      navigator.clipboard
        .writeText(url)
        .then(() => {
          btn.replaceChildren(createCheckIcon())
          window.setTimeout(() => {
            btn.replaceChildren(...original.map((n) => n.cloneNode(true)))
          }, 2000)
        })
        .catch((err) => {
          console.error("Failed to copy share link", err)
        })
    }
    btn.addEventListener("click", onClick)
    window.addCleanup(() => {
      btn.removeEventListener("click", onClick)
      ready.delete(btn)
    })
  }
}

document.addEventListener("nav", () => setupShareLinks())
document.addEventListener("render", () => setupShareLinks())
document.addEventListener("popover", (e) => {
  if (e.detail?.element) setupShareLinks(e.detail.element)
})
`

let configuredBaseUrl = "https://mohan.is-a.dev/curiosity"

export function ShareLink(userOpts) {
  const baseUrl = (
    userOpts && typeof userOpts.baseUrl === "string" && userOpts.baseUrl.length > 0
      ? userOpts.baseUrl
      : configuredBaseUrl
  ).replace(/\/+$/, "")
  const host = baseUrl.replace(/^https?:\/\//, "").split("/")[0]

  const Component = ({ fileData, displayClass }) => {
    const slug = fileData.slug === "index" ? "" : fileData.slug
    const shareUrl = `${baseUrl}/${slug}`
    const cls = [displayClass, "share-button"].filter(Boolean).join(" ")

    return h(
      "button",
      {
        type: "button",
        class: cls,
        "data-share-url": shareUrl,
        "aria-label": "Copy sharing link",
        title: `Copy sharing link (${host})`,
      },
      h(
        "svg",
        {
          xmlns: "http://www.w3.org/2000/svg",
          width: "20",
          height: "20",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true",
        },
        LINK_ICON,
      ),
    )
  }

  Component.css = SHARE_LINK_CSS
  Component.afterDOMLoaded = SHARE_LINK_SCRIPT
  return Component
}

export function setConfiguredBaseUrl(url) {
  if (typeof url === "string" && url.length > 0) {
    configuredBaseUrl = url.replace(/\/+$/, "")
  }
}
