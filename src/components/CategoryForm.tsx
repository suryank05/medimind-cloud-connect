import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

interface CategoryFormProps {
  onSubmit?: (category: { name: string; description: string }) => void;
  initialData?: { name: string; description: string };
}

const CategoryForm = ({ onSubmit, initialData }: CategoryFormProps) => {
  const [name, setName] = useState(initialData?.name || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast({
        title: "Error",
        description: "Category name is required",
        variant: "destructive",
      });
      return;
    }

    onSubmit?.({ name, description });
    
    toast({
      title: "Success",
      description: "Category saved successfully",
    });

    // Reset form
    setName("");
    setDescription("");
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="category-name">Category Name</Label>
          <Input
            id="category-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Pain Relief, Antibiotics"
            required
          />
        </div>

        <div>
          <Label htmlFor="category-description">Description</Label>
          <Textarea
            id="category-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe this category..."
            rows={3}
          />
        </div>

        <Button type="submit" className="w-full">
          {initialData ? "Update Category" : "Add Category"}
        </Button>
      </form>
    </Card>
  );
};

export default CategoryForm;
