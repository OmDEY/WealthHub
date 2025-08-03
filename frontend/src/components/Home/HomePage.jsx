// src/components/Home/HomePage.jsx
import { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Financial visualization assets
import RotatingVault from "../RotatingVault";

const HomePage = () => {
  const canvasRef = useRef(null);
  const rotatingSectionRef = useRef(null);
  const [rotation, setRotation] = useState(0);
  const [activeImage, setActiveImage] = useState(0);
  const [faqs, setFaqs] = useState([]);

  // Setup Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  // Background animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const particles = [];
    const particleCount = Math.floor(window.innerWidth / 10);

    class Particle {
      constructor() {
        this.reset();
        this.size = Math.random() * 2 + 0.5;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.speed = Math.random() * 0.5 + 0.1;
        this.alpha = Math.random() * 0.5 + 0.05;
        this.color = `hsla(${Math.random() * 60 + 200}, 70%, 60%, ${
          this.alpha
        })`;
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }

      update() {
        this.y += this.speed;
        if (this.y > canvas.height) this.reset();
      }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw gradient overlay
      const gradient = ctx.createLinearGradient(
        0,
        0,
        canvas.width,
        canvas.height
      );
      gradient.addColorStop(0, "rgba(15, 23, 42, 0.8)");
      gradient.addColorStop(1, "rgba(15, 23, 42, 0.4)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <div className="relative bg-gray-900 text-gray-100 min-h-screen overflow-hidden">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link
                to="/"
                className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500"
              >
                WealthHub
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-gray-300 hover:text-white px-4 py-2 rounded-lg transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl font-bold hover:from-cyan-500 hover:to-blue-600 transition-all duration-300"
              >
                Sign up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Animated background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-12 pt-24 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <motion.h1
                className="text-5xl md:text-7xl font-extrabold tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Your Money. Managed Smartly.
                </span>
                <span className="block mt-3 text-gray-300 text-2xl md:text-3xl">
                  Automate expense tracking, budgeting, and financial insights
                </span>
              </motion.h1>

              <p className="text-xl text-gray-400 max-w-2xl">
                WealthHub connects to your financial emails to automatically
                track expenses, categorize spending, and provide actionable
                insights - all in one secure dashboard.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/signup"
                  className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl font-bold text-lg hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 shadow-lg shadow-cyan-900/30 transform hover:-translate-y-1"
                >
                  Get Started Free
                </Link>
                <button className="px-8 py-4 bg-gray-800 rounded-xl font-bold text-lg border border-gray-700 hover:bg-gray-700/50 transition-colors flex items-center">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Watch Demo
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-3xl p-6 shadow-2xl transform rotate-3">
                <div className="bg-gray-900 rounded-2xl overflow-hidden">
                  <div className="p-4 border-b border-gray-800">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700">
                        <div>
                          <div className="font-bold">Amazon Purchase</div>
                          <div className="text-sm text-gray-500">
                            Today, 10:45 AM
                          </div>
                        </div>
                        <div className="text-red-400 font-bold">-$89.99</div>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700">
                        <div>
                          <div className="font-bold">Salary Deposit</div>
                          <div className="text-sm text-gray-500">
                            May 1, 9:00 AM
                          </div>
                        </div>
                        <div className="text-green-400 font-bold">
                          +$4,200.00
                        </div>
                      </div>
                      <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl border border-gray-700">
                        <div>
                          <div className="font-bold">Netflix Subscription</div>
                          <div className="text-sm text-gray-500">
                            Apr 28, 2:30 PM
                          </div>
                        </div>
                        <div className="text-red-400 font-bold">-$15.99</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-12 -left-8 w-48 h-48 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full filter blur-3xl opacity-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="relative z-10 py-24 px-6 bg-gradient-to-br from-gray-900 to-gray-950">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-gray-800/30 backdrop-blur-lg border border-gray-700 rounded-3xl p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Tired of forgetting where your money goes?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              WealthHub reads your expense emails and shows exactly where your
              money flows. Get instant clarity on your finances without manual
              entry.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-16">
              <div className="bg-gray-800/50 p-8 rounded-3xl border border-gray-700">
                <div className="text-red-400 mb-4">
                  <svg
                    className="w-12 h-12 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">The Problem</h3>
                <ul className="text-gray-400 text-left space-y-2">
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    <span>Financial emails get lost in your inbox</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    <span>Manual expense tracking is time-consuming</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    <span>No clear picture of spending patterns</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-400 mr-2">•</span>
                    <span>Budgeting feels like guesswork</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800/50 p-8 rounded-3xl border border-cyan-700/30">
                <div className="text-green-400 mb-4">
                  <svg
                    className="w-12 h-12 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-3">WealthHub Solution</h3>
                <ul className="text-gray-400 text-left space-y-2">
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    <span>Automatic email scanning for transactions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    <span>Smart categorization of expenses</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    <span>Visual spending insights & trends</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">•</span>
                    <span>Proactive budget monitoring</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why WealthHub? Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                WealthHub?
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              The smarter way to manage your finances
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-3xl p-8 hover:border-cyan-500/30 transition-all duration-500 hover:-translate-y-2"
              >
                <div className="text-cyan-400 mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table Section */}
      <section className="relative z-10 py-24 px-6 bg-gradient-to-br from-gray-900 to-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              WealthHub vs.{" "}
              <span className="text-gray-400">Other Solutions</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              See how WealthHub outperforms traditional methods
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-3xl overflow-hidden">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="p-6 text-left text-xl font-bold">Feature</th>
                  <th className="p-6 text-xl font-bold text-green-400">
                    WealthHub
                  </th>
                  <th className="p-6 text-xl font-bold text-gray-400">
                    Manual Tracking
                  </th>
                  <th className="p-6 text-xl font-bold text-gray-400">
                    Other Apps
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => (
                  <tr
                    key={index}
                    className={index % 2 === 0 ? "bg-gray-800/30" : ""}
                  >
                    <td className="p-6 font-medium">{row.feature}</td>
                    <td className="p-6 text-center">
                      {row.wealthhub === true ? (
                        <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                          <svg
                            className="w-5 h-5 text-green-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      ) : (
                        <span className="text-green-400 font-bold">
                          {row.wealthhub}
                        </span>
                      )}
                    </td>
                    <td className="p-6 text-center">
                      {row.manual === true ? (
                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center mx-auto">
                          <svg
                            className="w-5 h-5 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      ) : row.manual === false ? (
                        <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
                          <svg
                            className="w-5 h-5 text-red-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </div>
                      ) : (
                        <span className="text-gray-400">{row.manual}</span>
                      )}
                    </td>
                    <td className="p-6 text-center">
                      {row.other === true ? (
                        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center mx-auto">
                          <svg
                            className="w-5 h-5 text-gray-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                      ) : row.other === false ? (
                        <div className="w-8 h-8 bg-red-500/20 rounded-full flex items-center justify-center mx-auto">
                          <svg
                            className="w-5 h-5 text-red-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </div>
                      ) : (
                        <span className="text-gray-400">{row.other}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Rotating Visualization Section */}
      <section
        ref={rotatingSectionRef}
        className="relative z-10 py-32 px-6 bg-gradient-to-br from-gray-900 to-gray-950"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Interactive Financial Visualization
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Experience your financial data in a whole new dimension
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
            <div className="relative w-full max-w-lg h-96 md:h-[500px] bg-gray-800/30 backdrop-blur-lg border border-cyan-700/30 rounded-3xl overflow-hidden flex items-center justify-center">
              {/* Rotating Visualization */}
              <div
                id="vault-section"
                className="relative w-full max-w-lg h-[500px] bg-gray-800/30 backdrop-blur-lg border border-cyan-700/30 rounded-3xl overflow-hidden flex items-center justify-center"
              >
                <RotatingVault />
                <div className="absolute top-8 left-8 px-4 py-2 bg-gray-900/50 backdrop-blur-sm rounded-full text-cyan-400 border border-cyan-500/30 text-sm">
                  Scroll to rotate
                </div>
              </div>

              {/* Floating indicator */}
              <div className="absolute top-8 left-8 px-4 py-2 bg-gray-900/50 backdrop-blur-sm rounded-full text-cyan-400 border border-cyan-500/30 text-sm">
                Scroll to rotate
              </div>

              {/* Gradient overlays */}
              <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-full filter blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-full filter blur-3xl"></div>
            </div>

            <div className="max-w-md">
              <h3 className="text-3xl font-bold mb-6">
                Visualize Your Financial{" "}
                <span className="text-cyan-400">Health</span>
              </h3>
              <p className="text-gray-400 mb-6">
                WealthHub transforms your financial data into interactive 3D
                visualizations. See your spending habits, savings progress, and
                investment growth in an intuitive, engaging format.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <div className="bg-cyan-500/10 p-2 rounded-lg mr-4">
                    <svg
                      className="w-5 h-5 text-cyan-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <span>
                    Rotate financial models to explore different perspectives
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="bg-cyan-500/10 p-2 rounded-lg mr-4">
                    <svg
                      className="w-5 h-5 text-cyan-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <span>
                    Understand complex financial data through intuitive visuals
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="bg-cyan-500/10 p-2 rounded-lg mr-4">
                    <svg
                      className="w-5 h-5 text-cyan-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                      />
                    </svg>
                  </div>
                  <span>Spot trends and opportunities at a glance</span>
                </li>
              </ul>
              <Link
                to="/signup"
                className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl font-bold hover:from-cyan-500 hover:to-blue-600 transition-all duration-300"
              >
                Try Visualization Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Trusted by{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Thousands
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Hear from our satisfied users
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-3xl p-8 hover:border-cyan-500/30 transition-all duration-300"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.initials}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold">{testimonial.name}</h3>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 py-24 px-6 bg-gradient-to-br from-gray-900 to-gray-950">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Frequently Asked{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Questions
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Everything you need to know about WealthHub
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-lg border border-gray-700 rounded-3xl overflow-hidden transition-all duration-300"
              >
                <button
                  className="flex items-center justify-between w-full p-6 text-left"
                  onClick={() => {
                    const updatedFaqs = [...faqs];
                    updatedFaqs[index].open = !updatedFaqs[index].open;
                    setFaqs(updatedFaqs);
                  }}
                >
                  <h3 className="text-xl font-bold">{faq.question}</h3>
                  <svg
                    className={`w-6 h-6 text-cyan-400 transition-transform duration-300 ${
                      faq.open ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {faq.open && (
                  <div className="p-6 pt-0 border-t border-gray-700">
                    <p className="text-gray-400">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-700/30 rounded-3xl p-12 backdrop-blur-lg">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Financial Life?
            </h2>
            <p className="text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
              Join thousands of users who have gained control over their
              finances with WealthHub
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/signup"
                className="px-10 py-5 bg-gradient-to-r from-cyan-600 to-blue-700 rounded-xl font-bold text-xl hover:from-cyan-500 hover:to-blue-600 transition-all duration-300 shadow-lg shadow-cyan-900/30 transform hover:scale-105"
              >
                Start Free Trial
              </Link>
              <Link
                to="/login"
                className="px-10 py-5 bg-gray-800 rounded-xl font-bold text-xl border border-gray-700 hover:bg-gray-700/50 transition-colors"
              >
                Login to Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-16 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4">
                WealthHub
              </h3>
              <p className="text-gray-400 mb-6">
                Automate your financial tracking and gain powerful insights into
                your spending habits.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Roadmap
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Guides
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    API Status
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Partners
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-cyan-400 transition-colors">
                    Press Kit
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-500">
            <p>© {new Date().getFullYear()} WealthHub. All rights reserved.</p>
            <div className="mt-4 flex justify-center space-x-6">
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-cyan-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Feature data
const features = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "1-click Gmail Sync",
    description:
      "Securely connect your Gmail account to automatically import financial emails",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>
    ),
    title: "Auto Categorization",
    description:
      "Smart algorithms categorize expenses automatically into 20+ categories",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
    title: "Visual Charts",
    description:
      "Interactive charts and graphs to visualize your financial health",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
          d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
        />
      </svg>
    ),
    title: "Privacy Focused",
    description:
      "End-to-end encryption. We never sell your data. Bank-level security",
  },
];

// Comparison table data
const comparisonData = [
  {
    feature: "Automatic email scanning",
    wealthhub: true,
    manual: false,
    other: "Limited",
  },
  {
    feature: "Real-time expense tracking",
    wealthhub: true,
    manual: false,
    other: true,
  },
  {
    feature: "Smart categorization",
    wealthhub: true,
    manual: false,
    other: true,
  },
  {
    feature: "Custom budget alerts",
    wealthhub: true,
    manual: false,
    other: true,
  },
  {
    feature: "3D financial visualization",
    wealthhub: true,
    manual: false,
    other: false,
  },
  {
    feature: "End-to-end encryption",
    wealthhub: true,
    manual: true,
    other: "Limited",
  },
  {
    feature: "Free plan available",
    wealthhub: true,
    manual: true,
    other: false,
  },
];

// Testimonials data
const testimonials = [
  {
    initials: "SR",
    name: "Sarah Johnson",
    role: "Freelance Designer",
    quote:
      "WealthHub saved me 5 hours per week on expense tracking. The email integration is magical!",
  },
  {
    initials: "MK",
    name: "Michael Kim",
    role: "Software Engineer",
    quote:
      "Finally, a finance app that doesn't require manual entry. The automatic categorization is spot on.",
  },
  {
    initials: "EP",
    name: "Emily Peterson",
    role: "Small Business Owner",
    quote:
      "The visualization features helped me identify wasteful spending patterns I never noticed before.",
  },
];

// FAQ data
const faqs = [
  {
    question: "Is my financial data safe with WealthHub?",
    answer:
      "Absolutely. We use bank-level 256-bit encryption and never store your banking credentials. All data is encrypted end-to-end, and we comply with GDPR and CCPA regulations.",
    open: false,
  },
  {
    question: "How does the email scanning work?",
    answer:
      "WealthHub uses secure OAuth to access only financial emails from your inbox. Our AI scans for transaction details, amounts, and merchants, then automatically categorizes them in your dashboard.",
    open: false,
  },
  {
    question: "Can I manually add transactions?",
    answer:
      "Yes, you can easily add manual transactions through our web interface or mobile app. All manually added transactions sync across your devices instantly.",
    open: false,
  },
  {
    question: "What email providers do you support?",
    answer:
      "We currently support Gmail and Outlook. Support for Yahoo, iCloud, and other providers is coming in Q3 2025.",
    open: false,
  },
  {
    question: "How much does WealthHub cost?",
    answer:
      "We offer a free plan with basic features. Our premium plan starts at $9.99/month and includes advanced features like custom categories, budgeting tools, and priority support.",
    open: false,
  },
];

export default HomePage;
