import type { Express } from "express";
import { eq, like, and, or } from "drizzle-orm";
import { db } from "../db";
import { equipmentDatabase, diagnosticSessions, partsDatabase } from "@shared/schema";
import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error('Missing required OpenAI API key: OPENAI_API_KEY');
}

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export function registerEquipmentRoutes(app: Express) {
  
  // Search equipment database
  app.get("/api/equipment/search", async (req, res) => {
    try {
      const { query } = req.query;
      
      if (!query || typeof query !== 'string') {
        return res.status(400).json({ message: "Search query is required" });
      }

      const results = await db
        .select()
        .from(equipmentDatabase)
        .where(
          or(
            like(equipmentDatabase.brand, `%${query}%`),
            like(equipmentDatabase.model, `%${query}%`)
          )
        )
        .limit(10);

      res.json(results);
    } catch (error: any) {
      console.error("Equipment search error:", error);
      res.status(500).json({ message: "Equipment search failed: " + error.message });
    }
  });

  // Get equipment by ID with full specifications
  app.get("/api/equipment/:id", async (req, res) => {
    try {
      const { id } = req.params;
      
      const [equipment] = await db
        .select()
        .from(equipmentDatabase)
        .where(eq(equipmentDatabase.id, id));

      if (!equipment) {
        return res.status(404).json({ message: "Equipment not found" });
      }

      res.json(equipment);
    } catch (error: any) {
      console.error("Equipment fetch error:", error);
      res.status(500).json({ message: "Equipment fetch failed: " + error.message });
    }
  });

  // AI-powered diagnostic analysis
  app.post("/api/equipment/diagnose", async (req, res) => {
    try {
      const { equipmentId, brand, model, serialNumber, age, issueDescription, symptoms } = req.body;

      if (!brand || !model || !issueDescription) {
        return res.status(400).json({ message: "Brand, model, and issue description are required" });
      }

      // Get equipment data for context
      let equipmentData = null;
      if (equipmentId) {
        const [equipment] = await db
          .select()
          .from(equipmentDatabase)
          .where(eq(equipmentDatabase.id, equipmentId));
        equipmentData = equipment;
      }

      // Prepare AI prompt with technical context
      const prompt = `
You are a commercial laundry equipment technician with 30+ years of experience. Analyze this equipment issue and provide expert diagnosis.

Equipment Details:
- Brand: ${brand}
- Model: ${model}
- Serial Number: ${serialNumber || 'Not provided'}
- Age: ${age ? age + ' years' : 'Unknown'}
- Equipment Type: ${equipmentData?.category || 'Commercial laundry equipment'}

Issue Description: ${issueDescription}

Symptoms: ${symptoms?.join(', ') || 'None specified'}

${equipmentData?.commonIssues ? `
Known Common Issues for this model:
${JSON.stringify(equipmentData.commonIssues, null, 2)}
` : ''}

Provide a comprehensive diagnosis including:
1. Most likely cause (be specific)
2. Confidence level (0-100%)
3. Step-by-step repair instructions
4. Required parts with part numbers if possible
5. Estimated repair time in minutes
6. Difficulty level (Easy/Medium/Hard/Professional)
7. Estimated total cost including parts and labor

Format your response as JSON with the following structure:
{
  "diagnosis": "detailed diagnosis explanation",
  "confidence": 85,
  "repairSteps": ["step 1", "step 2", "step 3"],
  "partsNeeded": [
    {
      "name": "Part Name",
      "partNumber": "P123456",
      "price": 45.99,
      "supplier": "Parts Supplier"
    }
  ],
  "estimatedTime": 60,
  "difficulty": "Medium",
  "estimatedCost": 125.50,
  "safetyWarnings": ["warning 1", "warning 2"]
}
`;

      // Call OpenAI for expert analysis
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are an expert commercial laundry equipment technician with 30+ years of experience. Provide precise, actionable technical guidance based on real-world experience. Always prioritize safety and accuracy."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.3 // Lower temperature for more consistent technical responses
      });

      const aiResult = JSON.parse(response.choices[0].message.content);

      // Store diagnostic session in database
      const [session] = await db
        .insert(diagnosticSessions)
        .values({
          userId: req.user?.id?.toString() || null,
          equipmentId: equipmentId || null,
          brand,
          model,
          serialNumber,
          age,
          issueDescription,
          symptoms: symptoms || [],
          diagnosis: aiResult,
          repairSteps: aiResult.repairSteps || [],
          partsNeeded: aiResult.partsNeeded || [],
          estimatedCost: aiResult.estimatedCost || 0,
          difficulty: aiResult.difficulty || 'Medium',
          estimatedTime: aiResult.estimatedTime || 60
        })
        .returning();

      res.json({
        sessionId: session.id,
        ...aiResult
      });

    } catch (error: any) {
      console.error("AI diagnosis error:", error);
      res.status(500).json({ message: "Diagnostic analysis failed: " + error.message });
    }
  });

  // Get diagnostic session history
  app.get("/api/equipment/diagnostics", async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Authentication required" });
      }

      const sessions = await db
        .select()
        .from(diagnosticSessions)
        .where(eq(diagnosticSessions.userId, req.user.id?.toString()))
        .orderBy(diagnosticSessions.createdAt);

      res.json(sessions);
    } catch (error: any) {
      console.error("Diagnostic history error:", error);
      res.status(500).json({ message: "Failed to fetch diagnostic history: " + error.message });
    }
  });

  // Search parts database
  app.get("/api/parts/search", async (req, res) => {
    try {
      const { query, category, brand } = req.query;
      
      let whereConditions = [];
      
      if (query && typeof query === 'string') {
        whereConditions.push(like(partsDatabase.name, `%${query}%`));
      }
      
      if (category && typeof category === 'string') {
        whereConditions.push(eq(partsDatabase.category, category));
      }
      
      if (brand && typeof brand === 'string') {
        whereConditions.push(eq(partsDatabase.brand, brand));
      }

      const results = await db
        .select()
        .from(partsDatabase)
        .where(whereConditions.length > 0 ? and(...whereConditions) : undefined)
        .limit(20);

      res.json(results);
    } catch (error: any) {
      console.error("Parts search error:", error);
      res.status(500).json({ message: "Parts search failed: " + error.message });
    }
  });

  // Seed initial equipment database (for demo)
  app.post("/api/equipment/seed", async (req, res) => {
    try {
      const seedData = [
        {
          brand: "Speed Queen",
          model: "SFNNCASP113TW01",
          category: "washer",
          subcategory: "front_load",
          serialNumberPattern: "^SQ[0-9]{8}$",
          manufacturingYears: "2015-2024",
          specifications: {
            capacity: "27 lbs",
            dimensions: "27.5\" W x 31.5\" D x 43\" H",
            voltage: "220V",
            waterTemp: "Up to 160°F",
            spinSpeed: "200 G-Force"
          },
          commonIssues: [
            "Door seal leakage - usually due to soap buildup",
            "Drain pump failure - debris blockage common",
            "Control board malfunction - water damage related",
            "Bearing wear - normal after 5-7 years heavy use"
          ],
          partsCompatibility: {
            drainPump: "SQ-DP-113",
            doorSeal: "SQ-DS-27",
            controlBoard: "SQ-CB-NCB"
          },
          manualUrl: "/manuals/speed-queen-sfnncasp113tw01.pdf",
          brochureData: {
            title: "Speed Queen Commercial Front Load Washer",
            highlights: ["Commercial Grade", "Quantum Controls", "5-Year Warranty"]
          }
        },
        {
          brand: "Huebsch",
          model: "HXN111WD",
          category: "stack",
          subcategory: "washer_dryer",
          serialNumberPattern: "^HU[0-9]{6}$",
          manufacturingYears: "2018-2024",
          specifications: {
            washerCapacity: "11 lbs",
            dryerCapacity: "11 lbs",
            dimensions: "27\" W x 28\" D x 75\" H",
            voltage: "220V/440V",
            gasHookup: "Natural Gas or LP"
          },
          commonIssues: [
            "Lint filter clogging in dryer section",
            "Water level sensor issues in washer",
            "Door alignment problems over time",
            "Timer motor failure after heavy use"
          ]
        },
        {
          brand: "Continental Girbau",
          model: "CW-40",
          category: "washer", 
          subcategory: "commercial",
          serialNumberPattern: "^CG[0-9]{7}$",
          manufacturingYears: "2020-2024",
          specifications: {
            capacity: "40 lbs",
            extractorSpeed: "200 G-Force",
            waterTemp: "Up to 185°F",
            programmableControls: "50 programs"
          },
          commonIssues: [
            "High-temp sensor calibration drift",
            "Extract unbalance sensor sensitivity",
            "Door lock mechanism wear",
            "Water inlet valve scaling"
          ]
        }
      ];

      // Check if data already exists
      const existing = await db.select().from(equipmentDatabase).limit(1);
      if (existing.length > 0) {
        return res.json({ message: "Equipment database already seeded" });
      }

      await db.insert(equipmentDatabase).values(seedData);
      
      res.json({ message: "Equipment database seeded successfully", count: seedData.length });
    } catch (error: any) {
      console.error("Database seed error:", error);
      res.status(500).json({ message: "Database seeding failed: " + error.message });
    }
  });
}