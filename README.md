# 🏥 CareVanta AI

### AI-Powered Elderly Care Management, Smart Fall Detection & Healthcare Coordination Platform

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/Project-MCA%20Main%20Project-blue?style=for-the-badge](https://img.shields.io/badge/Project-MCA%20Main%20Project-blue?style=for-the-badge)" />
&#x20; \<img src="[https://img.shields.io/badge/Status-Planning%20%26%20Design-orange?style=for-the-badge](https://img.shields.io/badge/Status-Planning%20%26%20Design-orange?style=for-the-badge)" />
&#x20; \<img src="[https://img.shields.io/badge/Architecture-Full%20Stack-green?style=for-the-badge](https://img.shields.io/badge/Architecture-Full%20Stack-green?style=for-the-badge)" />
\</p>

## 📌 About the Project

**CareVanta AI** is an AI-powered elderly care management and healthcare coordination platform designed to improve elderly safety, healthcare accessibility, and family care coordination.

The platform aims to connect elderly individuals, their guardians, professional caretakers, and doctors through an integrated ecosystem of mobile applications and a web-based administrative dashboard.

CareVanta AI focuses on simplifying elderly care through caretaker service booking, doctor appointments, digital medical records, medication reminders, AI-assisted healthcare information, and prototype-based smartphone camera-assisted fall detection.

The primary objective is to make elderly care more accessible, organized, and privacy-conscious while helping family members coordinate care remotely.

## 🎯 Project Objectives

- Simplify elderly care coordination for family members and guardians.
- Provide a structured marketplace for professional caretaker services.
- Enable convenient doctor appointments and online consultations.
- Maintain and organize elderly medical records digitally.
- Provide AI-assisted medical report explanation and summarization.
- Develop a prototype-based smartphone camera-assisted fall detection system.
- Support emergency alerts and real-time notifications.
- Promote privacy-conscious and consent-based elderly monitoring.

## 🏗️ System Architecture

CareVanta AI is planned with the following application structure:

| Application     | Technology                   | Purpose                                      |
| --------------- | ---------------------------- | -------------------------------------------- |
| Main Mobile App | React Native + Expo          | Guardian, Elderly, Caretaker and Doctor      |
| Monitoring App  | React Native + Expo + Kotlin | Smartphone camera-based monitoring prototype |
| Admin Dashboard | React + Vite + Tailwind CSS  | Platform administration                      |
| Backend         | Node.js + Express.js         | Shared backend services                      |
| AI Service      | Python + FastAPI             | AI-assisted healthcare services              |
| Database        | MongoDB                      | Centralized data management                  |

All applications are designed to communicate with a shared backend.

## 🧩 Main Modules

The platform consists of four major modules.

### 1. User Module

Provides two account types:

**Guardian**

- Register and manage guardian accounts.
- Link elderly profiles with appropriate consent.
- Search and book caretakers.
- Schedule doctor appointments.
- Access authorized medical records.
- Manage medication schedules.
- Receive emergency and fall detection alerts.
- Track bookings, appointments, and payments.

**Elderly Person**

- Access personal care dashboard.
- View caretaker and appointment information.
- Access personal medical records.
- Receive medication reminders.
- Trigger emergency SOS.
- Contact linked guardians.

### 2. Caretaker Module

- Caretaker registration and authentication.
- Profile and document verification.
- Manage experience, skills, and services.
- Create hourly, daily, weekly, and monthly packages.
- Manage availability and schedules.
- Accept or reject booking requests.
- Care session check-in and check-out.
- Submit care service reports.
- Manage earnings and reviews.

### 3. Doctor Module

- Doctor registration and verification.
- Manage medical profile and specialization.
- Set consultation fees and availability.
- Manage patient appointments.
- Conduct online audio/video consultations.
- Access authorized patient medical records.
- Maintain consultation notes.
- Generate digital prescriptions.
- Manage follow-up appointments.

### 4. Admin Module

- Centralized dashboard.
- User account management.
- Caretaker document verification.
- Doctor qualification verification.
- Care package approval.
- Booking and appointment monitoring.
- Emergency incident management.
- Payment monitoring.
- Review moderation.
- Platform reports and analytics.

## 🤖 AI-Assisted Healthcare

The AI component is intended to help users understand and organize healthcare-related information.

Planned capabilities:

- Medical report text extraction.
- AI-powered report summarization.
- Explanation of medical information in simple language.
- Context-aware healthcare information assistance.
- Medical history summarization using authorized records.

**Medical Disclaimer:** CareVanta AI is not designed to diagnose medical conditions, prescribe medicines, or replace professional medical advice.

## 📷 Smart Fall Detection – Prototype

CareVanta AI plans to demonstrate smartphone camera-assisted fall detection using a dedicated Android smartphone.

**Planned technologies:**

- React Native + Expo
- Kotlin Native Android Integration
- Android CameraX
- MediaPipe Pose Landmarker
- Custom movement and posture analysis algorithm

**Planned workflow:**

1. Capture camera frames using an Android smartphone.
2. Detect body landmarks using MediaPipe Pose.
3. Analyze posture and movement patterns.
4. Identify potential fall-related events.
5. Display a user confirmation countdown.
6. Trigger emergency notifications when required.

**Prototype Scope:**

The current academic implementation is planned as a smartphone camera-based prototype. A permanent CCTV installation is not included in the demonstration scope. Controlled camera testing and simulated fall scenarios will be used to evaluate the detection workflow.

The design prioritizes consent-based monitoring and on-device processing without continuous cloud video uploads.

Dedicated smart camera and wearable device integrations are considered future enhancements.

## 🛠️ Technology Stack

### Frontend

- React.js
- React Native
- Expo
- Vite
- Tailwind CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Role-Based Access Control (RBAC)

### AI & Computer Vision

- Python
- FastAPI
- Google Gemini API
- MediaPipe Pose Landmarker
- Android CameraX
- Kotlin

### Real-Time Communication

- Socket.IO
- WebRTC
- Firebase Cloud Messaging

### Maps & Development Tools

- OpenStreetMap
- Leaflet.js
- Git & GitHub
- Postman
- Visual Studio Code
- Android Studio

## 📂 Planned Project Structure

```text
CareVanta-AI/
│
├── mobile-app/
│   └── React Native + Expo
│
├── monitor-app/
│   ├── React Native + Expo
│   └── Android Kotlin Integration
│
├── admin-dashboard/
│   └── React + Vite + Tailwind CSS
│
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── caretakers/
│   │   │   ├── doctors/
│   │   │   ├── bookings/
│   │   │   ├── appointments/
│   │   │   ├── medical-records/
│   │   │   ├── prescriptions/
│   │   │   ├── medications/
│   │   │   ├── emergencies/
│   │   │   ├── devices/
│   │   │   └── notifications/
│   │   ├── middleware/
│   │   ├── config/
│   │   └── server.js
│   └── package.json
│
├── ai-service/
│   ├── app/
│   └── main.py
│
├── docs/
│   ├── SRS.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API_DOCUMENTATION.md
│   └── WORKFLOWS.md
│
└── README.md
```

## 🔐 Security & Privacy

CareVanta AI is planned with security and privacy as important design considerations.

- JWT-based authentication.
- Role-based access control.
- Consent-based guardian and elderly profile linking.
- Authorized medical record access.
- Verification of doctors and caretakers.
- Secure handling of medical documents.
- Protected API endpoints.
- Privacy-conscious camera monitoring.
- Audit logs for important access and administrative activities.

## 🚀 Development Roadmap

- [ ] Requirement analysis and project documentation.
- [ ] UI/UX design and system architecture.
- [ ] Authentication and role management.
- [ ] User Module development.
- [ ] Caretaker Module development.
- [ ] Caretaker package and booking system.
- [ ] Doctor Module development.
- [ ] Medical records and medication management.
- [ ] Admin Dashboard development.
- [ ] AI-assisted healthcare integration.
- [ ] Smartphone camera-based fall detection prototype.
- [ ] Emergency notification integration.
- [ ] System integration and testing.

## 🎓 Project Information

| Field              | Details                               |
| ------------------ | ------------------------------------- |
| Project Name       | CareVanta AI                          |
| Project Type       | MCA Main Project                      |
| Domain             | AI, Healthcare & Elderly Care         |
| Architecture       | Full Stack Multi-Application Platform |
| Development Status | Planning and Requirement Analysis     |
| Institution        | MEA Engineering College               |
| Academic Program   | Master of Computer Applications (MCA) |

## 🔮 Future Enhancements

- Integration with compatible smart home cameras.
- Wearable device-based monitoring.
- Advanced fall detection algorithms.
- Expanded multilingual healthcare assistance.
- Advanced healthcare analytics.
- Integration with additional healthcare service providers.

## ⚠️ Disclaimer

CareVanta AI is an academic software development project. Its AI-assisted healthcare and fall detection features are intended for informational and prototype demonstration purposes. They are not certified medical or emergency response systems and should not replace professional healthcare services or dedicated safety devices.

## 👨‍💻 Development

CareVanta AI is being planned and developed as an MCA Main Project using modern full-stack development technologies.

**Repository Status:** Under Planning & Development.

---

\<p align="center">   \<b>CareVanta AI\</b>\<br/>   Intelligent Care. Safer Living. Better Coordination. \</p>
