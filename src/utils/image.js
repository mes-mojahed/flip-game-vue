export function getImage(name) {
  return new URL(`../assets/images/product-${name}.jpg`, import.meta.url).href
}