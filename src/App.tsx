import React, { useRef, useState } from "react";
import bioweLogo from "../assets/biowe-labs-logo.png";
import { Check, FlaskConical, Droplet, Wheat, Fish, Beaker, Microscope, ShieldCheck, Clock, FileCheck, MapPin, Mail, Phone, Globe, Menu, X, Award, Layers, Pipette, Camera, Cog, Users, Thermometer, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";

const facilityPhotoModules = import.meta.glob("../assets/facility/*.webp", { eager: true, import: "default" }) as Record<string, string>;
const facilityPhoto = (file: string) => facilityPhotoModules[`../assets/facility/${file}`];

const heroFacilityImg = facilityPhoto("34-laboratory-team-workstations.webp");
const aboutFacilityImg = facilityPhoto("35-laminar-flow-aseptic-work.webp");
const titrationAnalysisImg = facilityPhoto("40-titration-analysis.webp");
const reagentPreparationImg = facilityPhoto("41-reagent-sample-preparation.webp");
const rotaryFlaskShakerImg = facilityPhoto("56-rotary-flask-shaker.webp");
const chemicalAnalysisWorkbenchImg = facilityPhoto("57-chemical-analysis-workbench.webp");
const sterilizerMonitoringImg = facilityPhoto("58-sterilizer-monitoring.webp");
const laboratoryTeamOutdoorsImg = facilityPhoto("59-laboratory-team-outdoors.webp");
const aboutFacilityImages = [
  { src: aboutFacilityImg, alt: "Technician performing aseptic work in a laminar-flow cabinet" },
  { src: titrationAnalysisImg, alt: "Technician performing titration analysis at a laboratory bench" },
  { src: reagentPreparationImg, alt: "Technician preparing reagents and samples behind laboratory glassware" },
  { src: rotaryFlaskShakerImg, alt: "Rotary flask shaker holding colorful liquid samples" },
  { src: chemicalAnalysisWorkbenchImg, alt: "Technicians performing chemical analysis at a laboratory workbench" },
  { src: sterilizerMonitoringImg, alt: "Technician monitoring sterilization equipment" },
  { src: laboratoryTeamOutdoorsImg, alt: "BIOWE laboratory team standing together outdoors" },
];
const reviewFacilityImg = facilityPhoto("08-technical-review-workstation.webp");
const teamContactImg = facilityPhoto("47-facility-exterior.webp");

const defaultWaterQuantities = {
  "Packaged Drinking Water": 1,
  "Ground Water": 1,
  "Surface Water": 1,
  "Waste Water": 1,
  "Water for Processing Industries": 1,
};

const defaultFeedQuantities = {
  Poultry: 1,
  Fish: 1,
  Shrimp: 1,
};

const facilityStats = [
  { icon: Thermometer, title: "Controlled environments", desc: "Incubation, water baths and sterilization suites support consistent microbiological work." },
  { icon: Cog, title: "Automated process systems", desc: "Pilot-scale vessels, transfer lines, utilities and control interfaces documented in operation." },
  { icon: Users, title: "Hands-on technical team", desc: "Trained personnel handle samples, sterile operations, equipment checks and review workflows." },
];

const facilityGallery = [
  {
    title: "Microbiology Laboratory",
    desc: "Steam sterilization, incubation and controlled environments supporting microbiological work.",
    photos: [
      ["37-precision-balance-sample-weighing.webp", "Technician weighing a sample on a precision balance", "Precision weighing"],
      ["36-autoclave-sterilization-operation.webp", "Technician operating an autoclave sterilizer", "Autoclave sterilization"],
      ["39-flame-aseptic-transfer-closeup.webp", "Close-up of flame-based aseptic transfer inside a biosafety cabinet", "Aseptic transfer"],
      ["42-incubator-culture-plates.webp", "Culture plates inside a temperature-controlled incubator", "Controlled incubation", "contain"],
      ["43-colony-counting.webp", "Technician counting microbial colonies on a digital colony counter", "Colony Counting", "contain"],
    ],
  },
  {
    title: "Chemical Laboratory",
    desc: "Bench-scale preparation, titration, analysis and controlled chemical workflow.",
    photos: [
      ["44-sample-preparation.webp", "Technicians preparing laboratory samples at an analytical bench", "Sample Preparation"],
      ["45-thermal-processing-workspace.webp", "Technicians working around analytical processing equipment", "Analysis"],
      ["48-uv-visual-spectrophotometer.webp", "Technician operating a UV-Vis spectrophotometer", "UV-Vis Spectrophotometer", "contain"],
      ["46-titration-and-calculations.webp", "Technician performing titration and laboratory calculations", "Titration and Calculations", "contain"],
    ],
  },
  {
    title: "Administrative Department",
    desc: "",
    photos: [
      ["22-separation-centrifuge.webp", "Continuous separation and centrifuge equipment", "Separation systems"],
      ["25-process-control-panel.webp", "Utilities and process control panel", "Process control"],
    ],
  },
  {
    title: "Leadership & facility identity",
    desc: "The people and operating identity behind the laboratory workflow.",
    photos: [
      ["50-chemical-laboratory-team.webp", "Laboratory team standing in the chemical laboratory", "Facility identity"],
      ["14-lead-scientist-bioreactor.webp", "Lead scientist beside a pilot bioreactor", "Technical leadership"],
    ],
  },
];

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", place: "", sample: "Water", waterType: "Packaged Drinking Water", feedType: "Poultry", otherSample: "", milkQuantity: "", riceQuantity: "", soilQuantity: "", edibleOilsQuantity: "", foodSpicesQuantity: "", message: "" });
  const [waterOpen, setWaterOpen] = useState(true);
  const [waterQuantities, setWaterQuantities] = useState<Record<string, number | "other">>(defaultWaterQuantities);
  const [feedOpen, setFeedOpen] = useState(false);
  const [feedQuantities, setFeedQuantities] = useState<Record<string, number | "other">>(defaultFeedQuantities);
  const [otherOpen, setOtherOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [navTick, setNavTick] = useState(0);
  const aboutPhotosRef = useRef<HTMLDivElement>(null);

  const scrollAboutPhotos = (direction: number) => {
    const strip = aboutPhotosRef.current;
    if (strip) strip.scrollBy({ left: direction * strip.clientWidth, behavior: "smooth" });
  };

  const scrollTo = (id: string) => {
    setActiveSection(id);
    setNavTick((t) => t + 1);
    setMobileOpen(false);
    const scrollToSection = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (mobileOpen) {
      window.setTimeout(scrollToSection, 50);
    } else {
      scrollToSection();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Our team will contact you within 24h");
    setForm({ name: "", company: "", place: "", sample: "Water", waterType: "Packaged Drinking Water", feedType: "Poultry", otherSample: "", milkQuantity: "", riceQuantity: "", soilQuantity: "", edibleOilsQuantity: "", foodSpicesQuantity: "", message: "" });
    setWaterOpen(true);
    setWaterQuantities(defaultWaterQuantities);
    setFeedQuantities(defaultFeedQuantities);
    setFeedOpen(false);
    setOtherOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0F2540] antialiased selection:bg-[#0E9F8F]/20 overflow-x-clip">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,600&display=swap');
        h1,h2 { font-family: 'Fraunces', serif; letter-spacing: -0.02em; }
        body { font-family: 'Instrument Sans', sans-serif; }
        html { overflow-x: clip; }
      `}</style>

      {/* Top Bar */}
      <div className="bg-[#0F2540] text-white/80 text-[11px] md:text-[12px] tracking-wide w-full">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-[36px] flex items-center justify-between overflow-hidden">
          <div className="flex items-center gap-3 md:gap-5">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0E9F8F]" /> NABL ACCREDITED
            </span>
            <span className="hidden md:inline opacity-30">|</span>
            <span className="hidden md:inline">ISO/IEC 17025:2017</span>
            <span className="hidden md:inline opacity-30">|</span>
            <span className="hidden md:inline-flex items-center gap-1"><MapPin className="w-3 h-3" /> Vijayawada, Andhra Pradesh</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-1.5"><Phone className="w-3 h-3" /> +919505751555</span>
            <span className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> laboratory@bioweworld.com</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/60 w-full overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={bioweLogo} alt="BIOWE LABS" className="h-6 xl:h-8 w-auto" />
            <div className="leading-none hidden xl:block">
              <div className="flex items-baseline gap-1">
                <span className="font-light text-[16px] md:text-[18px] tracking-[0.15em] text-[#0F2540]/70">CENTRA</span>
              </div>
              <div className="text-[9px] tracking-[0.2em] text-[#0E9F8F] font-semibold mt-0.5">PRECISION • INTEGRITY</div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-[12.5px] xl:text-[13.5px] font-medium" data-nav-tick={navTick} data-active={activeSection}>
            {[
              ["Home", "home"],
              ["About", "about"],
              ["Facility", "facility"],
              ["Approach", "approach"],
              ["Services", "services"],
              ["Accreditation", "accreditation"],
              ["Industries", "industries"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} data-testid={`nav-${id}`} data-active={activeSection===id ? "true" : "false"} onClick={() => scrollTo(id)} className={`px-2.5 xl:px-3.5 py-2 rounded-full transition-colors ${activeSection===id ? "bg-[#0F2540] text-white" : "text-[#0F2540]/70 hover:text-[#0F2540] hover:bg-slate-100"}`}>
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => scrollTo("contact")} className="hidden md:inline-flex items-center justify-center h-10 px-4 xl:px-5 rounded-full bg-[#0F2540] text-white text-[13px] font-semibold hover:bg-[#122d4d] transition-colors">
              <span>Get Quote</span>
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="lg:hidden border-t bg-white px-5 py-6 space-y-1 max-h-[calc(100dvh_-_72px)] overflow-y-auto">
            {[
              ["Home", "home"],
              ["About", "about"],
              ["Facility", "facility"],
              ["Approach", "approach"],
              ["Services", "services"],
              ["Accreditation", "accreditation"],
              ["Industries", "industries"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} className={`w-full text-left py-3 text-[15px] font-medium border-b border-slate-100 last:border-0 ${activeSection===id ? "text-[#0E9F8F]" : ""}`}>
                {label}
                {activeSection===id && <span className="ml-2 text-[10px] bg-[#0F2540] text-white px-2 py-0.5 rounded-full">ACTIVE</span>}
              </button>
            ))}
            <button onClick={() => scrollTo("contact")} className="w-full mt-3 h-11 rounded-full bg-[#0F2540] text-white font-semibold">Get Quote</button>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="max-w-[1280px] mx-auto px-5 md:px-8 pt-10 md:pt-16 pb-16 md:pb-24 overflow-hidden">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0F2540] border border-[#0F2540] shadow-sm text-white text-[11px] font-semibold tracking-wide">
              <Award className="w-3.5 h-3.5 text-[#0E9F8F]" />
              NABL ACCREDITED LABORATORY — ISO/IEC 17025:2017
            </div>
            <h1 className="mt-6 text-[38px] md:text-[56px] leading-[0.95] text-[#0F2540]">
              Quality Testing Laboratory with <span className="text-[#0E9F8F]">Accurate, Certified</span> Testing
            </h1>
            <p className="mt-5 text-[15.5px] md:text-[17px] leading-[1.6] text-[#0F2540]/65 max-w-[560px]">
              BIOWE Centra is Vijayawada's trusted NABL-accredited laboratory for Water, Milk, Rice & Animal Feed, Soil, Edible Oils, Turmeric, Chilly Powder — supported by controlled microbiology workspaces, calibrated instruments, automated process infrastructure and documented technical review.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3 md:gap-4 max-w-[480px]">
              {[
                ["1000+", "Monthly Tests"],
                ["99.2%", "On-time Reports"],
                ["8+", "Industries Served"],
              ].map(([val, label]) => (
                <div key={label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-[0_8px_24px_rgba(15,37,64,0.06)]">
                  <div className="text-[22px] font-bold leading-none text-[#0F2540]">{val}</div>
                  <div className="text-[11px] mt-1.5 text-[#0F2540]/60 font-medium">{label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollTo("contact")} className="h-[48px] px-7 rounded-full bg-[#0F2540] text-white font-semibold text-[14px] hover:bg-black transition-colors inline-flex items-center gap-2">
                Schedule Testing <span className="w-6 h-6 rounded-full bg-white/15 grid place-items-center">→</span>
              </button>
              <button onClick={() => alert("Scope PDF would download here - ISO/IEC 17025:2017 accredited parameters list")} className="h-[48px] px-7 rounded-full bg-white border border-slate-200 font-semibold text-[14px] hover:bg-slate-50 transition-colors">
                Download Scope
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2 text-[12px] text-[#0F2540]/50">
              <div className="w-8 h-[1px] bg-slate-300" />
              Precision in Every Test. Integrity in Every Result.
            </div>
          </div>

          <div className="relative w-full">
            <div className="relative rounded-[28px] overflow-hidden bg-white border border-slate-200 shadow-[0_24px_64px_rgba(15,37,64,0.12)] aspect-[18/12]">
              <img src={heroFacilityImg} alt="Laboratory team working at blue analytical workstations" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2540]/35 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-[#0F2540] border-y border-[#0F2540] w-full overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-7 md:py-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[13px] md:text-[14px] font-medium text-white/70 text-center md:text-left max-w-[420px]">
            Building Trust in Testing, Calibration & Laboratory Results Across India and the World
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["NABL", "Accredited Lab"],
              ["ISO 17025", "2017 Compliant"],
              ["FSSAI", "Compliant"],
              ["BIS 10500", "Drinking Water"],
            ].map(([k, v]) => (
              <div key={k} className="inline-flex items-center gap-2.5 px-4 h-11 rounded-full bg-white/10 border border-white/15">
                <div className="w-6 h-6 rounded-full bg-[#0E9F8F] text-white grid place-items-center text-[9px] font-bold">{k[0]}</div>
                <div className="leading-tight">
                  <div className="text-[11px] font-bold tracking-wide text-white">{k}</div>
                  <div className="text-[10px] text-white/60">{v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#E8EFF9] border-b border-[#D9E6F5] w-full overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div>
            <div className="text-[11px] font-bold tracking-[0.18em] text-[#0E9F8F]">ABOUT BIOWE CENTRA • VIJAYAWADA</div>
            <h2 className="mt-4 text-[28px] md:text-[40px] leading-[1.05]">With state-of-the-art equipment, standardized procedures, and a team of qualified experts.</h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#0F2540]/65">
              We provide dependable results that help industries maintain regulatory compliance and product excellence. Located in Vijayawada, Andhra Pradesh — the rice bowl and aquaculture hub of India — we understand local industry needs with global standards.
            </p>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#0F2540]/65">
              Empowering laboratories with internationally recognised accreditation. Building trust through transparent processes, calibrated instrumentation, and documented traceability.
            </p>

            <div className="mt-8 grid gap-3">
              {[
                ["Advanced Instrumentation", "HPLC, GC, AAS, UV-Vis, Microbiology suites"],
                ["Qualified Experts", "Microbiologists, Chemists & QA reviewers"],
                ["LIMS-Enabled Traceability", "Sample ID → Report with audit trail"],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-3 p-4 rounded-2xl bg-white border border-slate-200">
                  <div className="w-9 h-9 rounded-xl bg-[#0F2540] text-white grid place-items-center shrink-0"><Check className="w-4 h-4" /></div>
                  <div>
                    <div className="text-[13.5px] font-semibold">{t}</div>
                    <div className="text-[12.5px] text-slate-500 mt-0.5">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[24px] overflow-hidden border border-slate-200 bg-white shadow-[0_20px_48px_rgba(15,37,64,0.08)]">
              <div className="relative">
                <div ref={aboutPhotosRef} tabIndex={0} aria-label="Scrollable laboratory photos" className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth">
                  {aboutFacilityImages.map((image) => (
                    <img key={image.src} src={image.src} alt={image.alt} className="w-full h-[420px] object-cover shrink-0 snap-center" />
                  ))}
                </div>
                <button type="button" aria-label="Previous laboratory photo" onClick={() => scrollAboutPhotos(-1)} className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-slate-200 shadow-lg grid place-items-center text-[#0F2540] hover:bg-white transition-colors">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button type="button" aria-label="Next laboratory photo" onClick={() => scrollAboutPhotos(1)} className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 border border-slate-200 shadow-lg grid place-items-center text-[#0F2540] hover:bg-white transition-colors">
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F6F8FB] border grid place-items-center"><FlaskConical className="w-5 h-5" /></div>
                  <div>
                    <div className="text-[13px] font-semibold">Controlled Sterilization & Microbiology Workflow</div>
                    <div className="text-[11px] text-slate-500">Real facility • SOP-driven operations</div>
                  </div>
                </div>
                <div className="text-[11px] px-3 py-1.5 rounded-full bg-[#0E9F8F]/10 text-[#0E9F8F] font-semibold">Live Lab</div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 hidden md:flex bg-[#0F2540] text-white rounded-2xl p-4 gap-3 shadow-xl max-w-[280px]">
              <Pipette className="w-5 h-5 text-[#0E9F8F] shrink-0 mt-0.5" />
              <div className="text-[12.5px] leading-[1.5]">“We follow systematic procedures and quality-controlled practices throughout — from receiving to reporting.”</div>
            </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section id="facility" className="bg-white border-b border-slate-200 py-16 md:py-24 w-full overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-[720px]">
              <div className="text-[11px] font-bold tracking-[0.18em] text-[#0E9F8F]">INSIDE THE FACILITY</div>
              <h2 className="mt-3 text-[30px] md:text-[42px] leading-[0.98]">Real people. Real instruments. Controlled laboratory work.</h2>
              <p className="mt-4 text-[14.5px] leading-[1.65] text-slate-500">This page uses a curated set of visually distinct facility photographs. Near-identical duplicate uploads are intentionally omitted, and every selected image appears exactly once — so each view adds new information about sterile technique, controlled preparation, automated process systems and the technical team.</p>
            </div>
            <div className="inline-flex items-center gap-2 self-start lg:self-end px-4 py-2 rounded-full bg-[#F6F8FB] border border-slate-200 text-[12px] font-semibold text-[#0F2540]/70">
              <Camera className="w-4 h-4 text-[#0E9F8F]" /> Curated photography • no repeated scenes
            </div>
          </div>

          <div className="mt-9 grid md:grid-cols-3 gap-4">
            {facilityStats.map((f) => (
              <div key={f.title} className="rounded-[22px] bg-[#F6F8FB] border border-slate-200 p-6">
                <div className="w-11 h-11 rounded-2xl bg-[#0F2540] text-white grid place-items-center"><f.icon className="w-5 h-5" /></div>
                <div className="mt-4 text-[15px] font-semibold">{f.title}</div>
                <div className="mt-2 text-[13px] leading-[1.55] text-slate-500">{f.desc}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 space-y-12">
            {facilityGallery.map((group) => (
              <div key={group.title}>
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <h3 className="mt-1 text-[22px] md:text-[28px] leading-tight">{group.title}</h3>
                  </div>
                  {group.desc && <p className="max-w-[470px] text-[13px] leading-[1.55] text-slate-500">{group.desc}</p>}
                </div>
                <div className="mt-5 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {group.photos.map(([file, alt, caption, fit]) => (
                    <figure key={file} className="overflow-hidden rounded-[18px] bg-[#F6F8FB] border border-slate-200 group shadow-[0_8px_20px_rgba(15,37,64,0.04)]">
                      <div className="overflow-hidden">
                        <img src={facilityPhoto(file)} alt={alt} className={`w-full aspect-[4/3] ${fit === "contain" ? "object-contain" : "object-cover"} object-center group-hover:scale-[1.025] transition-transform duration-700`} />
                      </div>
                      <figcaption className="px-3.5 py-3 flex items-center justify-between gap-3">
                        <span className="text-[11.5px] font-semibold text-[#0F2540]/75 leading-snug">{caption}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0E9F8F] shrink-0" />
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="bg-white border-y border-slate-200 py-16 md:py-24 w-full overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="max-w-[760px]">
            <div className="text-[11px] font-bold tracking-[0.18em] text-[#0E9F8F]">OUR APPROACH</div>
            <h2 className="mt-3 text-[26px] md:text-[36px] leading-[1.1]">Testing is not simply about generating numbers — it is about generating confidence.</h2>
            <p className="mt-4 text-[14.5px] text-slate-500 leading-[1.6]">We maintain careful attention to accuracy, traceability, and consistency across every sample lifecycle.</p>
          </div>

          <div className="mt-10 relative">
            <div className="hidden md:block absolute top-[32px] left-[60px] right-[60px] h-[2px] bg-gradient-to-r from-[#0F2540]/10 via-[#0E9F8F]/30 to-[#0F2540]/10 max-w-full" />
            <div className="grid md:grid-cols-5 gap-4">
              {[
                { n: "01", t: "Receiving & Identification", d: "Chain of custody, sample coding, LIMS entry", icon: Layers },
                { n: "02", t: "Testing", d: "Chemical & Microbiological per SOPs", icon: Beaker },
                { n: "03", t: "Analysis", d: "Instrumental analysis & cross-checks", icon: Microscope },
                { n: "04", t: "Quality Review", d: "Technical manager review & QA", icon: FileCheck },
                { n: "05", t: "Reporting & Certification", d: "NABL-endorsed test reports", icon: Award },
              ].map((s) => (
                <div key={s.n} className="relative bg-[#F6F8FB] border border-slate-200 rounded-[20px] px-5 py-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F2540] border border-[#0F2540] shadow-sm grid place-items-center relative z-10">
                    <s.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="mt-4 text-[11px] font-bold tracking-wide text-[#0E9F8F]">{s.n}</div>
                  <div className="mt-1 text-[14px] font-semibold leading-tight">{s.t}</div>
                  <div className="mt-2 text-[12px] leading-[1.5] text-slate-500">{s.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold tracking-[0.18em] text-[#0E9F8F]">TESTING SCOPE</div>
            <h2 className="mt-3 text-[30px] md:text-[42px] leading-[0.95]">Comprehensive Testing Scope</h2>
          </div>
          <p className="max-w-[440px] text-[14px] leading-[1.6] text-slate-500">NABL-accredited parameters for water, milk, rice, feed, soil, edible oils and food & spices — aligned to IS, APHA, FSSAI and export requirements.</p>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {[
            {
              title: "Water & Waste Water",
              subtitle: "Packaged Water IS 14543, Drinking Water IS 10500, Waste Water APHA",
              img: facilityPhoto("54-water-analysis-service.webp"),
              tags: ["pH, TDS, Hardness", "Microbiology", "Heavy Metals"],
              icon: Droplet,
            },
            {
              title: "Milk & Dairy",
              subtitle: "Fat, SNF, Protein, Adulterants, Microbial Load — FSSAI compliance",
              img: facilityPhoto("55-milk-testing-laboratory.webp"),
              tags: ["Milk Fat & SNF", "Adulteration Panel", "Total Plate Count"],
              icon: Beaker,
            },
            {
              title: "Rice Quality",
              subtitle: "Chemical Analysis - Moisture, Protein, Amylose, Pesticide Residues, Aflatoxin",
              img: facilityPhoto("33-precision-balance.webp"),
              tags: ["Moisture & Protein", "Pesticide Residues", "Aflatoxin B1/B2/G1/G2"],
              icon: Wheat,
            },
            {
              title: "Animal Feed - Poultry & Aqua",
              subtitle: "Moisture, Crude Protein, Crude Fat, Ash — BIS & industry specs",
              img: facilityPhoto("53-animal-feed-raw-materials.webp"),
              tags: ["Crude Protein", "Crude Fat & Fibre", "Calcium & Phosphorus"],
              icon: Fish,
            },
            {
              title: "Soil",
              subtitle: "Physicochemical and contamination analysis for agricultural and environmental soil",
              img: facilityPhoto("49-soil-testing-laboratory.webp"),
              imgPosition: "center bottom",
              contentPosition: "bottom-2",
              tags: ["pH & Conductivity", "Organic Matter", "Heavy Metals", "Chlorides & Sulphates", "N,P,K"],
              icon: Layers,
            },
            {
              title: "Edible Oils",
              subtitle: "Quality and adulteration testing for refined, cold-pressed and cooking oils",
              img: facilityPhoto("52-edible-oil-pouring.webp"),
              contentPosition: "bottom-2",
              tags: ["FFA & Peroxide Value", "Iodine Value", "Adulteration"],
              icon: FlaskConical,
            },
            {
              title: "Food & Spices",
              subtitle: "Chemical and microbiological testing for food ingredients and spice products",
              img: facilityPhoto("60-food-spices-testing.webp"),
              imgPosition: "center calc(100% - 24px)",
              tags: ["Moisture & Ash", "Microbiology", "Contaminants"],
              icon: Wheat,
            },
          ].map((c) => (
            <div key={c.title} className="group bg-white rounded-[24px] border border-slate-200 overflow-hidden shadow-[0_8px_24px_rgba(15,37,64,0.05)] hover:shadow-[0_16px_40px_rgba(15,37,64,0.10)] transition-shadow w-full">
              <div className="relative h-[220px] overflow-hidden">
                <img src={c.img} alt={c.title} style={{ objectPosition: c.imgPosition || "center" }} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2540]/70 via-[#0F2540]/10 to-transparent" />
                <div className="absolute top-4 left-4 bg-white rounded-full px-3 py-1.5 flex items-center gap-2 text-[11px] font-bold shadow">
                  <c.icon className="w-3.5 h-3.5" /> {c.title.toUpperCase()}
                </div>
                <div className={`absolute ${c.contentPosition || "bottom-4"} left-4 right-4`}>
                  <h3 className="text-white text-[20px] font-semibold leading-tight">{c.title}</h3>
                  <p className="text-white/70 text-[12px] mt-1 leading-[1.5]">{c.subtitle}</p>
                </div>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="text-[11px] px-3 py-1.5 rounded-full bg-[#F6F8FB] border border-slate-200 font-medium text-[#0F2540]/70">{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-4">
          <div className="rounded-[20px] bg-[#0F2540] text-white p-6 flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 grid place-items-center shrink-0"><Microscope className="w-5 h-5" /></div>
            <div>
              <div className="font-semibold text-[14px]">Microbiology Testing</div>
              <div className="text-[12.5px] text-white/60 mt-1 leading-[1.5]">Total Coliforms, E. coli, Yeast & Mould, Salmonella, APC as per IS / APHA / FSSAI methods. Sterile environment, autoclaved media, incubated validation.</div>
            </div>
          </div>
          <div className="rounded-[20px] bg-white border border-slate-200 p-6 flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#0E9F8F]/10 grid place-items-center shrink-0"><FlaskConical className="w-5 h-5 text-[#0E9F8F]" /></div>
            <div>
              <div className="font-semibold text-[14px] text-[#0F2540]">Chemical Testing</div>
              <div className="text-[12.5px] text-slate-500 mt-1 leading-[1.5]">Rice chemistry, proximate analysis, adulterants screening, preservatives, pesticide residues by GC, minerals by AAS — calibrated traceability.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section id="accreditation" className="bg-[#0F2540] text-white py-16 md:py-24 relative overflow-hidden w-full">
        <div className="pointer-events-none absolute top-0 right-0 w-[320px] h-[320px] rounded-full bg-[#0E9F8F]/20 blur-[60px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-[320px] h-[320px] rounded-full bg-white/[0.04] blur-[50px]" />
        <div className="relative max-w-[1280px] mx-auto px-5 md:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0E9F8F]" /> NABL ACCREDITED • ISO/IEC 17025:2017
            </div>
            <h2 className="mt-6 text-[28px] md:text-[38px] leading-[1.05]">Internationally Recognised Competence for Testing Laboratories</h2>
            <p className="mt-4 text-[14.5px] leading-[1.7] text-white/60">ISO/IEC 17025:2017 specifies the general requirements for the competence to carry out tests and calibrations. NABL accreditation demonstrates technical competence and impartiality — giving your customers and regulators confidence.</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                "Management system & impartiality",
                "Validated methods & equipment calibration",
                "Competent personnel & environment control",
                "Traceability, uncertainty & quality assurance",
              ].map((t) => (
                <div key={t} className="flex gap-2 text-[12.5px] text-white/80"><Check className="w-4 h-4 text-[#0E9F8F] shrink-0 mt-0.5" />{t}</div>
              ))}
            </div>
          </div>
          <div className="bg-white text-[#0F2540] rounded-[24px] p-6 md:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-bold tracking-[0.18em] text-[#0E9F8F]">WHAT IT MEANS FOR YOU</div>
              <div className="w-8 h-8 rounded-full bg-[#0F2540] text-white grid place-items-center text-[12px] font-bold">✓</div>
            </div>
            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <img src={reviewFacilityImg} alt="Technician completing documented technical review in the laboratory" className="w-full h-[180px] object-cover" />
            </div>
            <div className="mt-6 grid gap-5">
              {[
                { k: "Accepted Reports", v: "NABL-endorsed test reports accepted by FSSAI, BIS, APEDA and export bodies." },
                { k: "Regulatory Compliance", v: "Meet IS 10500, IS 14543, FSSAI and customer-specific specifications." },
                { k: "Reduced Risk", v: "Accurate data prevents product recalls, export rejections and brand risk." },
              ].map((i) => (
                <div key={i.k} className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F6F8FB] border grid place-items-center shrink-0"><Award className="w-5 h-5" /></div>
                  <div>
                    <div className="text-[13.5px] font-semibold">{i.k}</div>
                    <div className="text-[12.5px] text-slate-500 leading-[1.5] mt-1">{i.v}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 rounded-2xl bg-[#F6F8FB] border flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0F2540] text-white grid place-items-center text-[10px] font-bold">NABL</div>
              <div className="text-[11px] leading-[1.4] text-slate-600"><b className="text-[#0F2540]">Certificate No. TC-XXXX</b> • Valid • Scope includes Chemical & Biological testing • Vijayawada facility</div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24 overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between gap-4">
          <h2 className="text-[28px] md:text-[40px] leading-[0.95] max-w-[420px]">Clients & Industries Served Across Andhra Pradesh</h2>
          <p className="max-w-[360px] text-[14px] text-slate-500 leading-[1.6]">From Vijayawada's bottling plants to Krishna district rice mills and coastal aqua feed units — we serve the backbone of AP's food economy.</p>
        </div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {[
            ["Manufacturing", "QA/QC compliance, raw material checks"],
            ["Food & Agriculture", "FSSAI, APEDA export testing"],
            ["Dairy Industry", "Milk, curd, ghee, paneer"],
            ["Poultry Farms", "Feed & water quality, farm audit"],
            ["Aquaculture", "Aqua feed, pond water, shrimp testing"],
            ["Water Plants & Bottling", "IS 14543 / 10500 full panel"],
            ["Rice Mills & Exporters", "Rice chemical & residue panel"],
            ["Environmental & R&D", "Agencies, Colleges, Research labs"],
          ].map(([title, desc]) => (
            <div key={title} className="bg-white rounded-[18px] border border-slate-200 p-5 hover:border-[#0E9F8F]/30 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-[#F6F8FB] border grid place-items-center"><Layers className="w-4 h-4 text-[#0F2540]" /></div>
              <div className="mt-4 text-[13.5px] font-semibold leading-tight">{title}</div>
              <div className="mt-1.5 text-[11.5px] text-slate-500 leading-[1.4]">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section className="bg-white border-y border-slate-200 py-16 md:py-20 w-full overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="max-w-[720px] mx-auto text-center">
            <div className="text-[11px] font-bold tracking-[0.18em] text-[#0E9F8F]">WHY CHOOSE BIOWE CENTRA</div>
            <h2 className="mt-3 text-[28px] md:text-[38px] leading-[1.05]">Accuracy, Speed & Compliance — in one trusted partner</h2>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              { icon: ShieldCheck, title: "Accuracy & Reliability", desc: "NABL-accredited methods, calibrated instruments (HPLC, GC, AAS), inter-lab comparisons, and documented uncertainty for defensible results." },
              { icon: Clock, title: "Fast Turnaround & Traceability", desc: "LIMS-driven workflow, barcode sample ID, automated reporting. 99.2% on-time reports with full audit trail from receipt to certificate." },
              { icon: FileCheck, title: "Regulatory Compliance Support", desc: "We guide you through IS 10500, IS 14543, FSSAI and APEDA requirements — helping you pass inspections and export clearances without retesting." },
            ].map((f) => (
              <div key={f.title} className="rounded-[22px] bg-[#F6F8FB] border border-slate-200 p-7">
                <div className="w-11 h-11 rounded-2xl bg-[#0F2540] text-white grid place-items-center"><f.icon className="w-5 h-5" /></div>
                <div className="mt-5 text-[16px] font-semibold">{f.title}</div>
                <div className="mt-2.5 text-[13px] leading-[1.6] text-slate-500">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-[1280px] mx-auto px-5 md:px-8 py-16 md:py-24 overflow-hidden">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6 md:gap-8">
          <div className="bg-white rounded-[24px] border border-slate-200 overflow-hidden">
            <div className="h-[220px] bg-[#0F2540] relative grid place-items-end overflow-hidden">
              <img src={teamContactImg} alt="BIOWE Centra laboratory facility exterior" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2540]/85 via-[#0F2540]/20 to-transparent" />
              <div className="relative w-full text-left text-white p-5">
                <div className="flex items-center gap-2 font-semibold"><MapPin className="w-4 h-4 text-[#0E9F8F]" /> Vijayawada, Andhra Pradesh</div>
                <div className="text-[12px] text-white/70 mt-1">Laboratory & pilot-scale facility • Krishna District</div>
              </div>
            </div>
            <div className="p-6">
              <div className="text-[13px] font-semibold">BIOWE Centra — NABL Accredited Lab</div>
              <div className="mt-3 space-y-3 text-[13px] text-slate-600">
                <div className="flex gap-2.5"><MapPin className="w-4 h-4 shrink-0 mt-0.5" /> <span>#18-331, Beside V-trans, JRD Tata Industrial Estate, 7th Lane, Auto Nagar - Vijayawada, Andhra Pradesh, India - 520007</span></div>
                <div className="flex gap-2.5"><Phone className="w-4 h-4 shrink-0 mt-0.5" /> +919505751555, +919640901555</div>
                <div className="flex gap-2.5"><Mail className="w-4 h-4 shrink-0 mt-0.5" /> laboratory@bioweworld.com</div>
                <div className="flex gap-2.5"><Globe className="w-4 h-4 shrink-0 mt-0.5" /> www.biowelabs.com</div>
              </div>
              <div className="mt-5 flex gap-2">
                <div className="text-[11px] px-3 py-1.5 rounded-full bg-[#F6F8FB] border">Mon - Sat: 9AM - 6PM</div>
                <div className="text-[11px] px-3 py-1.5 rounded-full bg-[#0E9F8F]/10 text-[#0E9F8F] font-semibold">Sample Pickup Available</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[24px] border border-slate-200 p-6 md:p-8 shadow-[0_12px_32px_rgba(15,37,64,0.06)]">
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-semibold">Schedule Your Testing</h3>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-[#0F2540] text-white font-semibold">24H RESPONSE</span>
            </div>
            <p className="mt-2 text-[13px] text-slate-500">Fill details — our QA team will confirm method, TAT & pricing within 24 hours.</p>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-semibold tracking-wide text-slate-500">YOUR NAME</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="mt-1.5 w-full h-11 rounded-xl border border-slate-200 px-4 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#0E9F8F]/20 focus:border-[#0E9F8F]" placeholder="Dr. Ramesh Kumar" />
                </div>
                <div>
                  <label className="text-[11px] font-semibold tracking-wide text-slate-500">COMPANY / MILL / FARM</label>
                  <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-1.5 w-full h-11 rounded-xl border border-slate-200 px-4 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#0E9F8F]/20 focus:border-[#0E9F8F]" placeholder="Sri Lakshmi Rice Mill" />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold tracking-wide text-slate-500">PLACE</label>
                <input value={form.place} onChange={(e) => setForm({ ...form, place: e.target.value })} className="mt-1.5 w-full h-11 rounded-xl border border-slate-200 px-4 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#0E9F8F]/20 focus:border-[#0E9F8F]" placeholder="Vijayawada" />
              </div>

              <div>
                <label className="text-[11px] font-semibold tracking-wide text-slate-500">SAMPLE TYPE</label>
                <div className="mt-1.5 grid grid-cols-2 md:grid-cols-4 gap-2">
                  {["Water", "Milk", "Rice", "Animal Feed", "Soil", "Edible Oils", "Food & Spices", "Others"].map((s) => (
                    s === "Milk" ? (
                      <div key={s} className={`h-10 rounded-full border transition-colors flex items-stretch overflow-hidden ${form.sample === s ? "bg-[#0F2540] text-white border-[#0F2540]" : "bg-[#F6F8FB] border-slate-200 text-slate-600 hover:bg-white"}`}>
                        <button type="button" onClick={() => {
                          setForm({ ...form, sample: s });
                          setWaterOpen(false);
                          setFeedOpen(false);
                          setOtherOpen(false);
                        }} className="flex-1 px-2 text-[12px] font-medium flex items-center justify-center">
                          Milk
                        </button>
                        <select aria-label="Milk quantity" value={form.milkQuantity} onChange={(e) => { setForm({ ...form, sample: "Milk", milkQuantity: e.target.value }); setWaterOpen(false); setFeedOpen(false); setOtherOpen(false); }} className={`w-[54px] px-1 text-[12px] border-l focus:outline-none ${form.sample === s ? "bg-[#0F2540] text-white border-white/20" : "bg-white text-slate-600 border-slate-200"}`}>
                          {<option value="" disabled hidden>Qty</option>}{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
                          <option value="other">Others</option>
                        </select>
                      </div>
                    ) : s === "Rice" ? (
                      <div key={s} className={`h-10 rounded-full border transition-colors flex items-stretch overflow-hidden ${form.sample === s ? "bg-[#0F2540] text-white border-[#0F2540]" : "bg-[#F6F8FB] border-slate-200 text-slate-600 hover:bg-white"}`}>
                        <button type="button" onClick={() => {
                          setForm({ ...form, sample: s });
                          setWaterOpen(false);
                          setFeedOpen(false);
                          setOtherOpen(false);
                        }} className="flex-1 px-2 text-[12px] font-medium flex items-center justify-center">
                          Rice
                        </button>
                        <select aria-label="Rice quantity" value={form.riceQuantity} onChange={(e) => { setForm({ ...form, sample: "Rice", riceQuantity: e.target.value }); setWaterOpen(false); setFeedOpen(false); setOtherOpen(false); }} className={`w-[54px] px-1 text-[12px] border-l focus:outline-none ${form.sample === s ? "bg-[#0F2540] text-white border-white/20" : "bg-white text-slate-600 border-slate-200"}`}>
                          {<option value="" disabled hidden>Qty</option>}{Array.from({ length: 20 }, (_, i) => i + 1).map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
                          <option value="other">Others</option>
                        </select>
                      </div>
                    ) : s === "Soil" || s === "Edible Oils" || s === "Food & Spices" ? (
                      <div key={s} className={`h-10 rounded-full border transition-colors flex items-stretch overflow-hidden ${form.sample === s ? "bg-[#0F2540] text-white border-[#0F2540]" : "bg-[#F6F8FB] border-slate-200 text-slate-600 hover:bg-white"}`}>
                        <button type="button" onClick={() => {
                          setForm({ ...form, sample: s });
                          setWaterOpen(false);
                          setFeedOpen(false);
                          setOtherOpen(false);
                        }} className="flex-1 px-1 text-[11px] leading-[1.15] font-medium flex items-center justify-center">
                          {s === "Food & Spices" ? <span>Food &<br />Spices</span> : s}
                        </button>
                        <select aria-label={`${s} quantity`} value={s === "Soil" ? form.soilQuantity : s === "Edible Oils" ? form.edibleOilsQuantity : form.foodSpicesQuantity} onChange={(e) => { const quantityKey = s === "Soil" ? "soilQuantity" : s === "Edible Oils" ? "edibleOilsQuantity" : "foodSpicesQuantity"; setForm({ ...form, sample: s, [quantityKey]: e.target.value }); setWaterOpen(false); setFeedOpen(false); setOtherOpen(false); }} className={`w-[44px] shrink-0 px-0.5 text-[11px] border-l focus:outline-none ${form.sample === s ? "bg-[#0F2540] text-white border-white/20" : "bg-white text-slate-600 border-slate-200"}`}>
                          {<option value="" disabled hidden>Qty</option>}{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
                          <option value="other">Others</option>
                        </select>
                      </div>
                    ) : (
                      <button key={s} type="button" aria-expanded={s === "Water" ? waterOpen : s === "Animal Feed" ? feedOpen : s === "Others" ? otherOpen : undefined} aria-controls={s === "Water" ? "water-type-options" : s === "Animal Feed" ? "feed-type-options" : s === "Others" ? "other-sample-input" : undefined} onClick={() => {
                        setForm({ ...form, sample: s });
                        setWaterOpen(s === "Water" ? !waterOpen : false);
                        setFeedOpen(s === "Animal Feed" ? !feedOpen : false);
                        setOtherOpen(s === "Others" ? !otherOpen : false);
                      }} className={`h-10 rounded-full border text-[12px] font-medium transition-colors flex items-center justify-center gap-1 ${form.sample === s ? "bg-[#0F2540] text-white border-[#0F2540]" : "bg-[#F6F8FB] border-slate-200 text-slate-600 hover:bg-white"}`}>
                        <span>{s}</span>
                        {(s === "Water" || s === "Animal Feed" || s === "Others") && <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    )
                  ))}
                </div>
                {form.sample === "Water" && waterOpen && (
                  <div id="water-type-options" className="mt-2 rounded-2xl border border-slate-200 bg-white p-2 grid gap-1.5">
                    {["Packaged Drinking Water", "Ground Water", "Surface Water", "Waste Water", "Water for Processing Industries"].map((waterType) => (
                      <div key={waterType} className="flex items-center gap-2">
                        <button type="button" aria-pressed={form.waterType === waterType} onClick={() => setForm({ ...form, waterType })} className={`flex-1 text-left px-4 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${form.waterType === waterType ? "bg-[#0F2540] text-white" : "bg-[#F6F8FB] text-slate-600 hover:bg-slate-100"}`}>
                          {waterType}
                        </button>
                        <select aria-label={`${waterType} quantity`} value={waterQuantities[waterType]} onChange={(e) => setWaterQuantities({ ...waterQuantities, [waterType]: e.target.value === "other" ? "other" : Number(e.target.value) })} className="w-[68px] h-10 rounded-xl border border-slate-200 bg-white px-2 text-[13px] text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#0E9F8F]/20 focus:border-[#0E9F8F]">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
                          <option value="other">Others</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )}
                {form.sample === "Others" && otherOpen && (
                  <div id="other-sample-input" className="mt-2 rounded-2xl border border-slate-200 bg-white p-2">
                    <input value={form.otherSample} onChange={(e) => setForm({ ...form, otherSample: e.target.value })} className="w-full h-11 rounded-xl border border-slate-200 px-4 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#0E9F8F]/20 focus:border-[#0E9F8F]" placeholder="Type other sample type" />
                  </div>
                )}
                {form.sample === "Animal Feed" && feedOpen && (
                  <div id="feed-type-options" className="mt-2 rounded-2xl border border-slate-200 bg-white p-2 grid gap-1.5">
                    {["Poultry", "Fish", "Shrimp"].map((feedType) => (
                      <div key={feedType} className="flex items-center gap-2">
                        <button type="button" aria-pressed={form.feedType === feedType} onClick={() => setForm({ ...form, feedType })} className={`flex-1 text-left px-4 py-2.5 rounded-xl text-[13px] font-medium transition-colors ${form.feedType === feedType ? "bg-[#0F2540] text-white" : "bg-[#F6F8FB] text-slate-600 hover:bg-slate-100"}`}>
                          {feedType}
                        </button>
                        <select aria-label={`${feedType} quantity`} value={feedQuantities[feedType]} onChange={(e) => setFeedQuantities({ ...feedQuantities, [feedType]: e.target.value === "other" ? "other" : Number(e.target.value) })} className="w-[68px] h-10 rounded-xl border border-slate-200 bg-white px-2 text-[13px] text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#0E9F8F]/20 focus:border-[#0E9F8F]">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
                          <option value="other">Others</option>
                        </select>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="text-[11px] font-semibold tracking-wide text-slate-500">TEST REQUIREMENTS / MESSAGE</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} className="mt-1.5 w-full rounded-xl border border-slate-200 p-4 text-[14px] focus:outline-none focus:ring-2 focus:ring-[#0E9F8F]/20 focus:border-[#0E9F8F] resize-none" placeholder="Eg: Need IS 10500 full drinking water test + microbiology for 3 borewell samples. Need report for panchayat submission." />
              </div>

              <button type="submit" className="h-12 rounded-full bg-[#0E9F8F] text-white font-semibold text-[14px] hover:bg-[#0c8a7c] transition-colors">
                Submit Request — Get Quote in 24h
              </button>
              <div className="text-[11px] text-slate-400 text-center">By submitting, you agree to our quality policy & sample handling SOPs. No spam.</div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0F2540] text-white/70 border-t border-white/10 w-full overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <img src={bioweLogo} alt="BIOWE LABS" className="h-7 md:h-8 w-auto" />
            <div>
              <div className="text-white font-semibold text-[13px] tracking-wide">BIOWE CENTRA © 2026 • NABL Accredited • Vijayawada, Andhra Pradesh</div>
              <div className="text-[11px] mt-0.5">ISO/IEC 17025:2017 • Chemical & Biological Testing • Traceable • Impartial • Confidential</div>
            </div>
          </div>
          <div className="text-[11px] flex gap-4">
            <span>Precision in Every Test.</span>
            <span className="text-white">Integrity in Every Result.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
