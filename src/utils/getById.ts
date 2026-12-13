// one function that finds anything with an id (products, orders, ...)
export function getById<T extends { id: string }>(items: T[], id: string): T | undefined {
  return items.find((item) => item.id === id);
}
