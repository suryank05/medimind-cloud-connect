export interface Medicine {
  id: number;
  name: string;
  genericName: string;
  description: string;
  price: number;
  category: string;
  manufacturer: string;
  inStock: boolean;
  dosage: string;
  prescriptionRequired: boolean;
}

// This service will integrate with OpenFDA API or RxNorm API
class MedicineService {
  private baseUrl = "https://api.fda.gov/drug"; // OpenFDA API

  async searchMedicines(query: string): Promise<Medicine[]> {
    try {
      // TODO: Implement real API call to OpenFDA
      // For now, returning mock data
      return this.getMockMedicines().filter((med) =>
        med.name.toLowerCase().includes(query.toLowerCase())
      );
    } catch (error) {
      console.error("Error searching medicines:", error);
      throw error;
    }
  }

  async getMedicineById(id: number): Promise<Medicine | null> {
    try {
      // TODO: Implement with Lovable Cloud database
      const medicines = this.getMockMedicines();
      return medicines.find((med) => med.id === id) || null;
    } catch (error) {
      console.error("Error fetching medicine:", error);
      throw error;
    }
  }

  async getMedicinesByCategory(category: string): Promise<Medicine[]> {
    try {
      // TODO: Implement with Lovable Cloud database
      return this.getMockMedicines().filter(
        (med) => med.category.toLowerCase() === category.toLowerCase()
      );
    } catch (error) {
      console.error("Error fetching medicines by category:", error);
      throw error;
    }
  }

  async getAllMedicines(): Promise<Medicine[]> {
    try {
      // TODO: Implement with Lovable Cloud database
      return this.getMockMedicines();
    } catch (error) {
      console.error("Error fetching all medicines:", error);
      throw error;
    }
  }

  // Mock data for development
  private getMockMedicines(): Medicine[] {
    return [
      {
        id: 1,
        name: "Paracetamol 500mg",
        genericName: "Acetaminophen",
        description: "Pain reliever and fever reducer",
        price: 5.99,
        category: "Pain Relief",
        manufacturer: "Generic Labs",
        inStock: true,
        dosage: "500mg tablets",
        prescriptionRequired: false,
      },
      {
        id: 2,
        name: "Ibuprofen 400mg",
        genericName: "Ibuprofen",
        description: "Anti-inflammatory pain reliever",
        price: 7.99,
        category: "Pain Relief",
        manufacturer: "Generic Labs",
        inStock: true,
        dosage: "400mg tablets",
        prescriptionRequired: false,
      },
      {
        id: 3,
        name: "Amoxicillin 250mg",
        genericName: "Amoxicillin",
        description: "Antibiotic for bacterial infections",
        price: 12.99,
        category: "Antibiotic",
        manufacturer: "PharmaCo",
        inStock: true,
        dosage: "250mg capsules",
        prescriptionRequired: true,
      },
      {
        id: 4,
        name: "Vitamin D3 1000IU",
        genericName: "Cholecalciferol",
        description: "Vitamin D supplement",
        price: 9.99,
        category: "Supplements",
        manufacturer: "VitaHealth",
        inStock: true,
        dosage: "1000IU softgels",
        prescriptionRequired: false,
      },
    ];
  }
}

export const medicineService = new MedicineService();
