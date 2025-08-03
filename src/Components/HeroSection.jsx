import React, { useState, useEffect, useRef } from "react";
import CountUp from "react-countup";
import { motion, AnimatePresence } from "framer-motion";
import Tilt from "react-parallax-tilt";
import {
  FaCode, FaPaintBrush, FaCogs, FaPenFancy,
  FaMapMarkerAlt, FaRegListAlt, FaTools, FaUserClock
} from "react-icons/fa";


// Assets
import MainBg from "../assets/Mainbg.png";
import ItconsultingImg from "../assets/Itconsulting.png";
import CEOImg from "../assets/ceo.png";
import CTOImg from "../assets/cto.png";
import COOImg from "../assets/coo.png";

// Clients
import astrolite from "../assets/astrolite.png";
import conduent from "../assets/conduent.png";
import ultratech from "../assets/ultratech.png";
import capgemini from "../assets/capgemini.png";
import cognizant from "../assets/cognizant.png";
import accenture from "../assets/accenture.png";
import tcs from "../assets/tcs.png";

// Core values icons
import missionIcon from "../assets/mission.png";
import visionIcon from "../assets/vision.png";
import goalsIcon from "../assets/goals.png";
import policyIcon from "../assets/policy.png";
import valuesIcon from "../assets/values.png";

// Technology cards
import AIImg from "../assets/AI.png";
import MIImg from "../assets/MI.png";
import CyberImg from "../assets/cybersecurity.png";
import UIImg from "../assets/UI.png";
import IoTImg from "../assets/IOT.png";
import DevOpsImg from "../assets/Devops.png";
import CloudImg from "../assets/cloudcomputing.png";
import TechImg from "../assets/Technology.png";

// Counters
import ProjectImg from "../assets/project.png";
import ClientsImg from "../assets/clients.png";
import RetentionImg from "../assets/retention.png";
import ExperienceImg from "../assets/experience.png";
import bannerImg from "../assets/Banner.png"; 
import { FaLightbulb, FaSeedling, FaHandshake, FaGavel, FaUsers } from "react-icons/fa";
import { GiArchiveResearch, GiWorld } from "react-icons/gi";
import { MdVerifiedUser, MdPublic } from "react-icons/md";
import { PiUserFocusDuotone } from "react-icons/pi";
import { SiApachespark } from "react-icons/si";



export default function HeroSection() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const handleSubmit = (e) => {
  e.preventDefault();
  setShowApplyModal(false);  // Close the form modal
  setShowSuccessModal(true); // Show the success popup
  e.target.reset();          // Clear the form

  // Auto-close success modal after 3 seconds
  setTimeout(() => {
    setShowSuccessModal(false);
  }, 3000);
};

  const useActiveSection = (sectionIds) => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "0px",
      threshold: 0.6,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, options);

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) observer.unobserve(section);
      });
    };
  }, [sectionIds]);

  return activeSection;
};
const sectionIds = ["home", "about", "services", "testimonials", "careers", "contact"];
const Section = useActiveSection(sectionIds);

  const Submit = (e) => {
    e.preventDefault();
    console.log("Application Submitted:", formData);
    setShowApplyModal(false);
    alert("Application submitted successfully!");
  };

  const jobRef = useRef(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showReadModal, setShowReadModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  resume: null,
});

const [errors, setErrors] = useState({});

  const scrollToJobs = () => {
    jobRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleReadMore = (job) => {
    setSelectedJob(job);
    setShowReadModal(true);
  };
  

const handleFormChange = (e) => {
  const { name, value, files, type } = e.target;
  let error = "";

  if (type === "file") {
    const file = files[0];
    if (file) {
      const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "application/msword"];
      const maxSizeMB = 5;
      if (!allowedTypes.includes(file.type)) {
        error = "Only PDF, JPG, PNG or DOC files are allowed";
      } else if (file.size > maxSizeMB * 1024 * 1024) {
        error = "File size must be less than 5MB";
      }
    }
    setFormData((prev) => ({
      ...prev,
      [name]: file,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
    return;
  }

  // Validate each field
  if (name === "name") {
    if (!/^[A-Za-z\s]{1,30}$/.test(value)) {
      error = "Only letters up to 30 characters allowed";
    }
  } else if (name === "email") {
    if (!/^[a-zA-Z0-9._%+-]+@(gmail|yahoo)\.com$/.test(value)) {
      error = "Only @gmail.com or @yahoo.com emails allowed";
    }
  } else if (name === "phone") {
    if (!/^\d{10}$/.test(value)) {
      error = "Phone number must be 10 digits";
    }
  }

  setFormData((prev) => ({
    ...prev,
    [name]: value,
  }));

  setErrors((prev) => ({
    ...prev,
    [name]: error,
  }));
};

  const [slide, setSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [, setCountersDone] = useState(false);
  const [showAllTech, setShowAllTech] = useState(false);

  const banners = [
    { title: "Empowering Innovation with Stargate", subtitle: "Cloud • AI • Cybersecurity • Consulting" },
    { title: "Trusted IT Partner Since 2015", subtitle: "Delivering Enterprise Transformation" },
    { title: "Quantum-Secure Infrastructure", subtitle: "Next-gen cryptography, today." },
    { title: "Cloud Modernization at Scale", subtitle: "Multi-cloud, DevOps, analytics." },
    { title: "AI-Powered Business Intelligence", subtitle: "Insightful dashboards, decisions." }
  ];

  const techCards = [
    { img: AIImg, title: "Artificial Intelligence" },
    { img: MIImg, title: "Machine Learning" },
    { img: CyberImg, title: "Cyber Security" },
    { img: UIImg, title: "UI/UX Design" },
    { img: IoTImg, title: "Internet of Things" },
    { img: DevOpsImg, title: "DevOps" },
    { img: CloudImg, title: "Cloud Computing" },
    { img: TechImg, title: "Information Technology" }
  ];

  const clients = [astrolite, conduent, ultratech, capgemini, cognizant, accenture, tcs];

  const founders = [
    { name: "Aditi Sharma", role: "CEO & Co-Founder", img: CEOImg, desc: "Visionary leader with 15+ years in AI and business transformation." },
    { name: "Rajeev Menon", role: "CTO & Co-Founder", img: CTOImg, desc: "Quantum computing expert and secure infrastructure architect." },
    { name: "Karan Patel", role: "COO", img: COOImg, desc: "Operations mastermind scaling Stargate across 7+ countries." }
  ];
  const events = [
  { year: "2015", text: "Conceptualized Stargate in a Bangalore co-working hub.", icon: <FaLightbulb /> },
  { year: "2016", text: "Secured seed funding and built first AI prototype.", icon: <FaSeedling /> },
  { year: "2017", text: "Partnered with global cybersecurity firms.", icon: <FaHandshake /> },
  { year: "2018", text: "Won government contract for digital infra.", icon: <FaGavel /> },
  { year: "2019", text: "Reached 100+ enterprise clients.", icon: <FaUsers /> },
  { year: "2020", text: "Launched quantum security research unit.", icon: <GiArchiveResearch /> },
  { year: "2021", text: "Expanded to 5 global offices including Dubai, London.", icon: <GiWorld /> },
  { year: "2022", text: "ISO & SOC2 certification achieved.", icon: <MdVerifiedUser /> },
  { year: "2023", text: "Recognized as Global Tech Pioneer by UN Council.", icon: <MdPublic /> },
  { year: "2024", text: "Crossed 1M users for Stargate AI Platform.", icon: <PiUserFocusDuotone /> },
  { year: "2025", text: "Moon Base Alpha HQ inaugurated.", icon: <SiApachespark /> },
];


  const jobs = [
  {
    title: "SOFTWARE ENGINEER",
    location: "Hyderabad",
    desc: "Develop scalable web applications.",
    experience: "2-5 years",
    skills: "Javascript, React.js, Node.js",
    icon: <FaCode color="#00bfa5" size={22} />,
    details: {
      eligibility: "Bachelor’s degree in CS or equivalent. Strong JavaScript & React knowledge.",
      roles: "Write clean, testable code. Collaborate with backend team. Participate in agile rituals.",
      salary: "₹12-18 LPA based on experience.",
    },
  },
  {
    title: "UI/UX DESIGNER",
    location: "Bangalore",
    desc: "Design engaging user interfaces.",
    experience: "1-3 years",
    skills: "Wireframing, Prototyping, HCD",
    icon: <FaPaintBrush color="#00bfa5" size={22} />,
    details: {
      eligibility: "Design degree or equivalent experience. Proficiency in Figma/Sketch.",
      roles: "Create wireframes, prototypes. Work with frontend devs. User research.",
      salary: "₹8-14 LPA based on portfolio.",
    },
  },
  {
    title: "DEVOPS ENGINEER",
    location: "Chennai",
    desc: "Maintain CI/CD pipelines.",
    experience: "6 months - 2 years",
    skills: "Cloud, AWS, Azure",
    icon: <FaCogs color="#00bfa5" size={22} />,
    details: {
      eligibility: "Experience with AWS, Jenkins, Docker. Scripting knowledge required.",
      roles: "Setup and manage CI/CD. Ensure infra uptime. Log monitoring.",
      salary: "₹10-16 LPA depending on skills.",
    },
  },
  {
    title: "TECHNICAL WRITER",
    location: "Pune",
    desc: "Create documentation.",
    experience: "Fresher - 1 year experience",
    skills: "MS Word, Google Docs, Excellent written English",
    icon: <FaPenFancy color="#00bfa5" size={22} />,
    details: {
      eligibility: "Good communication and writing skills. Tech background preferred.",
      roles: "Write manuals, API docs. Edit existing material. Collaborate with devs.",
      salary: "₹6-10 LPA based on experience.",
    },
  },
];


  const nextSlide = () => {
    setDirection(1);
    setSlide((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setSlide((prev) => (prev - 1 + banners.length) % banners.length);
  };

  useEffect(() => {
    const autoSlide = setInterval(nextSlide, 6000);
    return () => clearInterval(autoSlide);
  }, 
);

  useEffect(() => {
    const el = document.getElementById("stats");
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setCountersDone(true);
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            className="hero-slide"
            style={{ backgroundImage: `url(${MainBg})` }}
            initial={{ opacity: 0, x: 100 * direction }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 * direction }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-overlay">
              <h1>{banners[slide].title}</h1>
              <p>{banners[slide].subtitle}</p>
              <a href="#about" className="cta-btn">Learn More</a>
            </div>
          </motion.div>
        </AnimatePresence>
        <button className="nav-btn prev" onClick={prevSlide}>❮</button>
        <button className="nav-btn next" onClick={nextSlide}>❯</button>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section">
        <motion.h2 className="about-header" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>About Stargate</motion.h2>
        <div className="about-container">
          <div className="about-text">
            <ul>
              <li>Founded in 2015 by visionary engineers.</li>
              <li>450+ employees across 7 countries.</li>
              <li>Specialized in AI, cybersecurity, and cloud infra.</li>
              <li>ISO 9001 & SOC2 certified enterprise standards.</li>
              <li>Backed by research with ISRO, NASA, and more.</li>
              <li>Net-zero carbon goal by 2027.</li>
              <li>Quantum secure communication pioneers.</li>
              <li>10+ global patents in security & telemetry.</li>
              <li>Trusted across finance, aerospace & defense.</li>
              <li>Awarded ‘Tech Pioneer’ in 2023 globally.</li>
            </ul>
          </div>
          <div className="about-image">
            <div className="flip-card">
    <div className="flip-card-front">
      <img src={ItconsultingImg} alt="IT Consulting Front" />
    </div>
    <div className="flip-card-back">
      <img src={ItconsultingImg} alt="IT Consulting Back" />
    </div>
  </div>
</div>
</div>
        
      <section className="counter-section">
      <div className="counter-header">
        <h2>Our Achievements</h2>
        <div className="underline"></div>
      </div>

      <motion.div
        className="counter-grid"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.2 }}
      >
        {[
          { icon: ProjectImg, value: 150, label: "Projects" },
          { icon: ClientsImg, value: 40, label: "Clients" },
          { icon: RetentionImg, value: 98, label: "Retention (%)" },
          { icon: ExperienceImg, value: 12, label: "Years Experience" }
        ].map((c, i) => (
          <motion.div
            key={i}
            className={`counter-card card-${['blue', 'green', 'yellow', 'purple'][i]}`}
            variants={{
              hidden: { rotateY: 90, opacity: 0 },
              visible: { rotateY: 0, opacity: 1, transition: { duration: 0.6 } }
            }}
          >
            <img
              src={c.icon}
              className={`counter-icon ${
                c.label === "Projects"
                  ? "project-icon"
                  : c.label === "Clients"
                  ? "client-icon"
                  : ""
              }`}
              alt={c.label}
            />
            <div className="counter-text">
              <h2>
                <CountUp end={c.value} duration={2} enableScrollSpy scrollSpyOnce />+
              </h2>
              <p>{c.label}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>

        {/* CORE VALUES */}
        <motion.h2 className="about-header" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>Our Core Values</motion.h2>
        <div className="core-values">
          {[
            { icon: missionIcon, title: "Mission", desc: "To accelerate digital transformation through futuristic technologies and human-centered design. We believe in inclusive growth, speed, and security." },
            { icon: visionIcon, title: "Vision", desc: "To become the most trusted global IT innovator that drives value, resilience, and equity through sustainable tech." },
            { icon: goalsIcon, title: "Goals & Objectives", desc: "Achieve 100% customer satisfaction, carbon neutrality by 2027, lead quantum-ready security evolution, and boost industry-academia R&D." },
            { icon: policyIcon, title: "Policies", desc: "We adhere to ISO, SOC, GDPR & HIPAA standards. Our policies ensure data ethics, transparency, sustainability, and compliance across all verticals." },
            { icon: valuesIcon, title: "Core Values", desc: "Innovation, Integrity, Inclusion, Accountability, Sustainability, Agility, and Empathy guide our decision-making and partnerships." }
          ].map((item, i) => (
            <motion.div key={i} className="value-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <img src={item.icon} alt={item.title} className="value-icon" />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* JOURNEY & MILESTONES */}
      <section className="journey-section">
      <motion.h2
        className="journey-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Journey & Milestones
      </motion.h2>

      <div className="timeline-scroll">
        <div className="timeline-track">
          {events.map((event, i) => (
            <motion.div
              key={i}
              className="timeline-card"
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="card-icon">{event.icon}</div>
              <div className="card-text">
                <span className="card-year">{event.year}</span>
                <p>{event.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    
        {/* FOUNDERS */}
        <motion.h2 className="about-header" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}>Our Founders</motion.h2>
        <div className="founders">
          {founders.map((f, i) => (
            <motion.div key={i} className="founder-card" initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.2 }}>
              <img src={f.img} alt={f.name} />
              <p>{f.desc}</p>
              <h4>{f.name}</h4>
              <span>{f.role}</span>
            </motion.div>
          ))}
        </div>
        </section>

  {/* SERVICES */}
  <section id="services" className="services-section">
  <h2>Our Services</h2>
  <motion.div
    className="tech-grid"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
    {(showAllTech ? techCards : techCards.slice(0, 4)).map((t, i) => (
      <motion.div
        key={i}
        className="tech-card"
        initial={{ scale: 0.9, opacity: 0 }}
        whileHover={{ scale: 1.03 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ delay: i * 0.1 }}
      >
        <img src={t.img} alt={t.title} className="tech-icon" />
        <h3>{t.title}</h3>
        <p>
          {t.title === "Artificial Intelligence" &&
            `Our AI solutions include advanced neural networks, predictive analytics, anomaly detection, and natural language processing for real-time decision-making. We integrate ML models with enterprise systems to boost productivity, automate processes, and unlock new revenue streams.`}
          {t.title === "Machine Learning" &&
            `We design supervised, unsupervised, and reinforcement learning systems tailored to your data needs. Our models are trained on structured and unstructured data, achieving high accuracy in classification, regression, and clustering tasks.`}
          {t.title === "Cyber Security" &&
            `We implement zero-trust frameworks, real-time threat detection, SOC automation, and endpoint protection using AI-driven monitoring. Penetration testing, data loss prevention, and SIEM integrations are core to our services.`}
          {t.title === "UI/UX Design" &&
            `Stargate offers end-to-end product design with extensive user research, journey mapping, and wireframes. We deliver interactive prototypes and design systems, ensuring accessibility, responsiveness, and conversion optimization.`}
          {t.title === "Internet of Things" &&
            `We connect smart sensors and edge devices to cloud platforms for real-time telemetry, predictive maintenance, and automation. Our IoT solutions are used in manufacturing, logistics, and energy, with focus on secure firmware updates, efficient bandwidth usage, and dashboard-based control panels.`}
          {t.title === "DevOps" &&
            `We streamline software lifecycle with CI/CD automation, containerization (Docker, Kubernetes), and observability tooling. Our experts build infrastructure-as-code (IaC) solutions using Terraform and monitor performance via Grafana/Prometheus, enabling quick rollbacks and faster go-to-market.`}
          {t.title === "Cloud Computing" &&
            `We architect scalable and secure cloud platforms across AWS, Azure, and GCP. Services include lift-and-shift, serverless deployments, hybrid cloud strategy, disaster recovery, and FinOps consulting. Clients benefit from reduced costs, improved performance, and 99.99% uptime SLAs.`}
          {t.title === "Information Technology" &&
            `Stargate modernizes legacy systems with cutting-edge tech stacks. From ERP integration to custom APIs, we ensure high-availability, microservice adoption, and enterprise-wide automation. Our IT support covers helpdesk, infra upgrades, and NOC/SOC operations across geographies.`}
        </p>
      </motion.div>
    ))}
  </motion.div>

  <button className="show-more-btn" onClick={() => setShowAllTech(!showAllTech)}>
    {showAllTech ? "Show Less" : `Show More (${techCards.length - 4} more)`}
  </button>

  {/* Clients Carousel */}
<section className="client-logos-section">
  <div className="section-heading">
    <h2>Our Clients</h2>
    <div className="heading-line"></div>
  </div>

  <div className="clients-slider-wrapper">
    <div className="clients-slider-track">
      {clients.concat(clients).map((logo, i) => (
        <div key={i} className="client-slide" data-name={`Client ${i + 1}`}>
          <img src={logo} alt={`client-${i}`} className="client-logo" />
        </div>
      ))}
    </div>
  </div>
</section>

  {/* Testimonials */}
  <section id="testimonials" className="testimonials-section">
    <h2>Client Testimonials</h2>
    <div className="testimonials-grid">
      {[
        {
          img: "https://randomuser.me/api/portraits/men/11.jpg",
          text: "Stargate gave us a strategic edge with AI and DevOps transformation. Their execution speed and global delivery were unmatched. Thanks to them, our platform scaled to 3M+ users.",
          rating: 5,
          name: "Aarav M.",
          company: "Astrolite"
        },
        {
          img: "https://randomuser.me/api/portraits/women/22.jpg",
          text: "From legacy infra to a resilient cloud model, Stargate delivered faster than anticipated. They handled migration, downtime, and security flawlessly.",
          rating: 4.9,
          name: "Rhea D.",
          company: "Conduent"
        },
        {
          img: "https://randomuser.me/api/portraits/men/30.jpg",
          text: "Innovative thinking, fast iteration cycles, and deep domain expertise. Stargate built our telemetry platform from the ground up.",
          rating: 4.8,
          name: "Nikhil R.",
          company: "Ultratech"
        },
        {
          img: "https://randomuser.me/api/portraits/women/25.jpg",
          text: "Our partnership with Stargate on cybersecurity paid off massively. The zero-trust approach and automated patching saved us from multiple threats.",
          rating: 5,
          name: "Priya A.",
          company: "Accenture"
        }
      ].map((t, i) => (
        <motion.div key={i} className="testimonial-card" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.2 }}>
          <img src={t.img} alt={t.name} className="testimonial-img" />
          <p>{t.text}</p>
          <div className="rating" style={{ color: "#FFD700" }}>{"★".repeat(Math.round(t.rating))}</div>
          <h4>{t.name}</h4>
          <small>{t.company}</small>
        </motion.div>
      ))}
    </div>
  </section>
</section>

    {/* CAREERS */}
    <section id="careers" className="careers-section">
      <h2 className="section-title">Careers</h2>
      <div className="underline-short" />

      <div className="careers-banner">
        <div className="banner-text">
          <h2>We're Hiring</h2>
          <p>We're looking for passionate people to help us shape the future of technology.</p>
          <button className="join-team-btn" onClick={scrollToJobs}>
            Join Us
          </button>
        </div>
        <img src={bannerImg} alt="Careers Banner" className="banner-img" />
      </div>

      {/* Job Cards */}
      <motion.div
        className="jobs-vertical"
        ref={jobRef}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.2 } },
          hidden: {},
        }}
      >
        {jobs.map((job, idx) => (
          <motion.div
            key={idx}
            className="job-row"
            variants={{
              hidden: { opacity: 0, y: 50 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
          <div className="job-info">
            <div className="job-header">
               <h3>{job.title}</h3>
          </div>
          <p><FaRegListAlt /> {job.desc}</p>
          <p><FaTools /> <strong>Skills:</strong> {job.skills}</p>
          <p><FaUserClock /> <strong>Experience:</strong> {job.experience}</p>
          <span><FaMapMarkerAlt /> {job.location}</span>
          </div>

          <div className="job-buttons">
              <button className="apply-btn" onClick={() => handleApply(job)}>
                Apply
              </button>
              <button className="read-btn" onClick={() => handleReadMore(job)}>
                Read More
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Apply Modal */}
  {showApplyModal && (
  <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <h3>Apply for {selectedJob?.title}</h3>
      <form className="apply-form" onSubmit={handleSubmit} noValidate>
        <input
  type="text"
  name="name"
  placeholder="Full Name"
  value={formData.name}
  onChange={handleFormChange}
  onFocus={() => setErrors((prev) => ({ ...prev, name: "Enter alphabets only (max 30)" }))}
  onInput={handleFormChange}
  onKeyPress={(e) => {
    if (!/[a-zA-Z\s]/.test(e.key)) e.preventDefault();
  }}
  required
/>
{errors.name && <p className="error-msg">{errors.name}</p>}

<input
  type="email"
  name="email"
  placeholder="Email"
  value={formData.email}
  onChange={handleFormChange}
  onFocus={() => setErrors((prev) => ({ ...prev, email: "Only @gmail.com or @yahoo.com allowed" }))}
  onInput={handleFormChange}
  required
/>
{errors.email && <p className="error-msg">{errors.email}</p>}

<input
  type="tel"
  name="phone"
  placeholder="Phone Number"
  value={formData.phone}
  onChange={handleFormChange}
  onFocus={() => setErrors((prev) => ({ ...prev, phone: "Enter a valid 10-digit number" }))}
  onInput={handleFormChange}
  onKeyPress={(e) => {
    if (!/[0-9]/.test(e.key)) e.preventDefault();
  }}
  required
/>
{errors.phone && <p className="error-msg">{errors.phone}</p>}

<label htmlFor="resume" className="file-upload-label">
  {formData.resume?.name || "Upload Resume"}
</label>
<input
  type="file"
  id="resume"
  name="resume"
  accept=".pdf,.docx,.jpg,.jpeg,.png"
  onChange={handleFormChange}
  onFocus={() =>
    setErrors((prev) => ({
      ...prev,
      resume: "Allowed: PDF, JPG, PNG, DOC (Max 5MB)",
    }))
  }
  className="file-input"
  required
/>
{errors.resume && <p className="error-msg">{errors.resume}</p>}

  <button type="submit" className="apply-btn">Submit Application</button>
  <button type="button" className="cancel-btn" onClick={() => setShowApplyModal(false)}>Cancel</button>
      </form>
    </div>
  </div>
)}

      {/* Read More Modal */}
      {showReadModal && (
        <div className="modal-overlay" onClick={() => setShowReadModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedJob?.title} - Details</h3>
            <p><strong>Eligibility:</strong> {selectedJob?.details.eligibility}</p>
            <p><strong>Roles & Responsibilities:</strong> {selectedJob?.details.roles}</p>
            <p><strong>Location:</strong> {selectedJob?.location}</p>
            <p><strong>Salary:</strong> {selectedJob?.details.salary}</p>
            <button className="read-btn" onClick={() => setShowReadModal(false)}>
              Close
            </button>
          </div>
        </div>
      )}
      {showSuccessModal && (
  <div className="success-overlay" onClick={() => setShowSuccessModal(false)}>
    <div className="success-modal" onClick={(e) => e.stopPropagation()}>
      <h3>🎉 Application Submitted!</h3>
      <p>Our HR team will reach you shortly.</p>
    </div>
  </div>
)}
</section>

  {/* CONTACT SECTION */}
    <section id="contact" className="contact-section">
      <h2 className="contact-heading">Contact Us</h2>
      <div className="underline" />

      <motion.div
        className="contact-details"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <p><strong>📞 Phone:</strong> <a href="tel:+919876543210">+91 98765 43210</a></p>
        <p><strong>📧 Email:</strong> <a href="mailto:contact@stargateit.com">contact@stargateit.com</a></p>
        <p><strong>📍 HQ:</strong> Moon Base Alpha, Earth Orbit, USA</p>
        <p><strong>📨 Support:</strong> Live chat, docs, FAQs available</p>
      </motion.div>

      <div className="map-wrapper">
        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18..."
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
    </div>
  );
}