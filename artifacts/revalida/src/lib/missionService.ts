/**
 * missionService.ts
 *
 * CRUD para a tabela `missions` (Supabase).
 * Substitui o array hardcoded MISSIONS de gamificationStorage.ts
 * como fonte de verdade para o painel administrativo.
 *
 * O frontend (Conquistas.tsx) continua usando gamificationStorage.ts
 * para compatibilidade retroativa — a migração para DB é incremental.
 */

import { supabase } from "./supabase";

export type MissionType    = "diaria" | "semanal" | "especial" | "evento" | "secreta";
export type MissionRarity  = "common" | "rare" | "epic" | "legendary" | "exclusive" | "event";

export type DbMission = {
  id:            string;
  slug:          string;
  name:          string;
  description:   string;
  xp_reward:     number;
  type:          MissionType;
  category:      string;
  rarity:        MissionRarity;
  is_active:     boolean;
  hidden:        boolean;
  icon:          string | null;
  trigger_type:  string;
  trigger_value: number;
  created_at:    string;
  updated_at:    string;
};

export type MissionInput = Omit<DbMission, "id" | "created_at" | "updated_at">;

export const MISSION_TYPES: { value: MissionType; label: string }[] = [
  { value: "diaria",   label: "Diária"   },
  { value: "semanal",  label: "Semanal"  },
  { value: "especial", label: "Especial" },
  { value: "evento",   label: "Evento"   },
  { value: "secreta",  label: "Secreta"  },
];

export const MISSION_RARITIES: { value: MissionRarity; label: string }[] = [
  { value: "common",    label: "Comum"     },
  { value: "rare",      label: "Raro"      },
  { value: "epic",      label: "Épico"     },
  { value: "legendary", label: "Lendário"  },
  { value: "exclusive", label: "Exclusivo" },
  { value: "event",     label: "Evento"    },
];

export const TRIGGER_TYPES = [
  "completar_estacao",
  "completar_estacao_paciente",
  "login",
  "streak",
  "completar_checklist",
  "finalizar_multiplayer",
  "media_nota",
  "manual",
] as const;

export async function fetchMissions(): Promise<DbMission[]> {
  const { data, error } = await supabase
    .from("missions")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function createMission(m: MissionInput): Promise<DbMission> {
  const { data, error } = await supabase
    .from("missions")
    .insert(m)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updateMission(
  id: string,
  updates: Partial<MissionInput>,
): Promise<void> {
  const { error } = await supabase.from("missions").update(updates).eq("id", id);
  if (error) throw error;
}

export async function deleteMission(id: string): Promise<void> {
  const { error } = await supabase.from("missions").delete().eq("id", id);
  if (error) throw error;
}

export async function toggleMissionActive(id: string, isActive: boolean): Promise<void> {
  const { error } = await supabase
    .from("missions")
    .update({ is_active: isActive })
    .eq("id", id);
  if (error) throw error;
}
