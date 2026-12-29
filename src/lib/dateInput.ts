/** API date (UTC) -> value for `<input type="datetime-local">` in the admin's own time zone. */
export function toDateInput(iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

export function fromDateInput(value: string): string {
  return new Date(value).toISOString();
}
