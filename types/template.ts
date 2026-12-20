export type SlotType = "text" | "textarea" | "image" | "logo" | "names";

export interface Slot {
  key: string;                 // e.g. "recipient_name"
  type: SlotType;
  label: string;               // shown in the editor
  ai?: boolean;                // AI assistant may rewrite this slot
  group?: string;              // slots in one group are generated together
  shape?: "circle" | "rect";   // for image slots
  max?: number;                // max characters
}

export interface AiPreset {
  tone: "emotional" | "romantic" | "funny" | "elegant" | "traditional" | "professional";
  languages: string[];         // language codes, first is the default
  quickActions: string[];      // buttons shown for this template
  promptHint: string;          // extra context given to the AI for this design
  bulk?: boolean;              // true: one card per row of a pasted name list
}

export interface TemplateRow {
  id: number;
  slug: string;
  title: string;
  status: "draft" | "published" | "archived";
  tier: "free" | "premium";
  orientation: "portrait" | "landscape" | "square";
  formats: string[];
  slots: Slot[];
  ai_preset: AiPreset;
}
