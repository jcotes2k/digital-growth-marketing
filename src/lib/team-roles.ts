export type TeamRole = "admin" | "editor" | "viewer";

export const TEAM_ROLES: { value: TeamRole; label: string; description: string }[] = [
  { value: "admin", label: "Administrador", description: "Crea, edita y elimina publicaciones" },
  { value: "editor", label: "Editor", description: "Crea y edita publicaciones" },
  { value: "viewer", label: "Lector", description: "Solo puede ver el calendario" },
];

export const roleLabel = (role: string) => TEAM_ROLES.find((r) => r.value === role)?.label ?? role;

/** Editors and administrators can change the shared calendar; readers cannot. */
export const canEditContent = (role: string) => role === "admin" || role === "editor";
