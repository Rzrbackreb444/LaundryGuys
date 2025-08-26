import { equipmentDatabase } from "@shared/schema";
import { db } from "./db";

const seedEquipment = [
  {
    name: "Speed Queen SC40 Commercial Washer",
    brand: "Speed Queen", 
    model: "SC40",
    category: "washer",
    type: "commercial",
    capacity: "40",
    msrpPrice: "12500",
    dimensions: {
      width: "27",
      height: "43",
      depth: "28",
      weight: "450"
    },
    powerRequirements: {
      voltage: "220V",
      phase: "Single",
      amps: "30"
    },
    cycleTime: 30,
    averageRating: "4.5",
    totalReviews: 127,
    overallScore: 88,
    prosConsAnalysis: {
      pros: ["Extremely reliable", "Fast cycle times", "Easy maintenance", "Industry standard", "Great warranty"],
      cons: ["Higher upfront cost", "Louder than some competitors", "Limited cycle options"]
    },
    bestUseCase: "High-volume self-service laundromats with heavy daily use",
    worstUseCase: "Low-volume locations where quiet operation is prioritized",
    dealerNetwork: { dealers: ["AAdvantage Laundry", "Tri-State Laundry", "PWS Laundry"] },
    affiliateCommission: "3.5"
  },
  {
    name: "Huebsch HC40 Commercial Washer",
    brand: "Huebsch",
    model: "HC40", 
    category: "washer",
    type: "commercial",
    capacity: "40",
    msrpPrice: "11200",
    dimensions: {
      width: "27",
      height: "43", 
      depth: "28",
      weight: "445"
    },
    powerRequirements: {
      voltage: "220V",
      phase: "Single",
      amps: "28"
    },
    cycleTime: 32,
    averageRating: "4.2",
    totalReviews: 89,
    overallScore: 82,
    prosConsAnalysis: {
      pros: ["Competitive pricing", "Good reliability", "Energy efficient", "Quiet operation"],
      cons: ["Slower than Speed Queen", "Fewer dealer locations", "Complex programming"]
    },
    bestUseCase: "Budget-conscious operators who prioritize quiet operation",
    worstUseCase: "High-volume locations requiring maximum speed",
    dealerNetwork: { dealers: ["Continental Girbau", "Laundry Solutions"] },
    affiliateCommission: "4.0"
  },
  {
    name: "Dexter DX4040 Commercial Dryer",
    brand: "Dexter",
    model: "DX4040",
    category: "dryer", 
    type: "commercial",
    capacity: "40",
    msrpPrice: "8900",
    dimensions: {
      width: "29",
      height: "61",
      depth: "30",
      weight: "320"
    },
    powerRequirements: {
      voltage: "220V",
      phase: "Single", 
      amps: "25"
    },
    cycleTime: 25,
    averageRating: "4.0",
    totalReviews: 64,
    overallScore: 78,
    prosConsAnalysis: {
      pros: ["Good value", "Fast drying", "Simple controls", "Reliable"],
      cons: ["Basic features", "Noisy operation", "Limited programming options"]
    },
    bestUseCase: "Cost-effective solution for standard drying needs", 
    worstUseCase: "Premium locations requiring advanced features",
    dealerNetwork: { dealers: ["Dexter Direct", "Equipment Solutions"] },
    affiliateCommission: "3.0"
  },
  {
    name: "Electrolux W5130H Washer-Extractor",
    brand: "Electrolux",
    model: "W5130H",
    category: "washer-extractor",
    type: "industrial",
    capacity: "132",
    msrpPrice: "45000",
    dimensions: {
      width: "48", 
      height: "52",
      depth: "42",
      weight: "1850"
    },
    powerRequirements: {
      voltage: "480V",
      phase: "Three",
      amps: "60"
    },
    cycleTime: 45,
    averageRating: "4.7",
    totalReviews: 32,
    overallScore: 92,
    prosConsAnalysis: {
      pros: ["Industrial grade", "High extraction speeds", "Energy efficient", "Professional controls"],
      cons: ["Very expensive", "Requires 3-phase power", "Complex installation"]
    },
    bestUseCase: "Large commercial operations and industrial laundries",
    worstUseCase: "Small self-service laundromats",
    dealerNetwork: { dealers: ["Electrolux Professional", "Industrial Laundry Systems"] },
    affiliateCommission: "2.5"
  },
  {
    name: "Milnor 36021V2J Washer-Extractor", 
    brand: "Milnor",
    model: "36021V2J",
    category: "washer-extractor",
    type: "industrial",
    capacity: "165",
    msrpPrice: "52000",
    dimensions: {
      width: "50",
      height: "54", 
      depth: "44",
      weight: "2100"
    },
    powerRequirements: {
      voltage: "480V",
      phase: "Three",
      ams: "75"
    },
    cycleTime: 40,
    averageRating: "4.8",
    totalReviews: 28,
    overallScore: 95,
    prosConsAnalysis: {
      pros: ["Legendary reliability", "Fastest extraction", "Built to last decades", "Superior cleaning"],
      cons: ["Premium price point", "Overkill for small operations", "Long lead times"]
    },
    bestUseCase: "High-end commercial laundries prioritizing maximum performance",
    worstUseCase: "Budget-conscious small operations",
    dealerNetwork: { dealers: ["Milnor Direct", "Institutional Laundry"] },
    affiliateCommission: "2.0"
  }
];

export async function seedEquipmentDatabase() {
  console.log("🌱 Seeding equipment database...");
  
  try {
    for (const equipment of seedEquipment) {
      await db.insert(equipmentDatabase).values(equipment);
      console.log(`✅ Added: ${equipment.brand} ${equipment.model}`);
    }
    
    console.log("🎉 Equipment database seeded successfully!");
  } catch (error) {
    console.error("❌ Error seeding equipment:", error);
  }
}