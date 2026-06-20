# 🪶 NayePankh Foundation

A modern, high-performance, full-stack web application for **NayePankh Foundation**—a student-led NGO dedicated to providing food, education, healthcare, and dignity to underprivileged communities across India.

### 🌐 Live Deployment
The application is deployed on Vercel and can be visited here:
🔗 **[https://naye-pankh.vercel.app](https://naye-pankh.vercel.app)**  
*(If your project is deployed to a custom subdomain on Vercel, it may also be accessible via `https://naye-pankh-six.vercel.app` or similar, depending on your Vercel project name).*

---

## ✨ Features

- **Dynamic Dark/Light Mode**: Full theme customization using Tailwind v4.
- **Premium Micro-Animations**:
  - **Magnetic Buttons**: Interactive, physics-based hover magnet effect.
  - **Text Reveal**: Smooth scroll-triggered text-reveal animations.
  - **Custom Cursor**: A custom liquid-style circular cursor that tracks pointer movement and expands on interactive elements.
  - **Fade In**: Fluid entrance animations for sections as you scroll.
- **Interactive Routes**:
  - **Home**: Rich overview of our vision, impact statistics, and upcoming projects.
  - **About Us**: Introducing the team and the values driving NayePankh.
  - **Initiatives**: Browse projects across Education, Animal Welfare, Food Distribution, and Disaster Relief.
  - **Get Involved**: Join as a volunteer, intern, or corporate partner.
  - **Donate**: Seamless interactive options to contribute.
  - **Contact**: Reach out to the foundation via a responsive contact form.

---

## 🛠️ Technology Stack

- **Core Framework**: [React 19](https://react.dev/) & [TanStack Start](https://tanstack.com/router/v1/docs/start/overview) (Full-stack SSR React Framework)
- **Routing**: [TanStack Router](https://tanstack.com/router/v1) (Type-safe routing)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & [Lightning CSS](https://lightningcss.dev/)
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/) primitives
- **Icons**: [Lucide React](https://lucide.dev/)
- **Server Engine**: [Nitro](https://nitro.unjs.io/) (for building serverless functions for Vercel)
- **Package Manager**: [Bun](https://bun.sh/) (compatible with Node.js/npm)

---

## 🚀 Getting Started

### Prerequisites

You will need either [Node.js](https://nodejs.org/) (npm) or [Bun](https://bun.sh/) installed.

### Local Development

1. **Install dependencies**:
   ```bash
   bun install
   # or
   npm install
   ```

2. **Start the development server**:
   ```bash
   bun run dev
   # or
   npm run dev
   ```
   Open [http://localhost:8080](http://localhost:8080) to view it in your browser.

3. **Build the production bundle**:
   ```bash
   bun run build
   # or
   npm run build
   ```

4. **Preview the production build locally**:
   ```bash
   bun run preview
   # or
   npm run preview
   ```

---

## ☁️ Deployment on Vercel

This application is configured as a full-stack **TanStack Start** SSR app. It utilizes the **Nitro Vercel preset** to generate serverless functions. 

### Customizing the Vercel Build Settings

If you ever need to re-verify Vercel settings:
1. **Framework Preset**: In Vercel Project Settings, make sure **Framework Preset** is set to **TanStack Start** (or Vercel will automatically detect it).
2. **Build and Output Settings**: Leave these as **default/empty**. Nitro handles compiling your code into the `.vercel/output` folder automatically.
3. **Environment Variables**: Add any environment variables required by your backend directly in the Vercel Dashboard under **Settings > Environment Variables**.
