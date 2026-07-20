# Saksham: AI-Assisted Government Form Filing Platform 🚀

![Saksham Banner](https://via.placeholder.com/1200x400/1E3A8A/FFFFFF?text=Saksham+-+Empowering+Citizens+Through+AI)

## 🌟 The Vision

**Saksham** is a platform built to eliminate the friction citizens face when interacting with government and semi-government services. From scholarship applications to essential certificates (Domicile, Income, Caste), Saksham aims to replace the exploitative "cyber cafe" monopoly with a simple, trustworthy, conversational interface.

By blending the natural language capabilities of AI with human-verified automation flows, Saksham ensures that you only need to tell us what you need — and we'll guide you through the rest.

---

## 🎯 The Problem

1. **Awareness Gap**: Many services are self-serviceable (e.g., Aaple Sarkar), but citizens simply don't know it.
2. **Access Barriers**: Some services require special intermediary accounts, locking citizens out.
3. **The Intermediary Monopoly**: The reliance on cyber cafes leads to:
   - Excessive and unjustified fees.
   - Low accountability and careless errors (e.g., wrong exam dates).
   - Poor document handling (photos instead of proper OCR scans).
   - Loss of privacy and control over personal data.

---

## 💡 The Solution

Saksham provides a platform that removes the need for intermediaries entirely:
- **Conversational Interface**: A chat-first experience (text and voice) that understands your needs.
- **Guided Navigation**: You describe your situation, and Saksham identifies and guides you through the relevant process.
- **Privacy First**: All personal data is stored **locally on your device**. No third-party sharing.
- **Reliable Automation**: The AI handles the conversation, but the actual navigation of government portals is powered by **human-verified, static flows** (using tools like Playwright). We don't trust the LLM to guess government website structures; we trust it to talk to you.

---

## 🛠️ Technical Architecture

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4, Framer Motion for a polished, responsive UI.
- **Automation Layer (Planned)**: Playwright-based execution of human-verified navigation trees.
- **Knowledge Base (Planned)**: A visual, drag-and-drop pipeline builder for community contributors to define flows.
- **Security**: Local-only data storage.

---

## 🚀 Getting Started

This repository contains the frontend implementation of the Saksham platform.

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/adityapathade1201-bit/Saksham.git
   cd Saksham
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗺️ Project Structure

- **`/` (Dashboard)**: A summary of your services, ongoing applications, and trending forms.
- **`/assistant`**: The conversational AI interface to guide you through processes.
- **`/flow`**: The guided step-by-step application flow (e.g., Income Certificate).
- **`/vault`**: A secure, local-storage document vault for your identity and education proofs.

---

## 🤝 Contributing

Saksham is designed to be community-driven. In the future, we plan to release a visual pipeline builder so anyone — students, enthusiasts, and good-faith operators — can contribute verified flows for new government services.

Stay tuned for contribution guidelines!

---

*Built with ❤️ for a frictionless future.*
