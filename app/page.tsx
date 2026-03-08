import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Zap, Battery, Flame, ArrowRight, Check, Sparkles } from "lucide-react";

export default function Home() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -100]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);
  const canRotate = useTransform(scrollYProgress, [0, 0.3], [0, 15]);
  const canY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Električna Energija",
      desc: "200mg kofeina po limenci za trenutni boost fokusa i izdržljivosti.",
    },
    {
      icon: <Battery className="w-8 h-8" />,
      title: "Dugotrajan Efekt",
      desc: "8+ sati energije bez crash-a i nervoze. Stabilan tok snage.",
    },
    {
      icon: <Flame className="w-8 h-8" />,
      title: "Prirodni Sastojci",
      desc: "Bez umjetnih boja i konzervansa. Samo čista, prirodna energija.",
    },
  ];

  const pricing = [
    {
      name: "Starter",
      price: "2.99",
      desc: "Pojedinačna limenka",
      features: ["1x Mokra Koza Energy", "Dostava 24-48h", "Besplatna dostava iznad 30€"],
      popular: false,
    },
    {
      name: "Power Pack",
      price: "24.99",
      desc: "12 limenki",
      features: ["12x Mokra Koza Energy", "Dostava 24h", "Besplatna dostava", "-15% popusta"],
      popular: true,
    },
    {
      name: "Team Box",
      price: "89.99",
      desc: "48 limenki",
      features: ["48x Mokra Koza Energy", "Dostava isti dan", "Besplatna dostava", "-25% popusta", "Custom branding"],
      popular: false,
    },
  ];

  return (
    <main ref={containerRef} className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-black/50 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-lime-400 to-green-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-lime-400 to-green-400 bg-clip-text text-transparent">
              Mokra Koza
            </span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden md:flex items-center gap-8"
          >
            <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Značajke</a>
            <a href="#pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Cijene</a>
            <button className="px-5 py-2 bg-lime-400 text-black font-semibold rounded-full hover:bg-lime-300 transition-colors">
              Naruči Sada
            </button>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lime-500/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-lime-500/10 to-transparent rounded-full" />
        </div>

        <motion.div 
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full mb-6"
            >
              <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">Novo - Limited Edition</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="text-white">Probudi</span>
              <br />
              <span className="bg-gradient-to-r from-lime-400 via-green-400 to-lime-400 bg-clip-text text-transparent">
                Zvijer u Sebi
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-8 max-w-lg">
              Premium energy drink s električnim ukusom koji te gura iznad limita. 
              Bez šećera. Bez kompromisa. Samo čista energija.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-lime-400 to-green-500 text-black font-bold rounded-full flex items-center gap-2 hover:shadow-[0_0_40px_rgba(132,204,22,0.4)] transition-shadow"
              >
                Naruči Sada
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/5 border border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
              >
                Saznaj Više
              </motion.button>
            </div>

            <div className="flex items-center gap-8 mt-12">
              <div>
                <p className="text-3xl font-bold text-lime-400">50K+</p>
                <p className="text-sm text-gray-500">Zadovoljnih kupaca</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div>
                <p className="text-3xl font-bold text-lime-400">4.9</p>
                <p className="text-sm text-gray-500">Prosječna ocjena</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div>
                <p className="text-3xl font-bold text-lime-400">200mg</p>
                <p className="text-sm text-gray-500">Kofeina</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            style={{ rotateY: canRotate, y: canY }}
            initial={{ opacity: 0, rotateY: -30 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-lime-500/30 to-transparent blur-3xl scale-110" />
              
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotateZ: [0, 2, 0, -2, 0]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="relative z-10"
              >
                <Image
                  src="/hero-can.png"
                  alt="Mokra Koza Energy Drink"
                  width={500}
                  height={700}
                  className="drop-shadow-[0_0_60px_rgba(132,204,22,0.3)]"
                  priority
                />
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -top-10 -right-10 w-20 h-20 bg-lime-400/20 backdrop-blur-sm rounded-2xl border border-lime-400/30 flex items-center justify-center"
              >
                <Zap className="w-10 h-10 text-lime-400" />
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-5 -left-10 w-16 h-16 bg-green-400/20 backdrop-blur-sm rounded-full border border-green-400/30 flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-green-400" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-lime-400 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-lime-400 font-semibold tracking-wider uppercase text-sm">Zašto Mi?</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
              Energija <span className="text-gray-500">Nova Generacija</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Razvijeno za one koji žele više. Bez šećera, bez umjetnih dodataka - samo čista, 
              održiva energija koja te prati cijeli dan.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group relative p-8 rounded-3xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-lime-400/50 transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-lime-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl" />
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-lime-400/20 to-green-400/20 rounded-2xl flex items-center justify-center text-lime-400 mb-6 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Break */}
      <section className="py-20 relative overflow-hidden">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto px-6"
        >
          <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-br from-zinc-900 to-black border border-white/10 p-12 md:p-20">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzMzMiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIyIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
            <div className="relative z-10 text-center">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-6"
              >
                Spreman za <span className="text-lime-400">Transformaciju?</span>
              </motion.h2>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Pridruži se tisućama zadovoljnih kupaca koji su već otkrili moć prave energije.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-lime-400 text-black font-bold rounded-full text-lg hover:shadow-[0_0_60px_rgba(132,204,22,0.5)] transition-shadow"
              >
                Započni Svoju Putovanje →
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-lime-400 font-semibold tracking-wider uppercase text-sm">Cijene</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
              Odaberi <span className="text-gray-500">Svoj Paket</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Fleksibilne opcije za svaku potrebu - od povremenog uživanja do redovitog opskrbljivanja.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricing.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className={`relative rounded-3xl p-8 ${
                  plan.popular 
                    ? 'bg-gradient-to-b from-lime-400/20 to-green-400/10 border-2 border-lime-400' 
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-lime-400 text-black text-sm font-bold rounded-full">
                    Najpopularnije
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.desc}</p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-400">€</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.popular ? 'bg-lime-400' : 'bg-white/10'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-black' : 'text-white'}`} />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-full font-bold transition-colors ${
                    plan.popular 
                      ? 'bg-lime-400 text-black hover:bg-lime-300' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Odaberi Paket
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[3rem] overflow-hidden"
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-lime-500 via-green-500 to-emerald-600" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.2),transparent)]" />
            
            {/* Floating Shapes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-10 right-10 w-32 h-32 border-4 border-white/20 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute bottom-10 left-10 w-24 h-24 border-4 border-white/20 rounded-full"
            />

            <div className="relative z-10 px-8 py-20 md:px-20 md:py-32 text-center">
              <h2 className="text-4xl md:text-7xl font-bold text-black mb-6">
                Spreman za Boost?
              </h2>
              <p className="text-xl text-black/70 mb-10 max-w-2xl mx-auto">
                Ne čekaj. Tvoja transformacija počinje jednim klikom. 
                Prva narudžba s 20% popusta uz kod ZVijer20
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-black text-white font-bold rounded-full text-lg hover:shadow-2xl transition-shadow"
                >
                  Naruči Odmah
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-5 bg-white/30 text-black font-bold rounded-full text-lg backdrop-blur-sm hover:bg-white/40 transition-colors"
                >
                  Postani Distributer
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-lime-400 to-green-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-black" />
              </div>
              <span className="text-lg font-bold">Mokra Koza</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 Mokra Koza Energy. Sva prava pridržana.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">TikTok</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Kontakt</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
