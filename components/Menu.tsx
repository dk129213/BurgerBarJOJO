import { getMenuItems, type MenuItem } from "@/sanity/lib/queries";
import MenuClient from "./MenuClient";

const sectionCopy = {
  en: {
    label: "— the menu",
    headline: "WHAT WE MAKE.",
    note: "Everything made to order. Every time.",
    categories: {
      burger: "Burgers",
      sandwich: "Sandwiches",
      sides: "Sides",
      drinks: "Drinks",
    } as Record<string, string>,
  },
  hr: {
    label: "— jelovnik",
    headline: "ŠTO RADIMO.",
    note: "Sve se priprema po narudžbi. Svaki put.",
    categories: {
      burger: "Burgeri",
      sandwich: "Sendviči",
      sides: "Prilozi",
      drinks: "Pića",
    } as Record<string, string>,
  },
};

const fallbackItems: MenuItem[] = [
  { _id: "1", name: "Classic JOJO Burger", nameHR: "Klasični JOJO Burger", description: "Beef patty, lettuce, tomato, onion, JOJO sauce", descriptionHR: "Goveđa pljeskavica, salata, rajčica, luk, JOJO umak", price: 6, category: "burger", available: true },
  { _id: "2", name: "Cheese Burger", nameHR: "Cheese Burger", description: "Beef patty, double cheddar, pickles, mustard", descriptionHR: "Goveđa pljeskavica, dupli cheddar, kiseli krastavci, senf", price: 7, category: "burger", available: true },
  { _id: "3", name: "Bacon Burger", nameHR: "Bacon Burger", description: "Beef patty, crispy bacon, cheddar, BBQ sauce", descriptionHR: "Goveđa pljeskavica, hrskavi bacon, cheddar, BBQ umak", price: 8, category: "burger", available: true },
  { _id: "4", name: "Chicken Burger", nameHR: "Pileći Burger", description: "Grilled chicken breast, lettuce, garlic mayo", descriptionHR: "Pileća prsa s roštilja, salata, majoneza s češnjakom", price: 7, category: "burger", available: true },
  { _id: "5", name: "Veggie Burger", nameHR: "Veggie Burger", description: "House-made veggie patty, avocado, arugula", descriptionHR: "Domaća veggie pljeskavica, avokado, rukola", price: 7, category: "burger", available: true },
  { _id: "6", name: "Club Sandwich", nameHR: "Club Sendvič", description: "Chicken, bacon, egg, lettuce, tomato, mayo", descriptionHR: "Piletina, bacon, jaje, salata, rajčica, majoneza", price: 6, category: "sandwich", available: true },
  { _id: "7", name: "Tuna Sandwich", nameHR: "Tuna Sendvič", description: "Tuna salad, capers, red onion, lemon", descriptionHR: "Tuna salata, kapari, crveni luk, limun", price: 5, category: "sandwich", available: true },
  { _id: "8", name: "Jalapeño Fries", nameHR: "Jalapeño Pomfrit", description: "Crispy fries, jalapeño, cheddar sauce", descriptionHR: "Hrskavi pomfrit, jalapeño, cheddar umak", price: 4, category: "sides", available: true },
  { _id: "9", name: "Onion Rings", nameHR: "Prženi Luk", description: "Beer-battered, house dipping sauce", descriptionHR: "U pivskom tijestu, domaći umak", price: 4, category: "sides", available: true },
  { _id: "10", name: "Coleslaw", nameHR: "Coleslaw", description: "Fresh, creamy, homemade", descriptionHR: "Svježi, kremasti, domaći", price: 3, category: "sides", available: true },
  { _id: "11", name: "Coca-Cola", nameHR: "Coca-Cola", description: "330ml can", descriptionHR: "Limenka 330ml", price: 2, category: "drinks", available: true },
  { _id: "12", name: "Lemonade", nameHR: "Limunada", description: "Fresh squeezed, daily", descriptionHR: "Svježe cijeđena, svakodnevno", price: 3, category: "drinks", available: true },
  { _id: "13", name: "Beer (Ožujsko)", nameHR: "Pivo (Ožujsko)", description: "500ml draft", descriptionHR: "Točeno 500ml", price: 3, category: "drinks", available: true },
];

export default async function Menu({ lang }: { lang: "en" | "hr" }) {
  const t = sectionCopy[lang];

  let items: MenuItem[];
  try {
    items = await getMenuItems();
  } catch {
    items = fallbackItems;
  }
  if (items.length === 0) items = fallbackItems;

  const grouped: Record<string, MenuItem[]> = {};
  const categoryOrder = ["burger", "sandwich", "sides", "drinks"];
  for (const item of items) {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  }

  return (
    <MenuClient
      lang={lang}
      label={t.label}
      headline={t.headline}
      note={t.note}
      categories={t.categories}
      grouped={grouped}
      categoryOrder={categoryOrder}
    />
  );
}
