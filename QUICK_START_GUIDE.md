# 🚀 Quick Start Guide - Church Contribution Tracker

## Problem Solved ✅

The compilation error was due to a package declaration mismatch:
- **Issue:** `ChurchTrackerApplication.java` was in package `com.church.tracker` but the class file location was in `com.church`
- **Solution:** Updated package to `com.church` and added `@SpringBootApplication(scanBasePackages = {"com.church.tracker"})`

---

## 🔧 Running the Project

### **Option 1: Using Pre-built JAR (Fastest)**

```bash
# Terminal 1: Start Backend
cd ~/contribution-tracker/backend
java -jar target/tracker-1.0.0.jar

# Expected output:
# 🇰🇪 Church Contribution Tracker Started!
# 📍 API: http://localhost:8080/api
# 📚 Swagger: http://localhost:8080/swagger-ui.html
```

```bash
# Terminal 2: Start Frontend
cd ~/contribution-tracker/frontend
npm install  # Only needed first time
npm run dev

# Expected output:
# VITE v7.3.0  ready in XXX ms
# ➜  Local:   http://localhost:5173
```

### **Option 2: Using Maven (Full Build)**

```bash
# Terminal 1: Build & Run Backend
cd ~/contribution-tracker/backend
mvn clean install
mvn spring-boot:run
```

---

## 📋 Verification Checklist

### Backend Ready? ✅
```bash
curl http://localhost:8080/api/members
# Should return:
# [{"id":1,"name":"John Doe",...}]
```

### Frontend Ready? ✅
```
Open http://localhost:5173 in browser
Should see dashboard with 3 members
```

---

## 🧪 Testing Member Management

### 1. **View Members**
```
Navigate to: Sidebar → Members
Should see: John Doe, Jane Mwangi, Peter Otieno
```

### 2. **Add Member** 
```
Click: "Add Member" button
Fill: Name, Email, Phone, County
Click: "Add Member" 
Expect: Success message + new member in list
```

### 3. **Edit Member**
```
Hover over member card
Click: Blue edit button
Change: Phone number (e.g., 0799999999)
Click: "Update Member"
Expect: Member card updates with new data
```

### 4. **Delete Member**
```
Hover over member card  
Click: Red delete button
Confirm: Click "Delete Member" in modal
Expect: Member removed from list
```

### 5. **Search & Filter**
```
Type in search: "john"
Filter by county: "Nairobi"
Sort by: "Recently Joined"
Expect: List updates instantly
```

---

## 🎨 Dashboard Features

### View:
```
1. KPI Cards (top) - Total, Members, Average, This Month
2. Financial Chart (top-left) - Area/Bar toggle + stats
3. Donut Chart (top-right) - Contribution breakdown
4. Heatmap (full-width) - Weekly activity patterns
5. Transaction Ledger (bottom-left) - Recent contributions
6. AI Insights (bottom-right) - Smart recommendations
```

---

## 📊 API Endpoints

### Members
```
GET    /api/members              → List all
POST   /api/members              → Create new
GET    /api/members/{id}         → Get by ID
PUT    /api/members/{id}         → Update
DELETE /api/members/{id}         → Delete
GET    /api/members/county/{name} → By county
```

### Contributions
```
GET    /api/contributions        → List all
POST   /api/contributions/add    → Create new
GET    /api/contributions/{id}   → Get by ID
PUT    /api/contributions/{id}   → Update
DELETE /api/contributions/{id}   → Delete
GET    /api/contributions/summary → Dashboard KPIs
GET    /api/contributions/member/{id} → By member
```

---

## 🔴 Troubleshooting

### **Error: "Cannot find module npm"**
```bash
# Install Node.js 18+
# Download: https://nodejs.org
# Verify: node --version && npm --version
```

### **Error: "Port 8080 already in use"**
```bash
# Kill existing process
lsof -i :8080
kill -9 <PID>

# Or use different port
export SERVER_PORT=8081
java -jar target/tracker-1.0.0.jar
```

### **Error: "Port 5173 already in use"**
```bash
# Kill existing process
lsof -i :5173
kill -9 <PID>

# Or Vite will use next available port
npm run dev
```

### **Error: "Content type not supported 500"**
- ✅ Fixed in latest MemberController
- Backend should have `consumes = "application/json"` on POST/PUT

### **Error: "Cannot connect to API"**
```bash
# Check if backend is running
curl http://localhost:8080/api/members

# Check frontend env
# .env should have: VITE_API_URL=http://localhost:8080
```

---

## 📁 Project Structure

```
contribution-tracker/
├── backend/                    # Spring Boot API
│   ├── src/main/java/com/church/tracker/
│   │   ├── controller/        # REST endpoints
│   │   ├── service/           # Business logic
│   │   ├── entity/            # Database models
│   │   ├── repository/        # Database access
│   │   └── exception/         # Error handling
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   └── data.sql           # Sample data
│   └── pom.xml               # Maven dependencies
│
├── frontend/                  # React + Vite
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── MembersPage.tsx
│   │   │   ├── MemberForm.tsx
│   │   │   ├── MemberCard.tsx
│   │   │   ├── DeleteConfirmationModal.tsx
│   │   │   ├── ContributionDashboard.tsx
│   │   │   ├── FinancialChart.tsx
│   │   │   ├── DonutChart.tsx
│   │   │   ├── Heatmap.tsx
│   │   │   ├── KpiCard.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── pages/
│   │   │   ├── MembersPage.tsx
│   │   │   ├── ContributionForm.tsx
│   │   │   └── ReportsPage.tsx
│   │   ├── api/
│   │   │   ├── index.ts      # API functions
│   │   │   └── axiosConfig.ts
│   │   ├── styles/
│   │   │   └── tailwind.css
│   │   ├── main.tsx          # Entry point
│   │   └── App.tsx           # Router setup
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.cjs
│
├── Documentation/
│   ├── PRESENTATION_SCRIPT.md
│   ├── CHART_ENHANCEMENTS.md
│   ├── UI_UX_GUIDE.md
│   ├── COLOR_COMPONENT_REFERENCE.md
│   ├── COMPLETION_CHECKLIST.md
│   └── ENHANCEMENT_SUMMARY.md
│
└── README.md
```

---

## 🎓 Key Concepts

### **Frontend Technologies**
- **React 19.2** - Component-based UI
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first styling
- **Recharts** - Data visualization
- **Framer Motion** - Smooth animations
- **Axios** - HTTP client

### **Backend Technologies**
- **Spring Boot 2.7.14** - Enterprise framework
- **Java 11** - Language
- **Hibernate/JPA** - ORM
- **H2** - In-memory DB (dev)
- **MySQL Support** - Production ready

### **Architecture Patterns**
- **REST API** - Resource-based endpoints
- **MVC** - Model-View-Controller pattern
- **Repository Pattern** - Data access layer
- **Service Layer** - Business logic
- **Dependency Injection** - Spring IoC

---

## 🌐 Environment Variables (Optional)

### **Backend** (`backend/src/main/resources/application.properties`)
```properties
# Current (Development)
spring.datasource.url=jdbc:h2:mem:churchdb
spring.jpa.hibernate.ddl-auto=create
server.port=8080

# For Production
spring.datasource.url=jdbc:mysql://localhost:3306/church_tracker
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=validate
```

### **Frontend** (`.env` in frontend/)
```env
VITE_API_URL=http://localhost:8080
VITE_APP_NAME=Church Contribution Tracker
```

---

## 📚 Additional Resources

### Documentation Files
- `PRESENTATION_SCRIPT.md` - Full 15-min presentation
- `CHART_ENHANCEMENTS.md` - Technical details of charts
- `UI_UX_GUIDE.md` - User interface guide
- `COLOR_COMPONENT_REFERENCE.md` - Design system
- `COMPLETION_CHECKLIST.md` - 200+ items verification

### External Links
- **React Docs:** https://react.dev
- **Spring Boot:** https://spring.io/projects/spring-boot
- **Tailwind CSS:** https://tailwindcss.com
- **Recharts:** https://recharts.org

---

## ✅ Success Indicators

When running successfully, you should see:

**Backend Terminal:**
```
🇰🇪 Church Contribution Tracker Started!
📍 API: http://localhost:8080/api
📚 Swagger: http://localhost:8080/swagger-ui.html
💾 H2 Console: http://localhost:8080/h2-console
```

**Frontend Terminal:**
```
VITE v7.3.0  ready in 245 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

**Browser (http://localhost:5173):**
- Dashboard visible with charts
- Sidebar with navigation
- Members page shows 3 members
- "Add Member" button clickable
- All charts rendering with data

---

## 🎉 You're Ready!

```bash
# Start both terminals and you're good to go:
Terminal 1: cd backend && java -jar target/tracker-1.0.0.jar
Terminal 2: cd frontend && npm run dev

# Open: http://localhost:5173
# Enjoy! 🚀
```

---

**Last Updated:** December 16, 2025  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

