export default function uniqueIdGenerator(prefix = "id") {
  return `${prefix}-${Math.random().toString(16).slice(2)}`;
}