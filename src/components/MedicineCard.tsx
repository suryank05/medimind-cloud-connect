import { Package } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface MedicineCardProps {
  id: number;
  name: string;
  price: number;
  category: string;
  inStock: boolean;
}

const MedicineCard = ({ id, name, price, category, inStock }: MedicineCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all border-2 hover:border-primary/20 group">
      <Link to={`/medicine/${id}`}>
        <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
          <Package className="h-20 w-20 text-primary/30 group-hover:scale-110 transition-transform" />
        </div>
      </Link>
      <div className="p-5">
        <Badge className="mb-2">{category}</Badge>
        <Link to={`/medicine/${id}`}>
          <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors">
            {name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-primary">${price}</span>
          <Button 
            size="sm" 
            className="rounded-full"
            disabled={!inStock}
          >
            {inStock ? "Add to Cart" : "Out of Stock"}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default MedicineCard;
