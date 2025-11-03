import { useState } from "react";
import CategoryForm from "@/components/CategoryForm";
import CategoryList from "@/components/CategoryList";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Manage_Category = () => {
  const [showForm, setShowForm] = useState(false);
  const [categories, setCategories] = useState([
    { id: 1, name: "Pain Relief", description: "Medicines for pain management" },
    { id: 2, name: "Antibiotics", description: "Bacterial infection treatment" },
    { id: 3, name: "Supplements", description: "Vitamins and dietary supplements" },
  ]);

  const handleAddCategory = (category: { name: string; description: string }) => {
    const newCategory = {
      id: Date.now(),
      ...category,
    };
    setCategories([...categories, newCategory]);
    setShowForm(false);
  };

  const handleDeleteCategory = (id: number) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold mb-2">Manage Categories</h2>
          <p className="text-muted-foreground">Organize medicines into categories</p>
        </div>
        
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4 mr-2" />
          {showForm ? "Hide Form" : "Add Category"}
        </Button>
      </div>

      {showForm && <CategoryForm onSubmit={handleAddCategory} />}

      <CategoryList
        categories={categories}
        onDelete={handleDeleteCategory}
        onEdit={(category) => console.log("Edit", category)}
      />
    </div>
  );
};

export default Manage_Category;
