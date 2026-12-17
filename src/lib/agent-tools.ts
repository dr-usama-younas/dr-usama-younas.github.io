import { fullAddress, practice, urgentSigns, vaccineSchedule } from "./practice";

/*
 * WebMCP (Chrome origin trial, 2026): read-only tools an in-browser AI agent can call instead of
 * scraping the page. The booking form is exposed separately through its toolname attributes.
 * A browser without the API ignores all of this.
 */

interface ToolDefinition {
  name: string;
  description: string;
  inputSchema: { type: "object"; properties: Record<string, unknown> };
  annotations?: { readOnlyHint?: boolean };
  execute: () => Promise<string>;
}

interface ModelContext {
  registerTool: (tool: ToolDefinition, options?: { signal?: AbortSignal }) => unknown;
}

const noInput = { type: "object", properties: {} } as const;

const tools: ToolDefinition[] = [
  {
    name: "get_clinic_info",
    description: "Address, daily hours, phone, WhatsApp, fees and languages for Dr. Usama Younas, child specialist in Lahore.",
    inputSchema: noInput,
    annotations: { readOnlyHint: true },
    execute: async () =>
      JSON.stringify({
        doctor: practice.doctor,
        qualifications: practice.credentials,
        address: fullAddress,
        hours: practice.hoursLabel,
        timezone: "Asia/Karachi",
        phone: practice.phone,
        whatsapp: `https://wa.me/${practice.whatsappNumber}`,
        consultationFee: practice.fee,
        vaccinationAdministrationFee: practice.vaccinationFee,
        languages: practice.languages,
        directions: practice.mapsUrl,
        emergencies: "Not an emergency department. Go to the nearest hospital or call Rescue 1122.",
      }),
  },
  {
    name: "get_vaccination_schedule",
    description: "Pakistan's routine childhood vaccine schedule by age, as shown on this site.",
    inputSchema: noInput,
    annotations: { readOnlyHint: true },
    execute: async () => JSON.stringify(vaccineSchedule.map(({ age, vaccines }) => ({ age, vaccines }))),
  },
  {
    name: "get_urgent_warning_signs",
    description: "Signs in a child that need urgent medical care rather than an appointment.",
    inputSchema: noInput,
    annotations: { readOnlyHint: true },
    execute: async () => JSON.stringify({ urgentSigns, action: "Go to the nearest hospital or call Rescue 1122." }),
  },
];

export function registerAgentTools(): () => void {
  const context = (document as Document & { modelContext?: ModelContext }).modelContext;
  if (!context?.registerTool) return () => {};
  const controller = new AbortController();
  for (const tool of tools) {
    try {
      void Promise.resolve(context.registerTool(tool, { signal: controller.signal })).catch(() => {});
    } catch {
      // The API is still experimental; a change in its shape must never break the page.
    }
  }
  return () => controller.abort();
}
