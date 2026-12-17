/**
 * Written by scripts/optimize-images.mjs: every picture has an entry shaped for <Img/>:
 *   <Img {...assets["hero"]} sizes="100vw" priority />
 * Re-run the script when pictures change instead of editing this file.
 */
export interface Asset {
  src: string;
  alt: string;
  width: number;
  height: number;
  sources?: { type: string; srcSet: string }[];
  blur?: string;
}

export const assets = {
  "doctor-desk": {
    "src": "/assets/doctor-desk-1200.webp",
    "alt": "Dr. Usama Younas sitting at a desk and smiling, with children's drawings and toys behind",
    "width": 1200,
    "height": 1500,
    "sources": [
      {
        "type": "image/avif",
        "srcSet": "/assets/doctor-desk-480.avif 480w, /assets/doctor-desk-800.avif 800w, /assets/doctor-desk-1200.avif 1200w, /assets/doctor-desk-1600.avif 1600w"
      },
      {
        "type": "image/webp",
        "srcSet": "/assets/doctor-desk-480.webp 480w, /assets/doctor-desk-800.webp 800w, /assets/doctor-desk-1200.webp 1200w, /assets/doctor-desk-1600.webp 1600w"
      }
    ],
    "blur": "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAUABADASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAMBAgT/xAAgEAACAQQCAwEAAAAAAAAAAAABAgMABBEhEzFBUWHw/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQP/xAAXEQEBAQEAAAAAAAAAAAAAAAARAAEx/9oADAMBAAIRAxEAPwDdzGO2llgQOeTAyMAdbNPt7gPChnCJISV0dN9FRNGDCYj3Jtsnx+xSks0ayMBAZguUdvfdBs4cqX8jrGAHOB4pVrcSuhUucH0KKKm61TC//9k="
  },
  "doctor-headshot": {
    "src": "/assets/doctor-headshot-960.webp",
    "alt": "Dr. Usama Younas smiling",
    "width": 960,
    "height": 960,
    "sources": [
      {
        "type": "image/avif",
        "srcSet": "/assets/doctor-headshot-480.avif 480w, /assets/doctor-headshot-800.avif 800w, /assets/doctor-headshot-960.avif 960w"
      },
      {
        "type": "image/webp",
        "srcSet": "/assets/doctor-headshot-480.webp 480w, /assets/doctor-headshot-800.webp 800w, /assets/doctor-headshot-960.webp 960w"
      }
    ],
    "blur": "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAQABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAID/8QAIBAAAQMEAgMAAAAAAAAAAAAAAgEDEgAEEXEi0QUyUf/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFhEAAwAAAAAAAAAAAAAAAAAAABEh/9oADAMBAAIRAxEAPwBl44601i3iJkcZkmUFPuKrx7rrjZjcqhEJYQ0GM01Wt0yp25BOBu+m07oliy4rPNeYqpS61SssR//Z"
  },
  "doctor-hero": {
    "src": "/assets/doctor-hero-1200.webp",
    "alt": "Dr. Usama Younas, child specialist, smiling in a white coat with a stethoscope in a bright children's consultation room",
    "width": 1200,
    "height": 1600,
    "sources": [
      {
        "type": "image/avif",
        "srcSet": "/assets/doctor-hero-480.avif 480w, /assets/doctor-hero-800.avif 800w, /assets/doctor-hero-1200.avif 1200w, /assets/doctor-hero-1600.avif 1600w"
      },
      {
        "type": "image/webp",
        "srcSet": "/assets/doctor-hero-480.webp 480w, /assets/doctor-hero-800.webp 800w, /assets/doctor-hero-1200.webp 1200w, /assets/doctor-hero-1600.webp 1600w"
      }
    ],
    "blur": "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAVABADASIAAhEBAxEB/8QAGAAAAwEBAAAAAAAAAAAAAAAAAAEDBAX/xAAiEAACAgEEAQUAAAAAAAAAAAABAgMRAAQSITEUIlFhwdH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABcRAQEBAQAAAAAAAAAAAAAAAAAhEUH/2gAMAwEAAhEDEQA/AOlrneEyvEgZyRW7oWezWLSSNNDcwVZASDXR+ReUlj8iBg1ky8GuKHvkNPpDHCsbt6gau++f3LSY0QsXVN3NrZxzAbHUiwSfrDDHB//Z"
  }
} satisfies Record<string, Asset>;

export const missingAssets: string[] = [];
