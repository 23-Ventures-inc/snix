
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform, 
  useSpring, 
  useInView,
  Variants 
} from 'framer-motion';
import { 
  ArrowRight, 
  Linkedin, 
  Zap, 
  Shield, 
  TrendingUp, 
  CheckCircle2, 
  Menu, 
  X,
  Mic2,
  Play,
  ExternalLink,
  Lock,
  Cpu,
  Fingerprint,
  RefreshCcw,
  Target,
  Eye,
  FileText,
  UserCheck,
  ShieldAlert
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

// Define PriceTier interface for the Pricing component
interface PriceTier {
  name: string;
  usd: string;
  inr: string;
  focus: string;
  features: string[];
  recommended?: boolean;
}

// --- Custom Hooks ---

const useActiveSection = (sectionIds: string[]) => {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-10% 0% -70% 0%' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeSection;
};

// --- Advanced Animation Wrappers ---

const RevealText: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      >
        {children}
      </motion.div>
    </div>
  );
};

const Magnetic: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current!.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35;
    const y = (clientY - (top + height / 2)) * 0.35;
    setPosition({ x, y });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const GlowCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const mouseX = useSpring(0, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 50 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={onMouseMove}
      className={`relative group overflow-hidden rounded-3xl border border-white/5 bg-white/[0.01] transition-colors hover:border-white/20 ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [mouseX, mouseY],
            ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(255,255,255,0.06), transparent 40%)`
          ),
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
};

// --- Helper Functions ---

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = el.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

// --- Main Components ---

const PrivacyPortal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const protocolPoints = [
    {
      id: "01",
      title: "The \"Ghost\" Protocol",
      icon: <Lock size={20} />,
      content: "We are your Invisibility Insurance, and that applies to our partnership too. We operate as a silent extension of your team. Our relationship is protected by a strict Non-Disclosure Agreement (NDA) from day one. We don't use your name to \"clout-chase,\" and we don't list your fund on our website unless you explicitly ask us to."
    },
    {
      id: "02",
      title: "Intellectual Property (IP)",
      icon: <FileText size={20} />,
      content: "Every word we write, every visual we design, and every strategic breakdown we produce belongs 100% to you. Even though we do the heavy lifting, the \"Intellectual Alpha\" comes from your brain. If we part ways, you keep every piece of content and all the growth—no strings attached."
    },
    {
      id: "03",
      title: "Data Security",
      icon: <Shield size={20} />,
      content: "We don't just handle \"posts\"; we handle your reputation.\n\nVoice Notes: Your raw audio briefings are deleted immediately after they are transcribed and distilled.\n\nAccess: We use secure, industry-standard tools to manage your LinkedIn profile. We never ask for your primary password and prefer using secure access delegates.\n\nZero Leakage: Your internal fund metrics, portfolio secrets, and \"unfiltered\" thoughts stay within the SNIXX vault."
    },
    {
      id: "04",
      title: "No \"Copy-Paste\" Policy",
      icon: <RefreshCcw size={20} />,
      content: "We never reuse content between clients. Because we focus on Early-Stage Investors, we know how small the circle is. Your thesis is yours alone. We ensure your voice remains distinct so you never sound like your competitors."
    },
    {
      id: "05",
      title: "Ethical Engagement",
      icon: <Target size={20} />,
      content: "When we \"Ghost Engage\" on your behalf, we follow your specific guardrails. We don't pick fights, we don't engage with \"noise,\" and we only interact with the 'Big Investors' and founders that move the needle for your fund."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] bg-black overflow-y-auto px-6 py-20 md:py-32"
    >
      <div className="max-w-4xl mx-auto relative">
        <button 
          onClick={onClose}
          className="fixed top-8 right-8 text-white/40 hover:text-white transition-colors z-50 bg-white/5 p-3 rounded-full backdrop-blur-md border border-white/10"
        >
          <X size={24} />
        </button>

        <RevealText>
          <h2 className="text-4xl md:text-7xl font-black mb-6 tracking-tighter uppercase">Privacy & Confidentiality</h2>
        </RevealText>
        <p className="text-white/40 text-xl md:text-2xl mb-20 max-w-2xl italic font-serif">
          Our protocol for ensuring your digital moat remains impenetrable.
        </p>

        <div className="space-y-16">
          {protocolPoints.map((point) => (
            <motion.div 
              key={point.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid md:grid-cols-[100px_1fr] gap-8 border-t border-white/10 pt-16"
            >
              <div className="text-white/20 font-black text-2xl tracking-tighter">{point.id}</div>
              <div>
                <div className="flex items-center gap-3 mb-6 text-white">
                  <span className="p-2 bg-white/5 rounded-lg border border-white/10">{point.icon}</span>
                  <h3 className="text-2xl font-black uppercase tracking-tight">{point.title}</h3>
                </div>
                <p className="text-white/60 text-lg leading-relaxed whitespace-pre-line font-medium">
                  {point.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 pt-16 border-t border-white/10 flex flex-col items-center text-center">
          <p className="text-white/40 text-sm mb-8">Questions regarding the Ghost Protocol?</p>
          <a href="mailto:hello@snixx.vc" className="text-white underline text-xl font-bold">hello@snixx.vc</a>
          <button 
            onClick={onClose}
            className="mt-16 bg-white text-black px-10 py-4 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 transition-transform"
          >
            Back to Vision
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ExplainerVideoModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'checking-key' | 'generating' | 'completed' | 'error'>('idle');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState("Initializing...");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const messages = [
    "Synthesizing your digital moat...",
    "Mining investment thesis signals...",
    "Rendering network equity particles...",
    "Synthesizing high-IQ content flows...",
    "Optimizing deal flow magnets...",
    "Polishing the voice strategy..."
  ];

  useEffect(() => {
    let interval: number;
    if (status === 'generating') {
      let i = 0;
      interval = window.setInterval(() => {
        setLoadingMessage(messages[i % messages.length]);
        i++;
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [status]);

  const handleGenerate = async () => {
    setStatus('checking-key');
    try {
      // @ts-ignore
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        // @ts-ignore
        await window.aistudio.openSelectKey();
      }

      setStatus('generating');
      const ai = new GoogleGenAI({ apiKey: '' });
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'A cinematic, high-end 3D motion graphics explainer video for Snixx, a VC branding agency. Abstract visualization of glowing gold networks connecting in a dark space. Text overlays: NETWORK EQUITY, DEAL FLOW MACHINE, SNIXX. Professional, sleek, minimalist and authoritative.',
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const videoResponse = await fetch(downloadLink);
        if (!videoResponse.ok) throw new Error("Failed to fetch generated video.");
        const blob = await videoResponse.blob();
        setVideoUrl(URL.createObjectURL(blob));
        setStatus('completed');
      } else {
        throw new Error("No video URI returned.");
      }

    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        // @ts-ignore
        await window.aistudio.openSelectKey();
      }
      setErrorMessage(err.message || "An unexpected error occurred.");
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 bg-black/95 backdrop-blur-xl"
    >
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
      >
        <X size={32} />
      </button>

      <div className="max-w-4xl w-full flex flex-col items-center text-center">
        {status === 'idle' && (
          <div>
            <RevealText>
              <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase">The Vision Engine</h2>
            </RevealText>
            <p className="text-white/60 text-xl mb-12 max-w-xl mx-auto">
              Synthesize a high-end explainer of the Snixx Deal Flow Machine using Veo 3.1 technology.
            </p>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-10 text-left text-sm text-white/40">
              <p className="mb-2 flex items-center gap-2 font-bold text-white/60">
                <Shield size={14} /> Video Generation Protocol
              </p>
              <p>This process takes 1-2 minutes. You must select a paid API key from a project with billing enabled.</p>
              <a 
                href="https://ai.google.dev/gemini-api/docs/billing" 
                target="_blank" 
                className="inline-flex items-center gap-1 text-white underline mt-2"
              >
                Billing Documentation <ExternalLink size={12} />
              </a>
            </div>
            <Magnetic>
              <button 
                onClick={handleGenerate}
                className="bg-white text-black px-12 py-5 rounded-full font-black text-xl flex items-center gap-3 hover:scale-105 transition-transform"
              >
                <Play size={24} fill="black" /> Generate Explainer
              </button>
            </Magnetic>
          </div>
        )}

        {status === 'generating' && (
          <div className="flex flex-col items-center">
            <div className="relative mb-12">
              <div className="w-32 h-32 border-4 border-white/10 border-t-white rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap size={32} className="text-white animate-pulse" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-2 tracking-tight">{loadingMessage}</h2>
            <p className="text-white/40 text-sm animate-pulse">Veo 3.1 is crafting the narrative...</p>
          </div>
        )}

        {status === 'completed' && videoUrl && (
          <div className="w-full">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="aspect-video bg-white/5 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
            >
              <video src={videoUrl} controls autoPlay className="w-full h-full object-cover" />
            </motion.div>
            <div className="mt-8 flex justify-between items-center text-left">
              <div>
                <h3 className="text-2xl font-bold">The Snixx Moat</h3>
                <p className="text-white/40">Powered by Veo 3.1</p>
              </div>
              <button 
                onClick={() => setStatus('idle')}
                className="text-sm font-bold uppercase tracking-widest text-white/60 hover:text-white"
              >
                Generate New Version
              </button>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <X size={40} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Protocol Failed</h2>
            <p className="text-white/40 mb-10 max-w-md mx-auto">{errorMessage}</p>
            <button onClick={() => setStatus('idle')} className="bg-white text-black px-8 py-4 rounded-full font-bold">Try Again</button>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const AnimatedBackground: React.FC = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * -20,
    }));
  }, []);

  const { scrollYProgress } = useScroll();
  const yOffset = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <motion.div 
        style={{ y: yOffset }}
        className="absolute inset-0"
      >
        <motion.div animate={{ x: [0, 50, -50, 0], y: [0, -30, 30, 0] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-white/[0.03] rounded-full blur-[120px]"
        />
        <motion.div animate={{ x: [0, -40, 40, 0], y: [0, 50, -50, 0] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-white/[0.02] rounded-full blur-[100px]"
        />
      </motion.div>
      {particles.map((p) => (
        <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: [0, 0.4, 0], y: ['0%', '-20%'] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
          style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, width: `${p.size}px`, height: `${p.size}px`, backgroundColor: '#fff', borderRadius: '50%' }}
        />
      ))}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
};

const Navbar: React.FC<{ onOpenPrivacy: () => void }> = ({ onOpenPrivacy }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const navLinks = [
    { name: 'Thesis', id: 'thesis' },
    { name: 'Vision', id: 'vision' },
    { name: 'Method', id: 'method' },
    { name: 'Privacy', id: 'privacy' },
    { name: 'Tiers', id: 'tiers' },
  ];

  const activeSectionId = useActiveSection(['thesis', 'vision', 'method', 'tiers']);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'privacy') {
      onOpenPrivacy();
    } else {
      scrollToSection(id);
    }
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <motion.div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white origin-left" style={{ scaleX }} />
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="text-2xl font-extrabold tracking-tighter text-white"
        >
          SNIXX
        </a>
        
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <motion.a 
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className={`text-sm font-medium transition-colors relative group ${activeSectionId === link.id ? 'text-white' : 'text-white/70 hover:text-white'}`}
              whileHover={{ y: -2 }}
            >
              {link.name}
              <motion.span 
                initial={false}
                animate={{ width: activeSectionId === link.id ? '100%' : '0%' }}
                className="absolute -bottom-1 left-0 h-[1px] bg-white transition-all" 
              />
            </motion.a>
          ))}
          <Magnetic>
            <a 
              href="#cta" 
              onClick={(e) => handleLinkClick(e, 'cta')}
              className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-white/90 transition-all"
            >
              Book 5-min Chat
            </a>
          </Magnetic>
        </div>

        <button className="md:hidden text-white z-50" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-black z-40 flex flex-col justify-center items-center space-y-8 p-6 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.a 
                key={link.id} 
                href={`#${link.id}`} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={(e) => handleLinkClick(e, link.id)} 
                className={`text-3xl font-bold tracking-tighter uppercase ${activeSectionId === link.id ? 'text-white' : 'text-white/40'}`}
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a 
              href="#cta" 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.1 }}
              onClick={(e) => handleLinkClick(e, 'cta')} 
              className="bg-white text-black text-center py-4 px-10 rounded-full font-bold text-xl"
            >
              Book 5-min Chat
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero: React.FC<{ onOpenExplainer: () => void }> = ({ onOpenExplainer }) => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 w-full">
        <motion.div 
          style={{ y: yParallax, opacity }}
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-8 text-white/60 bg-black/50 backdrop-blur-sm"
          >
            Invisibility Insurance for Early-Stage Investors
          </motion.span>
          
          <h1 className="text-5xl md:text-8xl lg:text-9xl font-black leading-[0.95] mb-10 tracking-tighter uppercase max-w-4xl">
            <RevealText>Network Equity</RevealText>
            <RevealText className="text-white/30 italic font-serif py-2">is the Only Moat.</RevealText>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-xl md:text-2xl text-white/50 max-w-2xl leading-relaxed mb-12"
          >
            15 minutes a week. One unfair advantage. Turning silent VCs into industry voices that attract high-quality inbound deal flow while you sleep.
          </motion.p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <Magnetic>
              <a 
                href="#cta" 
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('cta');
                }}
                className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center group shadow-[0_0_40px_rgba(255,255,255,0.15)]"
              >
                Secure The Voice <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
            <Magnetic>
              <button onClick={onOpenExplainer} className="border border-white/20 hover:border-white/40 backdrop-blur-sm px-10 py-5 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-colors">
                <Play size={18} fill="white" /> Watch The Vision
              </button>
            </Magnetic>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Thesis: React.FC = () => {
  const points = [
    { title: "Money is no longer a secret", desc: "In the early-stage world, every investor has a checkbook. If your only value is money, you are a commodity. The best founders want a partner who gets it." },
    { title: "The First Call Advantage", desc: "Founders don't pick the silent investor for their first call. They pick the one who has been showing up on their feed with smart advice for months." },
    { title: "Stop Hunting for Deals", desc: "Chasing founders is slow. When you build a strong voice, founders come to you. You stop hunting and start choosing. Your profile becomes a magnet." },
    { title: "Invisibility is a Risk", desc: "If a founder has to ask Who is this? when you email them, you have already lost. Visibility ensures that hot startups already respect your name." },
    { title: "Your Ideas are the Asset", desc: "We take 15 minutes of your raw thoughts and turn them into Thought Leadership. You focus on the deals; we make sure the world knows you are the expert." },
    { title: "One Deal Pays for Everything", desc: "If your LinkedIn presence brings you just one unicorn deal that you would have missed, this service has paid for itself for the next decade." }
  ];

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <section id="thesis" className="relative py-32 px-6 border-t border-white/5 z-10 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <RevealText>
          <h2 className="text-4xl md:text-7xl font-black mb-16 tracking-tighter uppercase">The Thesis</h2>
        </RevealText>
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {points.map((p, i) => (
            <motion.div key={i} variants={item}>
              <GlowCard className="p-8 h-full">
                <span className="text-5xl font-serif italic text-white/5 mb-6 block">0{i + 1}</span>
                <h4 className="text-xl font-bold mb-4">{p.title}</h4>
                <p className="text-white/40 leading-relaxed text-sm">{p.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ValueProp: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

  return (
    <section id="vision" className="relative py-32 px-6 bg-white/[0.01] z-10 scroll-mt-32 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div>
          <RevealText>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter uppercase">Capital Is Everywhere.</h2>
          </RevealText>
          <RevealText>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter uppercase text-white/40 italic">Access Is Not.</h2>
          </RevealText>
          <div className="space-y-6">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-xl text-white/70 leading-relaxed font-medium"
            >
              Founders don’t choose investors when they raise. They choose them months earlier subconsciously. From who they see. From who they recognize. From who they trust.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-white/50 leading-relaxed"
            >
              If your name isn’t already in their feed before the round, you’re not early. You’re late. We fix that.
            </motion.p>
          </div>
        </div>
        
        <motion.div 
          style={{ rotate }}
          className="relative"
        >
          <GlowCard className="p-12 aspect-square flex flex-col justify-center backdrop-blur-sm">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/[0.05] rounded-full blur-[100px] -mr-32 -mt-32" />
            <h4 className="text-sm font-black uppercase tracking-widest text-white/30 mb-6">Our Vision</h4>
            <p className="text-3xl md:text-4xl font-light italic leading-snug mb-10 relative z-10">
              End the Hidden Genius Era. We want to live in a world where a founder doesn't meet you for the first time on a Zoom call. They have already read your thoughts for months.
            </p>
            <div className="flex items-center space-x-4 relative z-10 border-t border-white/10 pt-8">
              <div className="w-12 h-12 rounded-full bg-white/10 overflow-hidden ring-1 ring-white/20">
                 <img src="https://picsum.photos/seed/gp/100/100" alt="GP" />
              </div>
              <div>
                <p className="font-bold">The Silent GP</p>
                <p className="text-sm text-white/40">Managing $50M+</p>
              </div>
            </div>
          </GlowCard>
        </motion.div>
      </div>
    </section>
  );
};

const Method: React.FC = () => {
  return (
    <section id="method" className="relative py-32 px-6 bg-white text-black rounded-[3rem] md:rounded-[5rem] mx-4 md:mx-6 my-20 z-10 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <RevealText>
            <h2 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase">The Deep Download</h2>
          </RevealText>
          <p className="text-xl md:text-2xl text-black/60 max-w-2xl mx-auto font-medium">15 minutes of raw thought. One competitive advantage.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-16 mb-32">
          {[
            { icon: <Mic2 size={32} />, title: "Raw Input", desc: "You give us 15 minutes of audio a week. No scripts. No prep. Just raw thoughts while you are between meetings or in the car." },
            { icon: <Cpu size={32} />, title: "High-IQ Output", desc: "We extract the Signal. We turn your raw intuition into sharp market narratives, founder-facing insights, and visual frameworks." },
            { icon: <RefreshCcw size={32} />, title: "Compounding", desc: "We handle the execution. Your visibility compounds while you stay focused on the deal. This is pre-qualification at scale." }
          ].map((step, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <motion.div 
                whileHover={{ rotate: 12, scale: 1.1 }}
                className="w-20 h-20 bg-black text-white rounded-3xl flex items-center justify-center mb-8 shadow-xl"
              >
                {step.icon}
              </motion.div>
              <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-black/60 leading-relaxed font-medium px-4">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-black/5 p-12 rounded-[3rem] border border-black/5 shadow-inner"
        >
          <h3 className="text-3xl font-black mb-12 text-center uppercase tracking-tight">The Mechanism Loop</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {['Thinking', 'Recognition', 'Trust', 'Inbound', 'Compounding'].map((item, i) => (
              <div key={i} className="flex flex-col items-center relative z-10">
                <div className="text-xs font-black mb-3 opacity-30 tracking-widest">PHASE 0{i + 1}</div>
                <motion.div 
                  whileHover={{ y: -5, backgroundColor: '#000', color: '#fff' }}
                  className="bg-white text-black w-full py-6 text-center rounded-2xl font-bold text-sm uppercase tracking-widest border border-black/5 shadow-sm transition-colors cursor-default"
                >
                  {item}
                </motion.div>
                {i < 4 && (
                  <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 translate-x-1/2 text-black/20">
                    <ArrowRight size={20} />
                  </div>
                )}
              </div>
            ))}
          </div>
          <motion.p 
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-center mt-12 text-black/60 font-black italic tracking-tight"
          >
            Founders don't respond to ads. They respond to repeated intelligent exposure.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

const Pricing: React.FC = () => {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  const tiers: PriceTier[] = [
    {
      name: "The Specialist",
      usd: "$1,800/mo",
      inr: "₹75,000/mo",
      focus: "Presence Stabilization",
      features: [
        "3 posts per week",
        "20 mins daily engagement",
        "Clean positioning strategy",
        "Stops being the invisible VC"
      ]
    },
    {
      name: "The Authority",
      usd: "$3,200/mo",
      inr: "₹1,50,000/mo",
      recommended: true,
      focus: "The Go-To Voice",
      features: [
        "5 posts per week",
        "1 hour daily engagement",
        "High-IQ interaction strategy",
        "Priority Inbound Triage"
      ]
    },
    {
      name: "The Partner",
      usd: "$5,600/mo",
      inr: "₹2,50,000/mo",
      focus: "Deal Flow Dominance",
      features: [
        "Daily strategic posts",
        "Full DM & Inbox Management",
        "Organizing your inbound flow",
        "Premium Visual Assets"
      ]
    }
  ];

  return (
    <section id="tiers" className="relative py-32 px-6 z-10 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8 text-center md:text-left">
          <div>
            <RevealText>
              <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">Investment Tiers</h2>
            </RevealText>
            <p className="text-white/50 text-xl">3-6 month retainers. ROI-focused presence.</p>
          </div>
          <div className="flex bg-white/5 p-1 rounded-full border border-white/10 self-center md:self-end backdrop-blur-sm">
            <button onClick={() => setCurrency('USD')} className={`px-8 py-2.5 rounded-full text-xs font-black tracking-widest transition-all ${currency === 'USD' ? 'bg-white text-black' : 'text-white/60'}`}>USD</button>
            <button onClick={() => setCurrency('INR')} className={`px-8 py-2.5 rounded-full text-xs font-black tracking-widest transition-all ${currency === 'INR' ? 'bg-white text-black' : 'text-white/60'}`}>INR</button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => {
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="h-full"
              >
                <GlowCard className={`h-full p-10 flex flex-col ${tier.recommended ? 'ring-2 ring-white/10 shadow-[0_0_50px_rgba(255,255,255,0.03)]' : ''}`}>
                  {tier.recommended && <div className="absolute -top-px left-1/2 -translate-x-1/2 bg-white text-black px-6 py-1.5 rounded-b-xl text-[10px] font-black uppercase tracking-[0.2em]">Recommended</div>}
                  <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-4 opacity-40">{tier.name}</h3>
                  <div className="text-5xl font-black mb-6 tracking-tighter">{currency === 'USD' ? tier.usd : tier.inr}</div>
                  <p className="text-white/40 italic mb-10 text-xs font-bold uppercase tracking-widest bg-white/5 inline-block py-1 px-3 rounded-md self-start">{tier.focus}</p>
                  
                  <div className="flex-grow space-y-5 mb-12 border-t border-white/5 pt-10">
                    {tier.features.map((f, j) => (
                      <div key={j} className="flex items-start space-x-4 group/item">
                        <CheckCircle2 size={18} className="text-white/60 mt-0.5 group-hover/item:text-white transition-colors shrink-0" />
                        <span className="text-white/70 text-sm font-medium leading-tight">{f}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Magnetic>
                    <a 
                      href="#cta" 
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('cta');
                      }}
                      className={`w-full py-5 rounded-2xl font-black text-center text-sm uppercase tracking-widest transition-all ${tier.recommended ? 'bg-white text-black hover:bg-white/90 shadow-[0_10px_30px_rgba(255,255,255,0.1)]' : 'bg-transparent border border-white/20 hover:border-white'}`}
                    >
                      Select {tier.name.split(' ')[1]}
                    </a>
                  </Magnetic>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const TargetMarket: React.FC = () => {
  return (
    <section className="relative py-32 px-6 z-10 scroll-mt-32">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xs font-black uppercase tracking-[0.4em] text-white/20 mb-20 text-center">Engineered for Specific Success</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: "The Silent GP", 
              desc: "Managing $50M+ with a strong private reputation - but little public presence. Deals aren't lost because you lack capital. They are lost because founders don't see you early enough.",
              badge: "REPUTATION"
            },
            { 
              title: "The Angel Operator", 
              desc: "A successful founder now investing - looking to attract the next generation of top operators naturally. You shouldn't chase deals. They should find you.",
              badge: "GRAVITY"
            },
            { 
              title: "The Global Investor", 
              desc: "Based anywhere, deploying into India. You need to look present, active, and plugged in - without pretending. You need to look active and local to win the hot seed rounds.",
              badge: "GLOBAL"
            }
          ].map((target, i) => (
            <motion.div 
              key={i} 
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <GlowCard className="p-10 h-full">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-30 mb-8 block">{target.badge}</span>
                <h4 className="text-2xl font-bold mb-5 tracking-tight">{target.title}</h4>
                <p className="text-white/40 leading-relaxed font-medium text-sm">{target.desc}</p>
              </GlowCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer: React.FC<{ onOpenPrivacy: () => void }> = ({ onOpenPrivacy }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (id === 'linkedin') return; // Allow default if we provide a real URL
    e.preventDefault();
    if (id === 'privacy') {
      onOpenPrivacy();
    } else {
      scrollToSection(id);
    }
  };

  return (
    <footer id="cta" className="relative py-32 px-6 bg-white text-black z-10 scroll-mt-32">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <RevealText>
          <h2 className="text-6xl md:text-9xl font-black tracking-tighter mb-12 uppercase">SNIXX</h2>
        </RevealText>
        <p className="text-2xl md:text-5xl font-light max-w-4xl mb-20 leading-[1.1] tracking-tight">
          The smartest fund doesn't always win the deal. <br />
          <span className="font-bold underline decoration-1 underline-offset-8">The most trusted name</span> at the right moment does.
        </p>
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-8 w-full max-w-md">
          <Magnetic>
            <motion.a whileTap={{ scale: 0.98 }} href="mailto:hello@snixx.vc" 
              className="w-full bg-black text-white py-8 rounded-3xl font-black text-xl shadow-2xl flex items-center justify-center gap-3 uppercase tracking-widest"
            >
              Start The Deep Download
            </motion.a>
          </Magnetic>
        </div>
        <div className="mt-40 pt-16 border-t border-black/10 w-full flex flex-col md:flex-row justify-between items-center text-xs font-black uppercase tracking-[0.2em] text-black/40">
          <p>© 2024 Snixx Protocol - All Rights Reserved</p>
          <div className="flex space-x-12 mt-10 md:mt-0">
            <a href="https://linkedin.com" target="_blank" className="hover:text-black transition-colors">LinkedIn</a>
            <a 
              href="#thesis" 
              onClick={(e) => handleLinkClick(e, 'thesis')}
              className="hover:text-black transition-colors"
            >
              Thesis
            </a>
            <button 
              onClick={() => onOpenPrivacy()}
              className="hover:text-black transition-colors"
            >
              Privacy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [isExplainerOpen, setIsExplainerOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  return (
    <div className="relative bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <AnimatedBackground />
      <Navbar onOpenPrivacy={() => setIsPrivacyOpen(true)} />
      <Hero onOpenExplainer={() => setIsExplainerOpen(true)} />
      <Thesis />
      <ValueProp />
      <Method />
      <TargetMarket />
      <Pricing />
      
      <section className="relative py-32 px-6 z-10 scroll-mt-32">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-gradient-to-br from-[#111] to-[#000] border border-white/10 p-16 md:p-24 rounded-[4rem] text-center relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="mb-12 inline-flex items-center space-x-3 bg-white/5 px-6 py-2 rounded-full border border-white/10">
            <Zap size={16} className="text-white" />
            <span className="text-xs font-black uppercase tracking-[0.3em]">Zero-Risk Accelerator</span>
          </div>
          <h3 className="text-4xl md:text-7xl font-black mb-12 leading-[0.9] tracking-tighter uppercase">
            $1,000 for 30 Days. <br />
            <span className="text-white/30 italic font-serif lowercase">or we work for free.</span>
          </h3>
          <p className="text-white/50 text-xl md:text-2xl leading-relaxed mb-16 max-w-3xl mx-auto font-medium">
            If by Day 30 you haven't seen a significant jump in profile views from founders or received a high-quality inbound deck, we work for the next month for free. We build your Network Equity, or we don't get paid.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-10">
            <div className="flex items-center space-x-4 text-xs font-black uppercase tracking-[0.2em] text-white/30">
              <CheckCircle2 size={18} />
              <span>15 mins/week call</span>
            </div>
            <div className="flex items-center space-x-4 text-xs font-black uppercase tracking-[0.2em] text-white/30">
              <CheckCircle2 size={18} />
              <span>2 high-signal posts/week</span>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer onOpenPrivacy={() => setIsPrivacyOpen(true)} />
      
      <AnimatePresence>
        {isExplainerOpen && (
          <ExplainerVideoModal 
            isOpen={isExplainerOpen} 
            onClose={() => setIsExplainerOpen(false)} 
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isPrivacyOpen && (
          <PrivacyPortal 
            isOpen={isPrivacyOpen} 
            onClose={() => setIsPrivacyOpen(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
