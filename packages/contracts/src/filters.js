import { getAnalyticsField, supportsCapability } from "./fields.js";

/** @typedef {'equals'|'in'|'between'} FilterOperator */

/**
 * @typedef {Object} Filter
 * @property {string} field
 * @property {FilterOperator} operator
 * @property {string|number|string[]|number[]} value
 */

export const FILTER_OPERATORS = Object.freeze(["equals", "in", "between"]);

/**
 * @param {string} field
 * @param {FilterOperator} operator
 * @param {string|number|string[]|number[]} value
 * @returns {Filter}
 */
export function filter(field, operator, value) {
  return { field, operator, value };
}

/**
 * @param {Filter} value
 * @param {string} [path]
 * @returns {void}
 */
export function assertValidFilter(value, path = "filters") {
  if (!value || typeof value !== "object") {
    throw new Error(`${path} must be an object`);
  }

  const field = getAnalyticsField(value.field);

  if (!field) {
    throw new Error(`${path}.field is not a valid analytics field: ${value.field}`);
  }

  if (!supportsCapability(value.field, "filter")) {
    throw new Error(`${path}.field cannot be filtered: ${value.field}`);
  }

  if (!FILTER_OPERATORS.includes(value.operator)) {
    throw new Error(`${path}.operator is not supported: ${value.operator}`);
  }

  if (value.operator === "in" && (!Array.isArray(value.value) || value.value.length === 0)) {
    throw new Error(`${path}.value must be a non-empty array for the in operator`);
  }

  if (value.operator === "between" && (!Array.isArray(value.value) || value.value.length !== 2)) {
    throw new Error(`${path}.value must contain exactly two values for the between operator`);
  }

  if (field.type === "date" && value.operator === "between") {
    const [from, to] = value.value;
    if (Number.isNaN(Date.parse(from)) || Number.isNaN(Date.parse(to))) {
      throw new Error(`${path}.value must contain valid dates`);
    }
  }
}
