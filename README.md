# Andhra Pradesh Virtual Tourism Portal

Welcome to the **Andhra Pradesh Virtual Tourism Portal**, an immersive web experience designed to showcase the rich heritage and natural beauty of Andhra Pradesh through Virtual Reality (VR) and Augmented Reality (AR) technologies.

![Project Banner](public/images/hero-temple.jpg)

## 🌟 Project Overview

This application serves as a digital gateway for tourists to explore Andhra Pradesh before visiting. It features:
*   **Immersive VR Experiences**: Walk through the sacred Tirumala Tirupati Temple using a high-fidelity Unity WebGL build.
*   **360° Panoramic Views**: Explore other key destinations like Araku Valley and Undavalli Caves using lightweight 360° image viewers.
*   **AR Features**: Interactive augmented reality cards to bring heritage to life (in development).
*   **Modern UI/UX**: A responsive, smooth, and accessible interface built with Next.js and Tailwind CSS.

## 🛠️ Tech Stack

*   **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
*   **UI Library**: [React 19](https://react.dev/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Tailwind Animate](https://github.com/jamiebuilds/tailwindcss-animate)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **3D/VR Engine**: Unity WebGL (Embedded via Iframe)

## 📂 Key Features & Architecture

### 1. Hybrid VR Architecture
The project uses a hybrid approach to balance performance and fidelity:
*   **Complex Scences (Tirumala)**: Rendered using a **Unity WebGL** build embedded in an `<iframe>` for full 3D navigation and interaction.
    *   *Code Location*: `components/vr/vr-scene.tsx` (Logic), `public/unity/WebBuild_Tirupati/` (Build Files).
*   **Simple Scenes (Nature/Monuments)**: Rendered using a lightweight **React 360 viewer** that maps panoramic images to a 3D sphere.
    *   *Code Location*: `components/vr/vr-scene.tsx` (using CSS 3D transforms).

### 2. Augmented Reality (AR)
A dedicated section for AR experiences, allowing users to interact with 3D models of artifacts and monuments via their device camera/webcam.
*   *Route*: `/ar`

### 3. Responsive Navigation
A fully responsive navbar with mobile menu support, glassmorphism effects, and scroll-aware state.
*   *Code Location*: `components/navbar.tsx`

## 🚀 Getting Started

Follow these steps to set up the project locally:

### Prerequisites
*   Node.js (v18 or higher)
*   npm or yarn

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd andhra-pradesh-tourism-portal
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    # or
    yarn dev
    ```

4.  **Open the app**:
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build & Deployment

To create a production build:

```bash
npm run build
npm start
```

**Note on Unity**: The Unity WebGL build takes up significant space. Ensure your hosting provider supports serving large static files and potentially requires configuration for Gzip/Brotli compression for the `.wasm` files.

## 🤝 Contributing

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
