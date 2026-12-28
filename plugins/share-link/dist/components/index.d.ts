import type { QuartzComponentConstructor } from "@quartz-community/types"

export interface ShareLinkOptions {
  baseUrl?: string
}

export declare const ShareLink: QuartzComponentConstructor<Partial<ShareLinkOptions>>
export declare function setConfiguredBaseUrl(url: string): void
