/**
 * Semantic icon aliases used by the application.
 * The component accepts raw Material Symbols names too, but aliases keep
 * domain meaning out of templates and make future icon replacements easier.
 */
export const ICONS = Object.freeze({
  filter: "tune",
  download: "download",
  details: "visibility",
  map: "map",
  openNew: "open_in_new",
  close: "close",
  search: "search",
  expand: "expand_more",
  success: "check_circle",
  delayed: "schedule",
  inTransit: "local_shipping",
  critical: "error",
  cancelled: "cancel",
  delivered: "task_alt",
  loading: "progress_activity",
  drag: "drag_indicator",
  pause: "pause",
  play: "play_arrow",
  reset: "restart_alt",
  dashboard: "dashboard"
});

/**
 * @param {string} name
 * @returns {string}
 */
export function resolveIconName(name) {
  return ICONS[name] ?? name;
}
