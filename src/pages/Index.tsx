import { Search, ShoppingCart, Menu, User, Package, Clock, Shield, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  const featuredMedicines = [
    { id: 1, name: "Paracetamol 500mg", price: 5.99, category: "Pain Relief", inStock: true },
    { id: 2, name: "Ibuprofen 400mg", price: 7.99, category: "Pain Relief", inStock: true },
    { id: 3, name: "Amoxicillin 250mg", price: 12.99, category: "Antibiotic", inStock: true },
    { id: 4, name: "Vitamin D3 1000IU", price: 9.99, category: "Supplements", inStock: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border backdrop-blur-sm bg-card/95">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Package className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                MediCare Plus
              </h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-foreground hover:text-primary transition-colors">Home</a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">Medicines</a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">Orders</a>
              <a href="#" className="text-foreground hover:text-primary transition-colors">Contact</a>
            </nav>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-accent">
                  0
                </Badge>
              </Button>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Your Trusted Online Pharmacy
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Quality medicines delivered to your doorstep. Fast, reliable, and affordable healthcare.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Search for medicines, health products..." 
                className="pl-12 pr-4 py-6 text-lg rounded-full border-2 shadow-lg"
              />
              <Button className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full px-8">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-all border-2 hover:border-primary/20">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <Truck className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Get your medicines delivered within 24-48 hours</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-all border-2 hover:border-accent/20">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-4">
                <Shield className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">100% Authentic</h3>
              <p className="text-muted-foreground">All medicines sourced directly from manufacturers</p>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-all border-2 hover:border-primary/20">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <Clock className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">Our pharmacists are always available to help</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Medicines */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Featured Medicines</h2>
            <p className="text-muted-foreground">Popular and essential medicines for your health needs</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredMedicines.map((medicine) => (
              <Card key={medicine.id} className="overflow-hidden hover:shadow-xl transition-all border-2 hover:border-primary/20 group">
                <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <Package className="h-20 w-20 text-primary/30 group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-5">
                  <Badge className="mb-2">{medicine.category}</Badge>
                  <h3 className="font-semibold text-lg mb-2">{medicine.name}</h3>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-2xl font-bold text-primary">${medicine.price}</span>
                    <Button size="sm" className="rounded-full">Add to Cart</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button size="lg" variant="outline" className="rounded-full px-8">
              View All Medicines
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Need Help Finding the Right Medicine?</h2>
          <p className="text-xl mb-8 opacity-90">Our licensed pharmacists are here to assist you</p>
          <Button size="lg" variant="secondary" className="rounded-full px-8">
            Consult Now
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Package className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">MediCare Plus</span>
              </div>
              <p className="text-muted-foreground text-sm">Your trusted partner in healthcare and wellness.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Categories</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Pain Relief</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Antibiotics</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Supplements</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Track Order</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Returns</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 MediCare Plus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
