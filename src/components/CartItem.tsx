import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface CartItemProps {
  id: number;
  name: string;
  price: number;
  quantity: number;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

const CartItem = ({ id, name, price, quantity, onUpdateQuantity, onRemove }: CartItemProps) => {
  return (
    <Card className="p-4 flex items-center gap-4">
      <div className="w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
        <span className="text-2xl">💊</span>
      </div>
      
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{name}</h3>
        <p className="text-primary font-bold">${price.toFixed(2)}</p>
      </div>
      
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => onUpdateQuantity(id, Math.max(1, quantity - 1))}
        >
          <Minus className="h-4 w-4" />
        </Button>
        
        <span className="w-12 text-center font-semibold">{quantity}</span>
        
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => onUpdateQuantity(id, quantity + 1)}
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="text-right min-w-[80px]">
        <p className="font-bold text-lg">${(price * quantity).toFixed(2)}</p>
      </div>
      
      <Button
        variant="ghost"
        size="icon"
        className="text-destructive hover:text-destructive"
        onClick={() => onRemove(id)}
      >
        <Trash2 className="h-5 w-5" />
      </Button>
    </Card>
  );
};

export default CartItem;
