import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface ItemFormProps {
  onSubmit?: (item: any) => void;
  initialData?: any;
  categories?: { id: number; name: string }[];
}

const ItemForm = ({ onSubmit, initialData, categories = [] }: ItemFormProps) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    genericName: initialData?.genericName || "",
    description: initialData?.description || "",
    price: initialData?.price || "",
    categoryId: initialData?.categoryId || "",
    manufacturer: initialData?.manufacturer || "",
    dosage: initialData?.dosage || "",
    inStock: initialData?.inStock ?? true,
    prescriptionRequired: initialData?.prescriptionRequired ?? false,
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.categoryId) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    onSubmit?.(formData);

    toast({
      title: "Success",
      description: "Medicine saved successfully",
    });

    // Reset form
    setFormData({
      name: "",
      genericName: "",
      description: "",
      price: "",
      categoryId: "",
      manufacturer: "",
      dosage: "",
      inStock: true,
      prescriptionRequired: false,
    });
  };

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Medicine Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Paracetamol 500mg"
              required
            />
          </div>

          <div>
            <Label htmlFor="genericName">Generic Name</Label>
            <Input
              id="genericName"
              value={formData.genericName}
              onChange={(e) => setFormData({ ...formData, genericName: e.target.value })}
              placeholder="e.g., Acetaminophen"
            />
          </div>

          <div>
            <Label htmlFor="price">Price ($) *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <Label htmlFor="category">Category *</Label>
            <Select
              value={formData.categoryId}
              onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
            >
              <SelectTrigger id="category">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id.toString()}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="manufacturer">Manufacturer</Label>
            <Input
              id="manufacturer"
              value={formData.manufacturer}
              onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
              placeholder="e.g., Generic Labs"
            />
          </div>

          <div>
            <Label htmlFor="dosage">Dosage</Label>
            <Input
              id="dosage"
              value={formData.dosage}
              onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
              placeholder="e.g., 500mg tablets"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe the medicine..."
            rows={3}
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Switch
              id="inStock"
              checked={formData.inStock}
              onCheckedChange={(checked) => setFormData({ ...formData, inStock: checked })}
            />
            <Label htmlFor="inStock">In Stock</Label>
          </div>

          <div className="flex items-center gap-2">
            <Switch
              id="prescription"
              checked={formData.prescriptionRequired}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, prescriptionRequired: checked })
              }
            />
            <Label htmlFor="prescription">Prescription Required</Label>
          </div>
        </div>

        <Button type="submit" className="w-full">
          {initialData ? "Update Medicine" : "Add Medicine"}
        </Button>
      </form>
    </Card>
  );
};

export default ItemForm;
