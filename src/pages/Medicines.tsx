import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MedicineCard from "@/components/MedicineCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Medicines = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "Pain Relief", "Antibiotics", "Supplements", "Vitamins"];

  const medicines = [
    { id: 1, name: "Paracetamol 500mg", price: 5.99, category: "Pain Relief", inStock: true },
    { id: 2, name: "Ibuprofen 400mg", price: 7.99, category: "Pain Relief", inStock: true },
    { id: 3, name: "Amoxicillin 250mg", price: 12.99, category: "Antibiotics", inStock: true },
    { id: 4, name: "Vitamin D3 1000IU", price: 9.99, category: "Supplements", inStock: true },
    { id: 5, name: "Vitamin C 500mg", price: 8.99, category: "Vitamins", inStock: true },
    { id: 6, name: "Aspirin 75mg", price: 6.99, category: "Pain Relief", inStock: true },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1">
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-bold text-center mb-8">Browse Medicines</h1>
            <SearchBar onSearch={handleSearch} />
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="All" className="w-full">
              <TabsList className="mb-8 flex justify-center flex-wrap gap-2">
                {categories.map((category) => (
                  <TabsTrigger key={category} value={category}>
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>

              {categories.map((category) => (
                <TabsContent key={category} value={category}>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {medicines
                      .filter((med) => category === "All" || med.category === category)
                      .filter((med) =>
                        searchQuery
                          ? med.name.toLowerCase().includes(searchQuery.toLowerCase())
                          : true
                      )
                      .map((medicine) => (
                        <MedicineCard key={medicine.id} {...medicine} />
                      ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Medicines;
