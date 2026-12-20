export function developmentScenario(key) {
  return import.meta.env.DEV
    ? new URLSearchParams(window.location.search).get(key)
    : null;
}
export function dateLabel(value) {
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T12:00:00Z`));
}
export function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
