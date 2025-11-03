import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import MedicineCard from "@/components/MedicineCard";

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const medicines = [
    { id: 1, name: "Paracetamol 500mg", price: 5.99, category: "Pain Relief", inStock: true },
    { id: 2, name: "Ibuprofen 400mg", price: 7.99, category: "Pain Relief", inStock: true },
    { id: 3, name: "Amoxicillin 250mg", price: 12.99, category: "Antibiotics", inStock: true },
    { id: 4, name: "Vitamin D3 1000IU", price: 9.99, category: "Supplements", inStock: true },
    { id: 5, name: "Vitamin C 500mg", price: 8.99, category: "Vitamins", inStock: true },
    { id: 6, name: "Aspirin 75mg", price: 6.99, category: "Pain Relief", inStock: true },
  ];

  const filteredMedicines = medicines.filter((med) =>
    med.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Explore Medicines</h2>
        <p className="text-muted-foreground">Browse and search all available medicines</p>
      </div>

      <Card className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search medicines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMedicines.map((medicine) => (
          <MedicineCard key={medicine.id} {...medicine} />
        ))}
      </div>

      {filteredMedicines.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">No medicines found matching your search</p>
        </Card>
      )}
    </div>
  );
};

export default Explore;
