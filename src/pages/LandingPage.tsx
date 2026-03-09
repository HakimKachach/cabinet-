import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  Star,
  ShieldCheck,
  Clock,
  MapPin,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Stethoscope,
  Smile,
  Activity,
  Award,
  Calendar,
  Mail,
  User,
  Menu,
  X,
  Instagram,
  Facebook,
  ArrowRight,
} from "lucide-react";

// --- Reusable Components ---

const FadeIn = ({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        ...directions[direction as keyof typeof directions],
      }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const Counter = ({ end, suffix = "", duration = 2 }: any) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min(
          (timestamp - startTimestamp) / (duration * 1000),
          1,
        );
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        setCount(Math.floor(easeProgress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
      setSubmitStatus("error");
      return;
    }

    const newBooking = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      date: new Date().toISOString(),
      status: "pending",
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("dental_bookings") || "[]",
    );
    localStorage.setItem(
      "dental_bookings",
      JSON.stringify([newBooking, ...existingBookings]),
    );

    setSubmitStatus("success");
    setFormData({ name: "", phone: "", service: "", message: "" });

    setTimeout(() => setSubmitStatus("idle"), 3000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-brand-200 selection:text-brand-900 overflow-x-hidden">
      {/* --- Navigation --- */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-lg shadow-brand-600/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold leading-none text-slate-900">
                Clinique Dentaire
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-brand-600 font-semibold">
                Béni Mellal
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollTo("about")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              À propos
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollTo("testimonials")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              Avis
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
            >
              Contact
            </button>
            <button
              onClick={() => scrollTo("appointment")}
              className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-slate-900/20 hover:shadow-slate-900/30 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Prendre RDV
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-slate-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-4 flex flex-col gap-4 md:hidden"
          >
            <button
              onClick={() => scrollTo("about")}
              className="text-left px-4 py-2 text-slate-600 font-medium"
            >
              À propos
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="text-left px-4 py-2 text-slate-600 font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollTo("testimonials")}
              className="text-left px-4 py-2 text-slate-600 font-medium"
            >
              Avis
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="text-left px-4 py-2 text-slate-600 font-medium"
            >
              Contact
            </button>
            <button
              onClick={() => scrollTo("appointment")}
              className="bg-brand-600 text-white px-4 py-3 rounded-xl font-medium flex justify-center items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              Prendre Rendez-vous
            </button>
          </motion.div>
        )}
      </nav>

      {/* --- Hero Section --- */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-brand-100/50 blur-3xl" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-blue-50/50 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Hero Content */}
            <div className="max-w-2xl">
              <FadeIn>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-6">
                  <Star className="w-3.5 h-3.5 fill-brand-500 text-brand-500" />
                  Clinique d'Excellence à Béni Mellal
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h1 className="text-5xl lg:text-7xl font-serif font-medium text-slate-900 leading-[1.1] mb-6">
                  Offrez à votre sourire <br />
                  <span className="text-brand-600 italic">
                    l'excellence
                  </span>{" "}
                  des soins.
                </h1>
              </FadeIn>

              <FadeIn delay={0.2}>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                  Une approche moderne, douce et personnalisée pour votre santé
                  dentaire. Profitez d'une technologie de pointe dans un
                  environnement luxueux et rassurant.
                </p>
              </FadeIn>

              <FadeIn delay={0.3} className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollTo("appointment")}
                  className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full text-base font-medium transition-all shadow-lg shadow-brand-600/25 hover:shadow-brand-600/40 flex items-center justify-center gap-2 group"
                >
                  Prendre rendez-vous
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-base font-medium transition-all shadow-sm flex items-center justify-center gap-2 group"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  Contacter sur WhatsApp
                </a>
              </FadeIn>

              <FadeIn delay={0.4} className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[
                    "https://images.unsplash.com/photo-1548142813-c348350df52b?q=80&w=100&h=100&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&h=100&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=100&h=100&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt="Patient"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-gold-500 mb-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 font-medium">
                    +500 patients satisfaits
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Hero Image */}
            <FadeIn
              delay={0.2}
              direction="left"
              className="relative lg:ml-auto"
            >
              <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-slate-900/10">
                <img
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&h=1000&auto=format&fit=crop"
                  alt="Cabinet dentaire moderne"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </div>

              {/* Floating Card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-6 -left-6 sm:bottom-10 sm:-left-12 bg-white p-4 rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 flex items-center gap-4 backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Hygiène certifiée
                  </p>
                  <p className="text-xs text-slate-500">
                    Normes internationales
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right" className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&h=800&auto=format&fit=crop"
                  alt="Sourire"
                  className="rounded-3xl w-full h-64 object-cover mt-8"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&h=800&auto=format&fit=crop"
                  alt="Clinique"
                  className="rounded-3xl w-full h-64 object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-brand-600 text-white rounded-full flex flex-col items-center justify-center shadow-xl border-4 border-white">
                <span className="text-3xl font-serif font-bold">15+</span>
                <span className="text-xs uppercase tracking-wider font-medium">
                  Ans d'exp.
                </span>
              </div>
            </FadeIn>

            <div>
              <FadeIn>
                <h2 className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-3">
                  À propos de nous
                </h2>
                <h3 className="text-4xl font-serif font-medium text-slate-900 mb-6">
                  L'art de la dentisterie moderne à Béni Mellal.
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Notre clinique a été pensée pour vous offrir une expérience
                  dentaire différente. Loin de l'ambiance clinique froide, nous
                  avons créé un espace chaleureux, rassurant et luxueux.
                </p>
                <p className="text-slate-600 mb-8 leading-relaxed">
                  Dirigée par des praticiens passionnés et hautement qualifiés,
                  notre équipe utilise les dernières avancées technologiques
                  pour garantir des soins sans douleur, précis et durables.
                </p>
              </FadeIn>

              <div className="space-y-4">
                {[
                  {
                    icon: Stethoscope,
                    title: "Expertise médicale",
                    desc: "Des spécialistes formés aux dernières techniques.",
                  },
                  {
                    icon: Smile,
                    title: "Confort absolu",
                    desc: "Une approche centrée sur votre bien-être et sans douleur.",
                  },
                  {
                    icon: Activity,
                    title: "Technologie 3D",
                    desc: "Équipements de pointe pour des diagnostics précis.",
                  },
                ].map((item, i) => (
                  <FadeIn
                    key={i}
                    delay={0.1 * i}
                    className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100"
                  >
                    <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-semibold mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-3">
                Nos Services
              </h2>
              <h3 className="text-4xl font-serif font-medium text-slate-900 mb-4">
                Une gamme complète de soins d'excellence
              </h3>
              <p className="text-slate-600">
                Des solutions sur-mesure pour retrouver un sourire éclatant et
                une santé bucco-dentaire parfaite.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Blanchiment Dentaire",
                desc: "Retrouvez des dents blanches et lumineuses en une seule séance grâce à notre technologie laser douce.",
                icon: Sparkles,
              },
              {
                title: "Implants Dentaires",
                desc: "Remplacez vos dents manquantes par des implants en titane haut de gamme, durables et naturels.",
                icon: ShieldCheck,
              },
              {
                title: "Orthodontie Invisible",
                desc: "Alignez vos dents discrètement avec des gouttières transparentes sur-mesure de dernière génération.",
                icon: Smile,
              },
              {
                title: "Facettes Esthétiques",
                desc: "Corrigez la forme et la couleur de vos dents pour un sourire hollywoodien parfait et naturel.",
                icon: Star,
              },
              {
                title: "Soins Conservateurs",
                desc: "Traitement des caries et restauration de vos dents avec des matériaux composites esthétiques.",
                icon: Activity,
              },
              {
                title: "Parodontologie",
                desc: "Soins des gencives et détartrage en profondeur pour assurer la longévité de vos dents.",
                icon: Stethoscope,
              },
            ].map((service, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-brand-100 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-md shadow-slate-200/50 flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-serif font-semibold text-slate-900 mb-3">
                    {service.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <button className="text-brand-600 font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                    En savoir plus <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Why Choose Us --- */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <FadeIn>
                <h2 className="text-brand-400 font-semibold tracking-wider uppercase text-sm mb-3">
                  Pourquoi nous choisir
                </h2>
                <h3 className="text-4xl font-serif font-medium mb-6">
                  L'exigence au service de votre sourire.
                </h3>
                <p className="text-slate-300 mb-10 leading-relaxed text-lg">
                  Nous ne faisons aucun compromis sur la qualité de nos soins.
                  Chaque détail de notre clinique est pensé pour votre sécurité
                  et votre confort.
                </p>
              </FadeIn>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  "Hygiène irréprochable",
                  "Technologies 3D & Laser",
                  "Matériaux premium",
                  "Prise en charge rapide",
                  "Suivi personnalisé",
                  "Résultats naturels",
                ].map((item, i) => (
                  <FadeIn
                    key={i}
                    delay={0.1 * i}
                    className="flex items-center gap-3"
                  >
                    <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-4 h-4 text-brand-400" />
                    </div>
                    <span className="text-slate-200 font-medium">{item}</span>
                  </FadeIn>
                ))}
              </div>
            </div>

            <FadeIn direction="left" className="relative">
              <div className="aspect-square rounded-full border border-slate-700 p-4">
                <div className="w-full h-full rounded-full overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&h=800&auto=format&fit=crop"
                    alt="Dentiste au travail"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-900/20 mix-blend-multiply" />
                </div>
              </div>

              {/* Floating Stat */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute top-10 -left-10 bg-white text-slate-900 p-5 rounded-2xl shadow-2xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center text-gold-600">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold font-serif">100%</p>
                    <p className="text-xs text-slate-500 font-medium uppercase">
                      Satisfaction
                    </p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* --- Key Figures --- */}
      <section className="py-16 bg-brand-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=1920&h=1080&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20">
            {[
              { num: 5000, suffix: "+", label: "Patients satisfaits" },
              { num: 15, suffix: "", label: "Années d'expérience" },
              { num: 99, suffix: "%", label: "Taux de réussite" },
              { num: 12000, suffix: "+", label: "Soins réalisés" },
            ].map((stat, i) => (
              <FadeIn key={i} delay={0.1 * i} className="text-center px-4">
                <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">
                  <Counter end={stat.num} suffix={stat.suffix} />
                </div>
                <div className="text-brand-100 text-sm font-medium uppercase tracking-wider">
                  {stat.label}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section id="testimonials" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-3">
                Témoignages
              </h2>
              <h3 className="text-4xl font-serif font-medium text-slate-900 mb-4">
                Ce que disent nos patients
              </h3>
              <p className="text-slate-600">
                Leur sourire retrouvé est notre plus belle réussite.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                text: "Une clinique exceptionnelle. J'avais une peur bleue du dentiste, mais l'équipe a su me rassurer. Le résultat de mes facettes est incroyable, très naturel.",
                role: "Patiente depuis 2 ans",
              },
              {
                name: "Karim B.",
                text: "Hygiène irréprochable et matériel dernier cri. J'ai fait poser deux implants et tout s'est déroulé sans aucune douleur. Je recommande les yeux fermés.",
                role: "Patient",
              },
              {
                name: "Leila T.",
                text: "Le blanchiment dentaire a complètement changé mon sourire. Le cadre est luxueux, on se croirait dans un spa plutôt que chez le dentiste !",
                role: "Patiente",
              },
            ].map((review, i) => (
              <FadeIn key={i} delay={0.1 * i}>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative">
                  <div className="flex gap-1 mb-6">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-5 h-5 fill-gold-400 text-gold-400"
                      />
                    ))}
                  </div>
                  <p className="text-slate-600 italic mb-8 relative z-10">
                    "{review.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-serif text-xl font-bold">
                      {review.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-bold">
                        {review.name}
                      </h4>
                      <p className="text-xs text-slate-500">{review.role}</p>
                    </div>
                  </div>
                  <MessageCircle className="absolute top-8 right-8 w-16 h-16 text-slate-50 opacity-50 -z-0" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Before / After --- */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-3">
                Résultats
              </h2>
              <h3 className="text-4xl font-serif font-medium text-slate-900 mb-4">
                Des sourires transformés
              </h3>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              "https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?q=80&w=400&h=300&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1522844990619-4951c40f7eda?q=80&w=400&h=300&auto=format&fit=crop",
            ].map((src, i) => (
              <FadeIn
                key={i}
                delay={0.1 * i}
                className="group relative rounded-3xl overflow-hidden shadow-lg"
              >
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img
                      src={src}
                      alt="Avant"
                      className="w-full h-64 object-cover grayscale opacity-80 sepia-[.3]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium">
                      Avant
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={src}
                      alt="Après"
                      className="w-full h-64 object-cover contrast-125 brightness-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-brand-600/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium">
                      Après
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-500/50 rounded-3xl transition-colors pointer-events-none" />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* --- Appointment CTA Section --- */}
      <section id="appointment" className="py-24 bg-slate-50 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 overflow-hidden flex flex-col md:flex-row">
            {/* Left Info */}
            <div className="bg-brand-900 text-white p-12 md:w-2/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-800 rounded-full blur-3xl -mr-20 -mt-20 opacity-50" />
              <div className="relative z-10">
                <h3 className="text-3xl font-serif font-medium mb-4">
                  Prenez rendez-vous
                </h3>
                <p className="text-brand-100 mb-10 text-sm leading-relaxed">
                  Remplissez le formulaire, notre équipe vous contactera dans
                  les plus brefs délais pour confirmer votre consultation.
                </p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-brand-200 uppercase tracking-wider">
                        Téléphone
                      </p>
                      <p className="font-medium">+212 5 23 45 67 89</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-brand-200 uppercase tracking-wider">
                        Adresse
                      </p>
                      <p className="font-medium text-sm">
                        Av. Mohammed V, Béni Mellal
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-brand-200 uppercase tracking-wider">
                        Horaires
                      </p>
                      <p className="font-medium text-sm">
                        Lun - Sam : 09h00 - 19h00
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="p-12 md:w-3/5">
              <form className="space-y-6" onSubmit={handleSubmit}>
                {submitStatus === "success" && (
                  <div className="bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-3 border border-green-200">
                    <CheckCircle2 className="w-5 h-5" />
                    <p className="text-sm font-medium">
                      Votre demande a été envoyée avec succès !
                    </p>
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="bg-red-50 text-red-700 p-4 rounded-xl flex items-center gap-3 border border-red-200">
                    <X className="w-5 h-5" />
                    <p className="text-sm font-medium">
                      Veuillez remplir tous les champs obligatoires.
                    </p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Nom complet *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all bg-slate-50 focus:bg-white"
                        placeholder="Votre nom"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">
                      Téléphone *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all bg-slate-50 focus:bg-white"
                        placeholder="06 XX XX XX XX"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Service souhaité *
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all bg-slate-50 focus:bg-white appearance-none"
                  >
                    <option value="">Sélectionnez un service...</option>
                    <option value="Consultation générale">
                      Consultation générale
                    </option>
                    <option value="Blanchiment dentaire">
                      Blanchiment dentaire
                    </option>
                    <option value="Implantologie">Implantologie</option>
                    <option value="Orthodontie">Orthodontie</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Message (optionnel)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 outline-none transition-all bg-slate-50 focus:bg-white resize-none"
                    placeholder="Précisez votre besoin..."
                  ></textarea>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-4">
                  <button
                    type="submit"
                    className="flex-1 bg-brand-600 hover:bg-brand-700 text-white py-4 rounded-xl font-medium transition-all shadow-lg shadow-brand-600/20 flex items-center justify-center gap-2"
                  >
                    Confirmer le rendez-vous
                  </button>
                  <a
                    href="https://wa.me/212600000000"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-medium transition-all shadow-lg shadow-[#25D366]/20 flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Via WhatsApp
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer
        id="contact"
        className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold leading-none text-white">
                    Clinique Dentaire
                  </h2>
                  <p className="text-[9px] uppercase tracking-widest text-brand-500 font-semibold">
                    Béni Mellal
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed mb-6">
                L'excellence dentaire à Béni Mellal. Un cadre luxueux, des
                technologies de pointe et une équipe dévouée pour sublimer votre
                sourire.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-colors text-white"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-brand-600 hover:border-brand-600 transition-colors text-white"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Liens rapides</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <button
                    onClick={() => scrollTo("about")}
                    className="hover:text-brand-400 transition-colors"
                  >
                    À propos
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollTo("services")}
                    className="hover:text-brand-400 transition-colors"
                  >
                    Nos Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollTo("testimonials")}
                    className="hover:text-brand-400 transition-colors"
                  >
                    Témoignages
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollTo("appointment")}
                    className="hover:text-brand-400 transition-colors"
                  >
                    Prendre rendez-vous
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-6">Contact</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-500 shrink-0" />
                  <span>
                    Av. Mohammed V, Résidence Al Majd, 1er étage, Béni Mellal
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-500 shrink-0" />
                  <span>+212 5 23 45 67 89</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-500 shrink-0" />
                  <span>contact@clinique-dentaire-bm.ma</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© 2024 Clinique Dentaire Béni Mellal. Tous droits réservés.</p>
            <div className="flex gap-6 items-center">
              <a href="#" className="hover:text-white transition-colors">
                Mentions légales
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Politique de confidentialité
              </a>
              <Link
                to="/admin"
                className="hover:text-brand-400 transition-colors flex items-center gap-1"
              >
                <User className="w-3 h-3" /> Admin
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
