# StreetChef

> **Experience a taste of home.**

StreetChef is a mobile-first, web-based food-tech platform that connects local home chefs ("StreetChefs") with consumers ("Eaters"), fostering community through authentic, home-cooked cuisine.

---

## 🎯 Vision

StreetChef empowers home chefs to turn their kitchens into viable businesses by fostering community through cuisine, building a bridge between tradition and technology.

## 🚀 Mission

StreetChef lays the groundwork for a decentralised, community-powered food economy. We do this by equipping local chefs through our platform, celebrating home-grown cuisine and delivering wholesome home cooked meals to every doorstep. This allows us to connect people through cuisine, culture & community.

## 🌟 Purpose

StreetChefs in every community, across every culture.

---

## 💡 Core Values

- **Service** - We believe in leading by serving. And service is our way of life.
- **Hospitality** - Just like service, hospitality brings care and empathy to all we do.
- **Trust** - Building authentic relationships with our community.
- **Ubuntu** - I am because we are - fostering collective success.

---

## 📱 Platform Overview

### For Eaters

- Discover and order meals from local chefs
- Filter by cuisine, dietary needs, or location
- Pay securely and track orders in real-time
- Review and rate meals and chefs
- Experience authentic, home-cooked food delivered to your doorstep

### For Chefs (StreetChefs)

- Create a profile and share your culinary story
- List meals with photos, descriptions, and pricing
- Manage orders and availability
- Complete food safety verification
- Get paid securely for your culinary creations
- Build a local customer base

---

## 🎯 Target Market

StreetChef serves individuals and families who desire authentic, convenient, and healthy home-cooked meals:

- **Busy professionals** seeking quality meals without the time commitment
- **Students** looking for affordable, nutritious home-style cooking
- **Families** wanting variety and convenience
- **Health-conscious eaters** prioritizing wholesome, home-cooked meals

---

## 💰 Revenue Streams

### Primary Model
Commission fee charged to chefs on successful orders

### Secondary Streams
- **Subscription Model**: Optional premium features for eaters
- **B2B Offering**: Corporate catering and meal plans
- **Affiliate Marketplace**: Cookware, tools, and branded attire

---

## 🤝 Key Partnerships

### Logistics
**GreenRiders** - Eco-friendly, last-mile delivery services

### Payment Gateways
Secure payment integration with platforms such as:
- Stripe
- Paystack
- Yoco

### Retail Collaborations
Exploring partnerships with culinary brands:
- Yuppiechef
- @Home

---

## 👥 The Team

### Directors

**Austin Le Roux** - *Chief Technology Officer*  
Manages the platform's engineering and digital strategy.

**Ashley Idas** - *Director of User & Brand Experience*  
Focuses on building the user community through authentic relationships and storytelling.

**Ntando Lurwengu** - *Director of Supply Chain & Platform Operations*  
Oversees the entire ecosystem, from the chef to the eater.

**Tino Shereni** - *Director of Community & Admin Operations*  
Leads chef onboarding, customer engagement, and strategic partnerships.

**Jason Tomlinson** - *Director of Culinary Standards & Brand Content*  
Manages food safety standards and the brand's culinary narrative.

### Operational & Support Team

**Lao Oni** - *Frontend Developer*  
Designs and develops a visually intuitive and responsive user interface for both eaters and chefs.

**Ryan Makoni** - *Backend Developer & Security Lead*  
Builds robust backend systems and APIs while overseeing data protection and infrastructure security.

**Nadeem Dante** - *UI/UX Designer*  
Designs and refines the user interface to ensure the platform is intuitive, visually appealing, and optimized for an exceptional user experience.

---

## 🛠️ Technical Stack

This repository contains both the backend and frontend components of the StreetChef platform.

### Backend
- **Language**: Go 1.24.4
- **Framework**: Gin (HTTP web framework)
- **Database**: MongoDB
- **API**: RESTful architecture
- **Features**: Secure data handling, real-time order tracking, payment gateway integration

### Frontends (3 Applications)
- **Framework**: React Native (Expo)
- **Platform**: iOS, Android, and Web
- **UI**: Mobile-first responsive design
- **Applications**:
  - **Eater App** - Customer-facing application
  - **Chef App** - Chef dashboard and management
  - **Admin App** - Administrative panel

---

## 📦 Project Structure

```
street_chef/
├── backend/              # Go backend services and APIs
├── frontend-eater/       # Eater app (customer)
├── frontend-chef/        # Chef app (chef dashboard)
├── frontend-admin/       # Admin app (admin panel)
├── docs/                 # Documentation
├── docker-compose.yml    # Docker orchestration
├── QUICKSTART.md         # Quick start guide
├── MULTI_FRONTEND_GUIDE.md # Multi-frontend setup guide
├── DOCKER_SETUP.md       # Detailed Docker setup guide
└── README.md             # This file
```

---

## 🚦 Getting Started

### Quick Start with Docker (Recommended)

Get the entire application running in 3 steps:

```bash
# 1. Start all services (backend + 3 frontends + database)
docker-compose up --build

# 2. Open in browser for web testing
# Eater App:  http://localhost:8081
# Chef App:   http://localhost:8082
# Admin App:  http://localhost:8083

# 3. For mobile testing, scan the QR code with Expo Go app
# Each app generates its own QR code in the logs
```

📚 **Documentation:**
- [Quick Start Guide](./QUICKSTART.md) - Get running in 3 steps
- [Multi-Frontend Guide](./MULTI_FRONTEND_GUIDE.md) - Managing 3 frontend apps
- [Docker Setup Guide](./DOCKER_SETUP.md) - Comprehensive setup for web and mobile
- [Hot Reload Guide](./HOT_RELOAD_GUIDE.md) - How hot reload works for backend & frontend

### Development Without Docker

**Backend:**
```bash
cd backend
go mod download
go run cmd/api/main.go
```

**Frontends:**
```bash
# Eater App
cd frontend-eater && npm install && npm start

# Chef App
cd frontend-chef && npm install && npm start

# Admin App
cd frontend-admin && npm install && npm start
```

---

## 📄 License

*License information to be added.*

---

## 📞 Contact

For more information about StreetChef, please reach out to our team.

---

**Built with ❤️ by the StreetChef Team**

*Connecting communities through cuisine, one meal at a time.*
