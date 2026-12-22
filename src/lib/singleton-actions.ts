// Document actions a singleton keeps: it can be edited and published, but
// never deleted, duplicated or unpublished, so the site always has it.
const allowed = new Set(["publish", "discardChanges", "restore"]);

export function singletonActions<T extends { action?: string }>(
  actions: T[],
): T[] {
  return actions.filter((a) => a.action !== undefined && allowed.has(a.action));
}
