/**
 * @template {object} T
 * @param {T} object
 * @param {unknown} key
 * @returns {key is keyof T}
 */
export function isKeyOf(object, key) {
  return typeof key === "string" && Object.hasOwn(object, key) === true;
}
