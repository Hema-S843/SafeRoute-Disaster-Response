# 🌊 SafeRoute

## Disaster Response Decision-Support Platform

SafeRoute is a web-based disaster-response decision-support prototype designed for urban flood scenarios.

The system provides two major functions:

1. Safer evacuation route recommendation
2. Emergency-resource prioritization

---

## 🚨 Problem

During disasters, people may receive warnings but still not know:

- Which route is safer?
- Which shelter should they choose?
- Which areas need emergency resources first?
- Where should rescue teams be deployed?

SafeRoute attempts to convert disaster information into actionable decisions.

---

## 🎯 Objectives

- Visualize flood-affected areas
- Display shelters and emergency resources
- Recommend safer evacuation routes
- Select suitable shelters
- Rank affected zones
- Calculate emergency priority scores
- Support scenario simulation
- Provide an easy-to-use disaster dashboard

---

## 🧠 Priority Score

The prototype uses the following transparent weighted formula:

Priority Score =

0.35 × Severity

+ 0.25 × Population Impact

+ 0.20 × Accessibility Risk

+ 0.20 × Critical Need

The score is intended only as a prototype decision aid.

---

## 🗺️ Features

### Flood Risk Map

Displays:

- High-risk areas
- Caution areas
- Shelters
- Emergency resources

### Evacuation Module

Users can select:

- Origin
- Shelter

The system calculates:

- Approximate distance
- Route risk
- Route recommendation

### Resource Prioritization

Affected zones are ranked based on:

- Severity
- Population impact
- Accessibility risk
- Critical need

### Scenario Simulation

The flood severity can be adjusted and priority scores are recalculated.

---

## 🛠️ Technology Stack

- HTML5
- CSS3
- JavaScript
- Leaflet.js
- OpenStreetMap

---

## 📁 Project Structure

SafeRoute/

├── index.html

├── style.css

├── script.js

├── data.js

└── README.md

---

## ▶️ How to Run

No backend is required for the basic prototype.

### Method 1

Open:

index.html

directly in a browser.

### Method 2

Use VS Code Live Server.

1. Open the SafeRoute folder in VS Code.
2. Install Live Server extension.
3. Right-click `index.html`.
4. Select `Open with Live Server`.

---

## 📊 Data

The MVP uses simulated disaster data.

The simulated data includes:

- Flood severity
- Affected population
- Accessibility risk
- Critical need
- Shelter capacity
- Emergency resources

The system does not represent simulated data as live official disaster information.

---

## ⚠️ Disclaimer

SafeRoute is an academic prototype.

It is designed for demonstration and decision-support purposes only.

It is not a replacement for official emergency warnings, disaster-management authorities, or emergency services.

---

## 🔮 Future Enhancements

- Real-time IMD weather data
- Official disaster alerts
- Real-time flood data
- GPS-based user location
- Real road-network routing using OSRM
- Live shelter capacity
- Real emergency-resource tracking
- Mobile application
- AI-based flood prediction
- Multi-hazard support
- Offline emergency alerts

---

## 👥 Team

- Indirabanu S
- Hemapriya S
- Jaishree V
- Lavanya K
- Bernice Rosita G J
- Susitha B

---

## 📌 Project Type

Academic Hackathon Prototype

### Core Subjects

- Data Structures and Algorithms
- Database Management Systems
- Web Technology
- Artificial Intelligence / Data Analytics
- Computer Networks
- Software Engineering
- GIS Concepts