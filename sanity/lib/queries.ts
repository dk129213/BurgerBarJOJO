import { client } from "./client";

export interface MenuItem {
  _id: string;
  name: string;
  nameHR?: string;
  description?: string;
  descriptionHR?: string;
  price: number;
  category: string;
  available: boolean;
}

const menuItemsQuery = `*[_type == "menuItem" && available == true] | order(category asc, name asc) {
  _id,
  name,
  nameHR,
  description,
  descriptionHR,
  price,
  category,
  available
}`;

export async function getMenuItems(): Promise<MenuItem[]> {
  return client.fetch<MenuItem[]>(menuItemsQuery, {}, { next: { revalidate: 3600 } });
}
