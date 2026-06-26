# 🌊 DataPulse.AI

### Predict Supply Chain Disruptions Before They Cost You Crores.

> *"Every delayed shipment has a story. Every factory shutdown has a cause. What if we could see both before they happened?"*

---

## 🚨 The Story

In June 2023, Cyclone Biparjoy struck India's western coast.

Ports slowed down.

Containers piled up.

Factories waited.

Production lines stopped—not because companies lacked demand, but because they lacked visibility.

By the time procurement teams realized what was happening, it was already too late.

Millions had already been lost.

The problem wasn't the cyclone.

The problem was discovering the cyclone **after** it had already disrupted the supply chain.

That question inspired **DataPulse.AI**.

---

# 💡 Our Vision

Imagine if your procurement team knew...

* a cyclone would delay your shipment **48 hours before landfall**
* copper prices would spike **next week**
* your primary supplier had become high-risk
* another port could reduce delays by 40%
* your factory could avoid losing ₹2.8 Crores

Instead of reacting...

you could act.

That's exactly what DataPulse.AI does.

---

# 🚀 What is DataPulse.AI?

DataPulse.AI is an AI-powered predictive procurement intelligence platform that continuously monitors multiple real-world data sources and converts them into actionable supply-chain decisions.

Rather than displaying dashboards full of disconnected numbers, DataPulse answers one simple question:

> **"What should I do next?"**

---

# 🧠 How It Works

Every few minutes, DataPulse ingests signals from multiple independent sources.

🌦 Weather Forecasts

🚢 Port Intelligence

🏭 Supplier Network

📈 Commodity Markets

🛣 Logistics Routes

📚 Historical Disruptions

💱 Currency Markets

These signals are normalized, weighted, and passed through a decision engine that predicts disruption risks up to **72 hours before they occur.**

---

# 📊 Real Data. Not Mock Data.

Unlike many demo projects, DataPulse uses actual datasets and live APIs.

## 🌦 Weather

* Open-Meteo API
* Wind speed
* Rain probability
* Storm forecasts
* Temperature

---

## 💱 Currency

ExchangeRate Host API

Live conversion between

* INR
* USD
* EUR

Used inside our dynamic pricing engine.

---

## 🚢 Ports

Real Indian Seaport Dataset

Includes

* Major ports
* Coordinates
* Port metadata
* Shipping connectivity

---

## 🛣 Logistics

OpenStreetMap Dataset

Used for

* Route visualization
* Alternative road networks
* Supply chain path simulation

---

## 📈 Commodity Markets

Commodity price dataset

Tracks volatility for raw materials used in manufacturing.

---

## 📚 Historical Events

Historical logistics disruption dataset

Examples include

* Cyclones
* Floods
* Port shutdowns
* Transportation disruptions

Used to improve prediction confidence.

---

# 🤖 AI Decision Engine

Instead of treating every signal equally, DataPulse computes a weighted disruption score.

```
Weather Risk             → 30%
Port Congestion          → 25%
Supplier Dependency      → 20%
Commodity Volatility     → 15%
Historical Similarity    → 10%
```

Example

```
Weather                92

Port Congestion        84

Supplier Risk          65

Commodity              70

Historical Match       95

↓

Final Risk Score = 82
```

When the score crosses a predefined threshold, the recommendation engine automatically searches for the safest procurement alternative.

---

# ⚡ Example Scenario

Cyclone approaching Mundra Port.

↓

Weather API detects severe storm.

↓

Historical dataset finds a 94% match with Cyclone Biparjoy.

↓

Port congestion begins increasing.

↓

Supplier dependency analysis shows 18 affected suppliers.

↓

Risk Score = 91

↓

Recommendation:

✅ Reroute via JNPT Mumbai

Estimated Savings:

₹34 Lakhs

---

# ✨ Features

* 🌦 Live Weather Monitoring
* 🚢 Port Intelligence Dashboard
* 📈 Commodity Volatility Tracker
* 🏭 Supplier Health Monitoring
* 🛣 Interactive Supply Chain Network
* 🤖 AI Recommendation Engine
* 📊 Dynamic Risk Scoring
* 💱 Multi-Currency Pricing Engine
* 📱 Fully Responsive UI
* ⚡ Hardware Accelerated Animations

---

# 🏗 Architecture

```
            Open-Meteo
                 │
                 │
Exchange API ────┤
                 │
Seaport Dataset ─┤
                 │
OSM Dataset ─────┤
                 │
Commodity Data ──┤
                 │
Historical Data ─┤
                 ▼

        Data Normalization

                 ▼

        AI Risk Engine

                 ▼

      Recommendation Engine

                 ▼

 Interactive Procurement Dashboard
```

---

# 🛠 Tech Stack

Frontend

* React
* TypeScript
* Tailwind CSS

Visualization

* SVG
* Canvas
* CSS Animations

Data

* Open-Meteo API
* ExchangeRate Host API
* OpenStreetMap
* Indian Seaport Dataset
* Commodity Dataset
* Historical Event Dataset

Deployment

* Vercel

---

# 🎯 Why This Project Matters

Supply chains don't fail overnight.

Warnings appear hours or even days earlier.

Unfortunately, those warnings exist across different systems, dashboards, APIs, spreadsheets, and reports.

DataPulse brings them together.

One platform.

One decision.

Before disruption becomes downtime.

---

# 📈 Future Roadmap

* AIS Ship Tracking
* Live Satellite Weather Layers
* Carbon Footprint Optimization
* ERP Integration (SAP / Oracle)
* ML-based Delay Prediction
* Supplier Credit Risk Analysis
* Global Port Coverage

---

# ❤️ Built For

Manufacturers.

Procurement Teams.

Supply Chain Analysts.

Operations Leaders.

Anyone who believes prevention is cheaper than recovery.

---

# 👨‍💻 Developed By

**Hasish Infant**

*"The best supply chain decision is the one you never have to recover from."*
