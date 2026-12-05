import { db } from "@/db";
import { menuItems } from "@/db/schema";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { MenuClient, type MenuItemDTO } from "@/components/MenuClient";

async function getMenu(): Promise<MenuItemDTO[]> {
  const items = await db
    .select()
    .from(menuItems)
    .orderBy(menuItems.sortOrder, menuItems.name);

  return items.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.description,
    price: String(item.price),
    category: item.category,
    isAvailable: item.isAvailable,
  }));
}

export default async function Menu() {
  const items = await getMenu();

  return (
    <div className="relative">
      <PageHero
        eyebrow="Swahili Kitchen & Grill"
        title="The Menu"
        subtitle="Freshly prepared 24 hours a day — dine in our garden or order delivery via Glovo."
        imageUrl="https://images.unsplash.com/photo-1556228452-4d783d6291b9?q=80&w=2000&auto=format&fit=crop"
        imageAlt="Swahili food spread at Malo Malo BBQ"
      />

      <section className="section max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Browse Courses"
          title="From Dawn Chai to Midnight Grill"
          subtitle="Filter by course or search for your favorite Swahili dish."
        />
        <MenuClient items={items} />
      </section>
    </div>
  );
}
