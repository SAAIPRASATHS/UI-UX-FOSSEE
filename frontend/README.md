# FOSSEE Workshop Booking Portal - Modern React UI

A premium, responsive, and feature-rich redesign of the FOSSEE Workshop Booking system. This project replaces the legacy Bootstrap templates with a modern React frontend, providing a superior UX for coordinators and instructors.

## ✨ Features

- **Modern Design**: Glassmorphism aesthetic with floating navigation and vibrant accents.
- **Dark Mode**: Fully supported with local storage persistence and smooth transitions.
- **Role-Based Experience**: Tailored views for Instructors and Coordinators.
- **Smart Filters**: Real-time searching and filtering by status, date, and workshop type.
- **Timeline View**: Visualize upcoming workshops in a clean vertical timeline.
- **Micro-Animations**: Powered by Framer Motion for a premium, responsive feel.
- **Mobile First**: Fully responsive layout optimized for all device sizes.
- **Skeleton Loaders**: Smooth perceived performance during data fetching.

## 🛠️ Technology Stack

- **Frontend**: React 18, Vite
- **Styling**: Vanilla CSS (CSS Variables for Theming)
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Routing**: React Router DOM

## 📐 Design Principles

### 1. Visual Hierarchy
We use bold typography and varying color weights to guide the user's eye to the most important actions (e.g., "Propose Workshop", "Accept").

### 2. Consistency
Global CSS variables ensure that colors, spacing, and shadows remain consistent across all components and pages.

### 3. Accessibility
- Semantic HTML elements (`nav`, `main`, `section`, `button`).
- Keyboard-friendly navigation.
- High-contrast color palettes (WCAG compliant).
- Descriptive aria-labels for interactive elements.

### 4. Responsiveness
The UI uses Flexbox and Grid layouts with mobile-first breakpoints, ensuring a seamless experience from mobile phones to wide-screen monitors.

## 🚀 Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/FOSSEE/workshop_booking
   cd workshop_booking
   ```

2. **Navigate to frontend**:
   ```bash
   cd frontend
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Run development server**:
   ```bash
   npm run dev
   ```

## 📈 Performance & Optimization

- **React.lazy()**: Implemented for code splitting.
- **CSS Pre-rendering**: Minimal external libraries to keep bundle size small.
- **Optimized Re-renders**: Strategic use of React hooks and local state.

---


