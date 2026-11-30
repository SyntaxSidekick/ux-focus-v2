import type { ReminderEvent } from "./model.ts";

interface ReminderDefinition {
  type: string;
  intervalMs: number;
  priority: number;
  icon: string;
  variants: Array<{ title: string; message: string }>;
}

export function advanceReminders(
  elapsedMs: number,
  deltaMs: number,
  remainingSecs: number,
  definitions?: readonly ReminderDefinition[],
): { elapsedMs: number; due: string[] };

export function getReminderContent(
  types: string[],
  rotations: Record<string, number>,
  definitions?: readonly ReminderDefinition[],
): ReminderEvent | null;
