import { Clock, Shield, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SearchBar from "@/components/SearchBar";
import MedicineCard from "@/components/MedicineCard";
import { Link } from "react-router-dom";

const Index = () => {
  const featuredMedicines = [
    { id: 1, name: "Paracetamol 500mg", price: 5.99, category: "Pain Relief", inStock: true },
    { id: 2, name: "Ibuprofen 400mg", price: 7.99, category: "Pain Relief", inStock: true },
    { id: 3, name: "Amoxicillin 250mg", price: 12.99, category: "Antibiotic", inStock: true },
    { id: 4, name: "Vitamin D3 1000IU", price: 9.99, category: "Supplements", inStock: true },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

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
            
            <SearchBar />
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
              <MedicineCard key={medicine.id} {...medicine} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
              <Link to="/medicines">View All Medicines</Link>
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

      <Footer />
    </div>
  );
};

export default Index;
