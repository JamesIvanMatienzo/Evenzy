# Evenzy

An event management and discovery platform that allows users to discover events, buy tickets, and manage their own events. The platform consists of a web frontend for users and organizers, a backend API, and a mobile application for QR code scanning and check-ins.

## Features
- **Event Discovery:** Browse and discover upcoming events.
- **Event Details & Ticketing:** View event information and manage tickets.
- **Event Creation:** Organizers can easily create and publish new events.
- **Host Dashboard:** A dedicated dashboard for organizers to manage their events and attendees.
- **User Profiles:** Manage personal information and view purchased tickets.
- **Mobile QR Scanner (WIP):** A dedicated mobile app for event check-in via QR codes.

## Technologies Used
- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Python, Flask (Stub)
- **Mobile:** React Native (Stub)

## Requirements
- **Node.js** (v18 or higher recommended)
- **npm** (Node Package Manager)
- **Python** (for backend development)

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   ```

2. **Navigate to the project folder:**
   ```bash
   cd Evenzy
   ```

3. **Install dependencies:**
   You can install the frontend dependencies from the root directory using the provided npm script:
   ```bash
   npm run install:frontend
   ```
   *Alternatively, navigate to `frontend-web/` and run `npm install` directly.*

## Environment Variables
Currently, there are no required environment variables explicitly used in the project source code. However, as the backend API is integrated, you will need to create a `.env` file in the `frontend-web` directory. 

Do not include real API keys or secrets in your source code. Create your own `.env` file.

**Example `.env` format (`frontend-web/.env`):**
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Running the Project

To start the development server for the frontend web application, run the following command from the root directory:

```bash
npm run dev
```
This script will automatically start the Vite development server located in the `frontend-web` directory.

## Build for Production

To create a production-ready build of the frontend web application, run:

```bash
npm run build
```
The optimized files will be generated in the `frontend-web/dist` folder.

## Project Structure

- `frontend-web/`: Contains the Vite + React frontend web application, including components, context, and pages.
- `backend/`: Contains the Python Flask backend application (currently a stub with `requirements.txt` and `run.py`).
- `mobile-scanner/`: Contains the React Native application for mobile QR scanning and check-in (currently a stub).
- `md/`: Contains design documentation and markdown files (`DESIGN.md`).
- `package.json`: Root package configuration with helper scripts to manage the frontend.
