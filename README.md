# 💊 NovaRx - Interactive 3D Pharmacy Homepage

<div align="center">

![NovaRx Banner](https://img.shields.io/badge/NovaRx-Pharmacy-00d4ff?style=for-the-badge&logo=react&logoColor=white)

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.181-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)

**An immersive 3D pharmacy homepage featuring an interactive galaxy space background with hand gesture controls**

[🚀 Live Demo](#) • [📖 Documentation](#features) • [🤝 Contributing](#contributing)

</div>

---

## ✨ Features

- 🌌 **Interactive 3D Galaxy Background** - Stunning particle-based galaxy simulation using Three.js
- 🖐️ **Hand Gesture Controls** - Control the camera with your hand movements using MediaPipe Vision
- ⚡ **Blazing Fast** - Built with Vite for lightning-fast development and optimized production builds
- 🎨 **Smooth Animations** - Powered by Framer Motion for fluid UI transitions
- 📱 **Responsive Design** - Works seamlessly across all device sizes
- 🔧 **TypeScript** - Full type safety for better development experience

---

## 🛠️ Tech Stack

| Category          | Technology                                    |
| ----------------- | --------------------------------------------- |
| **Frontend**      | React 19, TypeScript                          |
| **3D Graphics**   | Three.js, React Three Fiber, React Three Drei |
| **Hand Tracking** | MediaPipe Tasks Vision                        |
| **Animations**    | Framer Motion                                 |
| **Build Tool**    | Vite                                          |
| **Linting**       | ESLint                                        |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/codewithdisloyal/pharmacy-shop.git
   cd pharmacy-shop
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

---

## 📁 Project Structure

```
nova-rx/
├── public/              # Static assets
├── src/
│   ├── assets/          # Images and media
│   ├── components/
│   │   ├── Galaxy.tsx       # 3D Galaxy particle system
│   │   ├── HandController.tsx  # MediaPipe hand tracking
│   │   └── UIOverlay.tsx    # UI controls overlay
│   ├── App.tsx          # Main application component
│   ├── App.css          # App styles
│   ├── index.css        # Global styles
│   └── main.tsx         # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
└── vite.config.ts       # Vite config
```

---

## 🎮 Usage

### Camera Controls

1. Click the **"Enable Camera"** button to activate hand tracking
2. Move your hand in front of the camera:
   - **Move hand left/right** → Rotate galaxy horizontally
   - **Move hand up/down** → Rotate galaxy vertically
   - **Move hand forward/backward** → Zoom in/out

---

## 📜 Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**codewithdisloyal**

- GitHub: [@codewithdisloyal](https://github.com/codewithdisloyal)

---

<div align="center">

Made with ❤️ and ☕

⭐ Star this repository if you found it helpful!

</div>
