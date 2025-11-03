import { useState } from "react";
import ItemForm from "@/components/ItemForm";
import ItemList from "@/components/ItemList";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Manage_Items = () => {
  const [showForm, setShowForm] = useState(false);
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Paracetamol 500mg",
      genericName: "Acetaminophen",
      price: 5.99,
      category: "Pain Relief",
      inStock: true,
      prescriptionRequired: false,
    },
    {
      id: 2,
      name: "Ibuprofen 400mg",
      genericName: "Ibuprofen",
      price: 7.99,
      category: "Pain Relief",
      inStock: true,
      prescriptionRequired: false,
    },
    {
      id: 3,
      name: "Amoxicillin 250mg",
      genericName: "Amoxicillin",
      price: 12.99,
      category: "Antibiotics",
      inStock: true,
      prescriptionRequired: true,
    },
  ]);

  const categories = [
    { id: 1, name: "Pain Relief" },
    { id: 2, name: "Antibiotics" },
    { id: 3, name: "Supplements" },
  ];

  const handleAddItem = (item: any) => {
    const newItem = {
      id: Date.now(),
      ...item,
      category: categories.find((c) => c.id.toString() === item.categoryId)?.name || "",
    };
    setItems([...items, newItem]);
    setShowForm(false);
  };

  const handleDeleteItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Manage Medicines</h2>
          <p className="text-muted-foreground">Add, edit, and manage medicine inventory</p>
        </div>
        
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4 mr-2" />
          {showForm ? "Hide Form" : "Add Medicine"}
        </Button>
      </div>

      {showForm && <ItemForm onSubmit={handleAddItem} categories={categories} />}

      <ItemList
        items={items}
        onDelete={handleDeleteItem}
        onEdit={(item) => console.log("Edit", item)}
      />
    </div>
  );
};

export default Manage_Items;
