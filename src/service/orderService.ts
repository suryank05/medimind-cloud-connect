export interface OrderItem {
  medicineId: number;
  medicineName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

class OrderService {
  async createOrder(orderData: Omit<Order, "id" | "createdAt" | "updatedAt">): Promise<Order> {
    try {
      // TODO: Implement with Lovable Cloud database
      const newOrder: Order = {
        ...orderData,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      // Store in localStorage for now
      const orders = this.getStoredOrders();
      orders.push(newOrder);
      localStorage.setItem("orders", JSON.stringify(orders));
      
      return newOrder;
    } catch (error) {
      console.error("Error creating order:", error);
      throw error;
    }
  }

  async getOrderById(orderId: string): Promise<Order | null> {
    try {
      // TODO: Implement with Lovable Cloud database
      const orders = this.getStoredOrders();
      return orders.find((order) => order.id === orderId) || null;
    } catch (error) {
      console.error("Error fetching order:", error);
      throw error;
    }
  }

  async getUserOrders(userId: string): Promise<Order[]> {
    try {
      // TODO: Implement with Lovable Cloud database
      const orders = this.getStoredOrders();
      return orders.filter((order) => order.userId === userId);
    } catch (error) {
      console.error("Error fetching user orders:", error);
      throw error;
    }
  }

  async updateOrderStatus(orderId: string, status: Order["status"]): Promise<Order> {
    try {
      // TODO: Implement with Lovable Cloud database
      const orders = this.getStoredOrders();
      const orderIndex = orders.findIndex((order) => order.id === orderId);
      
      if (orderIndex === -1) {
        throw new Error("Order not found");
      }
      
      orders[orderIndex].status = status;
      orders[orderIndex].updatedAt = new Date();
      
      localStorage.setItem("orders", JSON.stringify(orders));
      return orders[orderIndex];
    } catch (error) {
      console.error("Error updating order status:", error);
      throw error;
    }
  }

  private getStoredOrders(): Order[] {
    const stored = localStorage.getItem("orders");
    return stored ? JSON.parse(stored) : [];
  }
}

export const orderService = new OrderService();
