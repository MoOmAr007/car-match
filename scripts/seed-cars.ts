// seed-cars.ts
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // لازم Service Role Key
);

async function seedCars() {
  const { data, error } = await supabase.from("cars").insert([
    {
      name: "Toyota Corolla",
      type: "Sedan",
      origin: "Japan",
      performance: "Economic",
      space: "Medium",
      price_range: "300000-400000",
      image: "/cars/corolla.jpg",
    },
    {
      name: "Honda Civic",
      type: "Sedan",
      origin: "Japan",
      performance: "Sporty",
      space: "Medium",
      price_range: "400000-500000",
      image: "/cars/civic.jpg",
    },
    {
      name: "Hyundai Tucson",
      type: "SUV",
      origin: "Korea",
      performance: "Balanced",
      space: "Large",
      price_range: "600000-700000",
      image: "/cars/tucson.jpg",
    },
    {
      name: "Kia Sportage",
      type: "SUV",
      origin: "Korea",
      performance: "Balanced",
      space: "Large",
      price_range: "650000-750000",
      image: "/cars/sportage.jpg",
    },
    {
      name: "Chery Tiggo 7 Pro",
      type: "SUV",
      origin: "China",
      performance: "Economic",
      space: "Large",
      price_range: "500000-600000",
      image: "/cars/tiggo7.jpg",
    },
    {
      name: "Geely Coolray",
      type: "Crossover",
      origin: "China",
      performance: "Sporty",
      space: "Medium",
      price_range: "450000-550000",
      image: "/cars/coolray.jpg",
    },
    {
      name: "Mercedes C-Class",
      type: "Sedan",
      origin: "Germany",
      performance: "Luxury",
      space: "Medium",
      price_range: "1500000-2000000",
      image: "/cars/cclass.jpg",
    },
    {
      name: "BMW X3",
      type: "SUV",
      origin: "Germany",
      performance: "Luxury",
      space: "Large",
      price_range: "2000000-2500000",
      image: "/cars/x3.jpg",
    },
    {
      name: "Nissan Sunny",
      type: "Sedan",
      origin: "Japan",
      performance: "Economic",
      space: "Medium",
      price_range: "250000-300000",
      image: "/cars/sunny.jpg",
    },
    {
      name: "Suzuki Swift",
      type: "Hatchback",
      origin: "Japan",
      performance: "Economic",
      space: "Small",
      price_range: "200000-250000",
      image: "/cars/swift.jpg",
    },
    {
      name: "Peugeot 3008",
      type: "SUV",
      origin: "France",
      performance: "Balanced",
      space: "Large",
      price_range: "800000-1000000",
      image: "/cars/3008.jpg",
    },
    {
      name: "Renault Logan",
      type: "Sedan",
      origin: "France",
      performance: "Economic",
      space: "Medium",
      price_range: "250000-350000",
      image: "/cars/logan.jpg",
    },
  ]);

  if (error) {
    console.error("❌ Error seeding cars:", error);
  } else {
    console.log("✅ Cars seeded successfully:", (data ?? []).length);
  }
}

seedCars();
