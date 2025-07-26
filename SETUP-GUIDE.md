# LAUNDRY GUYS PLATFORM - SETUP & EDITING GUIDE

## **QUICK START FOR EDITING**

### **Key Files You'll Want to Edit**

#### **1. Nicholas Kremers Profile & Rates**
```typescript
// File: client/src/pages/ConsultingMarketplace.tsx
// Line 15-25: Update consultation rates and bio
const consultants = [
  {
    name: "Nicholas Kremers",
    age: 43,                    // ← Edit age here
    experience: "25+ years",    // ← Edit experience here
    rate: 399,                  // ← Edit hourly rate here
    successRate: 96.7,         // ← Edit success rate here
    responseTime: "<1 hour",   // ← Edit response time here
  }
];
```

#### **2. Company Information & Branding**
```typescript
// File: shared/industryConfig.ts
// Line 50-70: Main laundromat industry config
export const industryTemplates = {
  laundromat: {
    expert: {
      name: "Nicholas Kremers",        // ← Edit expert name
      consultationRate: 399,          // ← Edit consultation rate
      // ... other expert details
    },
    branding: {
      primaryColor: "#0ea5e9",       // ← Edit brand colors
      industryTagline: "...",        // ← Edit tagline
      // ... other branding
    }
  }
};
```

#### **3. Pricing & Revenue Settings**
```typescript
// File: shared/tokenPricing.ts
// Edit token pricing and package deals
export const tokenPricing = {
  packages: [
    { tokens: 100, price: 29, bonus: 0 },      // ← Edit pricing
    { tokens: 500, price: 149, bonus: 50 },   // ← Edit pricing
    // ... more packages
  ]
};
```

#### **4. SEO & Marketing Content**
```typescript
// File: client/src/components/SEOHead.tsx
// Line 16-20: Production meta tags
const productionDefaults = {
  title: 'Laundry Guys - #1 Laundromat Business Platform',  // ← Edit title
  description: 'The world\'s largest laundromat...',        // ← Edit description
  keywords: 'laundromat business, commercial laundry...',   // ← Edit keywords
};
```

### **2. Easy Configuration Files**

#### **Industry White-Label Settings**
```bash
# File: shared/industryConfig.ts
# Add new industries or modify existing ones:

auto: {
  name: "Auto Repair Equipment",
  setupFee: 75000,              # ← Edit setup fee
  commissionRate: 0.15,         # ← Edit commission rate
  expert: {
    name: "Your Expert Name",   # ← Add industry expert
    rate: 299,                  # ← Set consultation rate
  }
}
```

#### **Revenue & Commission Structure**
```bash
# File: shared/tokenPricing.ts
# Edit commission rates:

equipmentCommission: 0.015,     # 1.5% equipment sales
realEstateCommission: 0.01,     # 1% real estate sales
consultingCommission: 0.25,     # 25% consulting revenue
```

### **3. Database & Content Management**

#### **Adding New Equipment Categories**
```sql
-- Connect to database and add categories:
INSERT INTO equipment_categories (name, commission_rate) 
VALUES ('Speed Queen', 0.015), ('Dexter', 0.015);
```

#### **Updating User Permissions**
```typescript
// File: server/storage.ts
// Modify user roles and permissions:
export const userRoles = {
  admin: ['create', 'edit', 'delete', 'approve'],
  vendor: ['create', 'edit'],
  buyer: ['view', 'purchase']
};
```

## **CONTENT EDITING SHORTCUTS**

### **Homepage Hero Section**
```typescript
// File: client/src/pages/LaundryGuysHomePremium.tsx
// Line 20-30: Edit main headline and value proposition
```

### **Navigation Menu**
```typescript
// File: client/src/components/LaundryGuysNavigation.tsx
// Line 15-40: Add/remove navigation items
```

### **Footer Information**
```typescript
// File: client/src/components/footer.tsx
// Edit contact info, social links, legal pages
```

## **ADVANCED CUSTOMIZATION**

### **White-Label Partner Onboarding**
```typescript
// File: client/src/components/WhiteLabelConfigurator.tsx
// Complete visual customization tool for partners:
// - Logo upload
// - Color scheme selection
// - Content customization
// - Revenue calculator
```

### **Industry-Specific Templates**
```bash
# Add new industry templates:
# 1. Update shared/industryConfig.ts with new industry
# 2. Create industry-specific pages in client/src/pages/
# 3. Add routing in client/src/App.tsx
# 4. Update navigation in components/
```

### **API Endpoints for Custom Features**
```typescript
// File: server/routes.ts
// Add custom endpoints:
app.post('/api/custom-feature', async (req, res) => {
  // Your custom logic here
});
```

## **DEPLOYMENT & DOMAIN SETUP**

### **Connect laundryguys.net Domain**
```bash
# 1. DNS Configuration (Your Domain Registrar):
Type    Name    Value                   TTL
A       @       35.185.44.232          300
CNAME   www     laundryguys.net        300

# 2. Replit Settings:
# - Go to project settings → Domains
# - Add: laundryguys.net
# - Wait for SSL verification
```

### **Environment Variables for Production**
```bash
# Required for production:
NODE_ENV=production
DATABASE_URL=[Your PostgreSQL URL]
STRIPE_SECRET_KEY=[Your Stripe Secret Key]
VITE_STRIPE_PUBLIC_KEY=[Your Stripe Public Key]
DOMAIN=laundryguys.net
BASE_URL=https://laundryguys.net
```

## **QUICK EDITING WORKFLOWS**

### **Update Nicholas Kremers Info (2 minutes)**
1. Edit `client/src/pages/ConsultingMarketplace.tsx` (rates & bio)
2. Edit `shared/industryConfig.ts` (expert profile)
3. Save - changes appear immediately

### **Add New Industry Template (10 minutes)**
1. Copy existing industry in `shared/industryConfig.ts`
2. Modify expert, branding, market data
3. Add to white-label configurator options
4. Test in `/tools-marketplace`

### **Update Pricing (5 minutes)**
1. Edit `shared/tokenPricing.ts` (token packages)
2. Edit consultation rates in consultant profiles
3. Update commission rates for equipment/real estate

### **Customize Branding (15 minutes)**
1. Replace logo in `attached_assets/`
2. Update colors in `shared/industryConfig.ts`
3. Modify meta tags in `client/src/components/SEOHead.tsx`
4. Update footer and navigation components

## **MONITORING & ANALYTICS**

### **Track Performance**
```typescript
// Built-in analytics in:
// - User dashboard (engagement metrics)
// - Purchase history (revenue tracking)
// - Market intelligence (trend analysis)
```

### **Database Queries for Insights**
```sql
-- Revenue by service type:
SELECT type, SUM(amount) FROM purchases WHERE status='completed' GROUP BY type;

-- User engagement:
SELECT COUNT(*) as active_users FROM users WHERE last_login > NOW() - INTERVAL '7 days';

-- Equipment listings performance:
SELECT category, COUNT(*) as listings FROM equipment GROUP BY category;
```

## **SUPPORT & MAINTENANCE**

### **Regular Updates Needed**
- **Monthly**: Update Nicholas Kremers success stories and testimonials
- **Quarterly**: Review and adjust consultation rates and commission structure
- **Annually**: Update industry market data and growth projections

### **Backup & Security**
- Database automatically backed up by Replit
- Code version controlled with automatic checkpoints
- Payment processing secured through Stripe

The platform is designed for easy editing and expansion. All key business logic is centralized in configuration files, making updates quick and safe!