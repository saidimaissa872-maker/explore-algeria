import { PrismaClient } from "@prisma/client";
import { destinations } from "../data/destinations";
import { regions } from "../data/regions";
import { categories } from "../data/categories";

const prisma = new PrismaClient();

async function main() {
  await prisma.categoryOnDestination.deleteMany();
  await prisma.source.deleteMany();
  await prisma.usefulInfo.deleteMany();
  await prisma.tip.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.attraction.deleteMany();
  await prisma.destination.deleteMany();
  await prisma.category.deleteMany();
  await prisma.region.deleteMany();

  for (const region of regions) {
    await prisma.region.create({
      data: {
        id: region.id,
        nameFr: region.name.fr,
        nameEn: region.name.en,
        descriptionFr: region.description.fr,
        descriptionEn: region.description.en
      }
    });
  }

  for (const category of categories) {
    await prisma.category.create({
      data: {
        id: category.id,
        nameFr: category.name.fr,
        nameEn: category.name.en
      }
    });
  }

  for (const destination of destinations) {
    await prisma.destination.create({
      data: {
        id: destination.id,
        slug: destination.slug,
        nameFr: destination.name.fr,
        nameEn: destination.name.en,
        regionId: destination.regionId,
        shortFr: destination.short.fr,
        shortEn: destination.short.en,
        descriptionFr: destination.description.fr,
        descriptionEn: destination.description.en,
        locationFr: destination.location.fr,
        locationEn: destination.location.en,
        isDemo: destination.isDemo,
        featured: destination.featured,
        popular: destination.popular,
        attractions: {
          create: destination.attractions.fr.map((name, index) => ({
            nameFr: name,
            nameEn: destination.attractions.en[index] ?? name
          }))
        },
        activities: {
          create: destination.activities.fr.map((label, index) => ({
            labelFr: label,
            labelEn: destination.activities.en[index] ?? label
          }))
        },
        tips: {
          create: destination.tips.fr.map((text, index) => ({
            textFr: text,
            textEn: destination.tips.en[index] ?? text
          }))
        },
        usefulInfo: {
          create: destination.usefulInfo.map((item) => ({
            labelFr: item.label.fr,
            labelEn: item.label.en,
            valueFr: item.value.fr,
            valueEn: item.value.en
          }))
        },
        sources: {
          create: destination.sources.map((source) => ({
            label: source.label,
            url: source.url,
            verifiedAt: source.verifiedAt ? new Date(source.verifiedAt) : null,
            isOfficial: source.isOfficial
          }))
        },
        categories: {
          create: destination.categories.map((categoryId) => ({
            category: { connect: { id: categoryId } }
          }))
        }
      }
    });
  }

  const [regionCount, categoryCount, destinationCount] = await Promise.all([
    prisma.region.count(),
    prisma.category.count(),
    prisma.destination.count()
  ]);

  console.log(
    `Seed terminé : ${regionCount} régions, ${categoryCount} catégories, ${destinationCount} destinations.`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
