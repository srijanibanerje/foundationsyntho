import React, { useState } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  HeartHandshake,
  GraduationCap,
  Users,
  Sprout,
  HandHeart,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  Stethoscope,
  Handshake,
  Share2,
  MapPin,
  Mail,
  Phone,
  ChevronRight,
  Send,
  Heart,
  CheckCircle2,
} from "lucide-react";
import pic1 from "../src/Images/pic1.jpeg";
import pic2 from "../src/Images/pic2.jpeg";
import logo from "../src/Images/logo.png";
import initiative from "../src/Images/initiative.png";
import impact from "../src/Images/impact.png";
import about from "../src/Images/about.png";
import gallery from "../src/Images/gallery.png";
import involve from "../src/Images/involed.png";
import contact from "../src/Images/contact.png";
const IMG = {
  hero: pic2,
  // children: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1000&q=85',
  children: pic1,
  education:
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
  skills:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85",
  rural:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
  health:
    "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85",
  community:
    "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1000&q=85",
};
const initiatives = [
  {
    id: "charity",
    num: "01",
    title: "General Charitable Activities",
    short:
      "Humanitarian support, health camps, blood donation, emergency relief, women empowerment and community welfare.",
    image: IMG.community,
    icon: HeartHandshake,
    details: [
      "Undertake charitable activities for poor and needy individuals without discrimination.",
      "Organize health camps, blood donation camps and medical assistance programmes.",
      "Provide relief during natural calamities and emergencies.",
      "Promote women empowerment and social welfare initiatives.",
      "Collaborate with government bodies, NGOs and other organizations for charitable purposes.",
      "Accept donations, grants and contributions to further the objectives of the Foundation.",
    ],
  },
  {
    id: "child-welfare",
    num: "02",
    title: "Orphans & Underprivileged Child Welfare",
    short:
      "Education, nutrition, healthcare, shelter support, school supplies, mentoring and child protection.",
    image: IMG.children,
    icon: Users,
    details: [
      "Support the education, nutrition and healthcare of orphaned and underprivileged children.",
      "Establish or support shelter homes, child care centres and educational facilities.",
      "Provide school supplies, uniforms, books and other essential materials.",
      "Organize counselling, mentoring and personality development programmes.",
      "Safeguard child rights and promote their overall well-being.",
    ],
  },
  {
    id: "scholarships",
    num: "03",
    title: "Scholarship for Brilliant Students",
    short:
      "Financial assistance, educational scholarships, examination support, books, awards and career guidance.",
    image: IMG.education,
    icon: GraduationCap,
    details: [
      "Provide scholarships and financial assistance to deserving students.",
      "Sponsor tuition fees, examination fees, books and other educational expenses.",
      "Institute awards and incentives to encourage academic excellence.",
      "Support higher education, technical education and professional courses.",
      "Create educational support programmes such as coaching and career guidance.",
    ],
  },
  {
    id: "skill-development",
    num: "04",
    title: "Skill Development Workshops",
    short:
      "Vocational training, entrepreneurship development, employability skills and practical learning.",
    image: IMG.skills,
    icon: BookOpen,
    details: [
      "Organize skill development workshops for youth, women and unemployed individuals.",
      "Provide vocational training programmes to enhance employability and self-reliance.",
      "Promote entrepreneurship development and small business skills.",
      "Collaborate with institutions, experts and organizations for technical and non-technical training.",
      "Issue certificates and provide placement assistance wherever possible.",
    ],
  },
  {
    id: "rural-technology",
    num: "05",
    title: "Rural Technology Awareness",
    short:
      "Sustainable technology, modern agricultural techniques, renewable energy and rural innovation awareness.",
    image: IMG.rural,
    icon: Sprout,
    details: [
      "Promote awareness of sustainable and affordable technologies in rural areas.",
      "Educate rural communities about modern agricultural techniques and tools.",
      "Encourage the use of renewable energy sources such as solar and biogas.",
      "Organize demonstrations, camps and training programmes on rural innovations.",
      "Facilitate access to government schemes and technological resources for rural development.",
    ],
  },
];
const nav = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Initiatives", "/initiatives"],
  ["Our Impact", "/impact"],
  ["Gallery", "/gallery"],
  ["Get Involved", "/get-involved"],
  ["Contact Us", "/contact"],
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  React.useEffect(() => setOpen(false), [location]);
  return (
    <header className="header">
      <div className="container nav-wrap">
        <Link to="/" className="brand">
     <img
  src={logo}
  alt="Synthosphere Foundation"
  style={{
    width: "160px",
    height: "60px",
    objectFit: "contain"
  }}
/>
          {/* <span className="brand-mark">
            <HeartHandshake size={25} />
          </span>
          <span>
            <b>SYNTHOSPHERE</b>
            <small>FOUNDATION</small>
          </span> */}
        </Link>
        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "nav open" : "nav"}>
          {nav.map(([label, path]) => (
            <NavLink key={path} to={path} end={path === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="brand brand-light">
            <span className="brand-mark">
              <HeartHandshake />
            </span>
            <span>
              <b>SYNTHOSPHERE</b>
              <small>FOUNDATION</small>
            </span>
          </Link>
          <p className="footer-about">
            Synthosphere Foundation is committed to supporting humanity through
            charitable activities, child welfare, education, skill development
            and community development initiatives.
          </p>
          <p className="footer-tag">
            Humanity First. Together, We Make a Difference.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          {nav.slice(0, 5).map(([n, p]) => (
            <Link key={p} to={p}>
              {n}
            </Link>
          ))}
        </div>
        <div>
          <h4>Get Involved</h4>
          <Link to="/donate">Donate Now</Link>
          <Link to="/get-involved">Volunteer</Link>
          <Link to="/get-involved">Partnership</Link>
          <Link to="/contact">Contact Us</Link>
        </div>
        <div>
          <h4>Contact</h4>
          <p>
            <Mail size={15} /> [Insert Official Email]
          </p>
          <p>
            <Phone size={15} /> [Insert Official Phone]
          </p>
          <p>
            <MapPin size={15} /> [Insert Registered Office Address], West
            Bengal, India
          </p>
          <h4 className="legal-heading">Legal</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>
      </div>
      <div className="container copyright">
        © {new Date().getFullYear()} Synthosphere Foundation. All Rights
        Reserved.
      </div>
    </footer>
  );
}
// function PageIntro({ eyebrow, title, subtitle }) {
//   return (
//     <section className="page-intro">
//       <div className="container">
//         <span className="eyebrow">{eyebrow || "SYNTHOSPHERE FOUNDATION"}</span>
//         <h1>{title}</h1>
//         {subtitle && <p>{subtitle}</p>}
//       </div>
//     </section>
//   );
// }
function PageIntro({ eyebrow, title, subtitle, backgroundImage }) {
  return (
    <section
      className="page-intro"
      style={
        backgroundImage
          ? {
              backgroundImage: `
                
                url(${backgroundImage})
              `,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }
          : {}
      }
    >
      <div className="container">
        {/* <span className="eyebrow">{eyebrow || "SYNTHOSPHERE FOUNDATION"} </span> */}
       <h1 className="text-white mt-5">{title}</h1>
        {/* {subtitle && <p>{subtitle}</p>} */}
      </div>
    </section>
  );
}
function SectionTitle({ eyebrow, title, description, center = true }) {
  return (
    <div className={`section-title ${center ? "center" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
function ActionButton({
  to = "/donate",
  children = "Support this initiative",
  outline = false,
}) {
  return (
    <Link className={`btn ${outline ? "btn-outline" : ""}`} to={to}>
      {children}
      <ArrowRight size={17} />
    </Link>
  );
}
function InitiativeCard({ item }) {
  const Icon = item.icon;
  return (
    <article className="initiative-card">
      <Link to={`/initiatives/${item.id}`} className="card-image">
        <img src={item.image} alt="Community programme placeholder" />
        <span>{item.num}</span>
      </Link>
      <div className="card-body">
        <div className="icon-box">
          <Icon size={22} />
        </div>
        <h3>{item.title}</h3>
        <p>{item.short}</p>
        <Link className="text-link" to={`/initiatives/${item.id}`}>
          Learn more <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> GENERAL CHARITABLE ACTIVITIES
            </span>
            <h1>
              Humanity First.
              <br />
              <em>Together, We Make a Difference.</em>
            </h1>
            <p className="hero-lead">
              We believe in a society where everyone deserves dignity, care and
              equal opportunities.
            </p>
            <p>
              Through charitable activities, humanitarian assistance, healthcare
              support and community welfare initiatives, Synthosphere Foundation
              strives to bring meaningful change to people's lives.
            </p>
            <div className="hero-actions">
              <ActionButton>Donate Now</ActionButton>
              <ActionButton to="/initiatives" outline>
                Explore Our Work
              </ActionButton>
            </div>
            <div className="hero-note">
              <span /> Compassion. Inclusion. Humanity. Together for a Better
              Tomorrow.
            </div>
          </div>
          <div className="hero-visual">
            <img
              src={IMG.hero}
              alt="Community support and humanitarian activity placeholder"
            />
            <div className="image-caption">
              <HeartHandshake />
              <span>
                <b>Humanity in action</b>
                <small>Building hope, one act at a time</small>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split-section">
          <div className="split-image">
            <img src={IMG.community} alt="Community welfare placeholder" />
            <div className="image-stamp">
              <Heart size={22} />
              <b>
                Humanity
                <br />
                First
              </b>
            </div>
          </div>
          <div>
            <span className="eyebrow">OUR PRIMARY OBJECTIVE</span>
            <h2>Standing Together for Humanity.</h2>
            <p>
              Our commitment begins with compassion and the belief that everyone
              deserves support during difficult times.
            </p>
            <p>
              Synthosphere Foundation aims to undertake charitable activities
              for the benefit of poor and needy individuals without
              discrimination based on caste, creed, religion or gender.
            </p>
            <ul className="check-list">
              {initiatives[0].details.map((x) => (
                <li key={x}>
                  <CheckCircle2 />
                  {x}
                </li>
              ))}
            </ul>
            <ActionButton>Support Our Mission</ActionButton>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container split-section reverse">
          <div>
            <span className="eyebrow">OUR SECOND PRIORITY</span>
            <h2>Every Child Deserves a Better Tomorrow.</h2>
            <p>
              Every child deserves love, care, protection, education and the
              opportunity to build a brighter future.
            </p>
            <p>
              We aim to support orphaned and underprivileged children through
              education, nutrition, healthcare and essential resources.
            </p>
            <ul className="check-list">
              {initiatives[1].details.map((x) => (
                <li key={x}>
                  <CheckCircle2 />
                  {x}
                </li>
              ))}
            </ul>
            <ActionButton>Support Child Welfare</ActionButton>
          </div>
          <div className="split-image">
            <img src={IMG.children} alt="Children welfare placeholder" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR OTHER INITIATIVES"
            title="Creating Opportunities for a Better Tomorrow."
            description="Our commitment extends beyond immediate assistance. We aim to empower individuals and communities through education, professional development and technological awareness."
          />
          <div className="cards-grid three">
            {initiatives.slice(2).map((i) => (
              <InitiativeCard item={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="OUR VALUES"
            title="Together, We Can Create Meaningful Social Change."
            description="We believe that meaningful development begins when people come together with compassion, responsibility and a shared vision."
          />
          <div className="values-grid">
            {[
              [
                "Humanity First",
                "Supporting people with dignity and compassion.",
                HeartHandshake,
              ],
              [
                "Equal Opportunities",
                "Working towards an inclusive society.",
                Users,
              ],
              [
                "Education & Empowerment",
                "Creating opportunities for personal and professional growth.",
                GraduationCap,
              ],
              [
                "Social Responsibility",
                "Encouraging collective participation in community welfare.",
                HandHeart,
              ],
              [
                "Transparency & Integrity",
                "Promoting responsible and accountable practices.",
                ShieldCheck,
              ],
            ].map(([t, d, I]) => (
              <div className="value-item">
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="GET INVOLVED"
            title="Be a Part of Something Meaningful."
            description="Positive change becomes possible when people come together. Your support, time, skills and contributions can help us reach more communities and create a better future."
          />
          <div className="involve-grid">
            {[
              [
                "Donate",
                "Support charitable and social welfare initiatives.",
                Heart,
              ],
              [
                "Volunteer",
                "Give your time and skills to meaningful causes.",
                Users,
              ],
              [
                "Partner With Us",
                "Collaborate with us for community development.",
                Handshake,
              ],
              [
                "Spread Awareness",
                "Help us reach more people and communities.",
                Share2,
              ],
            ].map(([t, d, I]) => (
              <Link
                to={t === "Donate" ? "/donate" : "/get-involved"}
                className="involve-card"
              >
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
                <span>
                  Get involved <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Callout />
    </>
  );
}
function Callout() {
  return (
    <section className="callout">
      <div className="container callout-inner">
        <div>
          <span className="eyebrow eyebrow-light">YOUR SUPPORT MATTERS</span>
          <h2>Together, We Can Build a Better Tomorrow.</h2>
          <p>
            A small act of kindness can create a lasting impact. Join
            Synthosphere Foundation in building a society where everyone has the
            opportunity to live with dignity, care and hope.
          </p>
        </div>
        <div className="callout-actions">
          <ActionButton>Donate Now</ActionButton>
          <ActionButton to="/get-involved" outline>
            Become a Volunteer
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <PageIntro
        title="About Synthosphere Foundation"
        subtitle="A Commitment to Humanity. A Vision for a Better Society."
        backgroundImage={about}
      />
      <section className="section">
        <div className="container narrow">
          <SectionTitle
            center={false}
            eyebrow="WHO WE ARE"
            title="Working Towards a Better Society."
          />
          <p>
            Synthosphere Foundation is committed to working towards a more
            inclusive, educated, healthy and empowered society.
          </p>
          <p>
            We believe that every individual deserves dignity, equal
            opportunities and access to the essential resources needed to build
            a better future.
          </p>
          <p>
            Through charitable activities, child welfare, educational support,
            skill development and rural technology awareness, we aim to
            contribute towards meaningful social development.
          </p>
          <p>
            Our approach is guided by compassion, integrity, collaboration and a
            strong sense of social responsibility.
          </p>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container two-col">
          <div className="info-panel">
            <span className="eyebrow">OUR VISION</span>
            <h2>A society where everyone can thrive.</h2>
            <p>
              To build an inclusive society where every individual has access to
              education, healthcare, opportunities and the resources required to
              live a dignified life.
            </p>
            <p>
              We envision communities where children are protected, education is
              accessible, skills create opportunities and technology supports
              sustainable development.
            </p>
          </div>
          <div className="info-panel">
            <span className="eyebrow">OUR MISSION</span>
            <h2>Turning compassion into action.</h2>
            <ul className="check-list">
              {[
                "Charitable and humanitarian assistance.",
                "Education and scholarship programmes.",
                "Orphan and underprivileged child welfare.",
                "Skill development and vocational training.",
                "Rural technology and sustainable development awareness.",
                "Healthcare awareness and community support.",
              ].map((x) => (
                <li>
                  <CheckCircle2 />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="WHAT GUIDES US" title="Our Core Values" />
          <div className="values-grid">
            {[
              [
                "Humanity",
                "Every human being deserves dignity, respect and compassion.",
                Heart,
              ],
              [
                "Equality",
                "Opportunities should be accessible without discrimination.",
                Users,
              ],
              [
                "Education",
                "Knowledge is a foundation for a better future.",
                BookOpen,
              ],
              [
                "Empowerment",
                "We believe in helping individuals become self-reliant.",
                Sprout,
              ],
              [
                "Integrity",
                "We value responsible actions and transparent communication.",
                ShieldCheck,
              ],
              [
                "Collaboration",
                "Together, we can achieve greater social impact.",
                Handshake,
              ],
            ].map(([t, d, I]) => (
              <div className="value-item">
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function Initiatives() {
  return (
    <>
      <PageIntro
        title="Our Initiatives. Our Commitment. Our Responsibility."
        subtitle="Synthosphere Foundation focuses on five major objectives to support individuals, families and communities."
        backgroundImage={initiative}
      />
      <div>
      {/* <img src={initiative} alt="Initiative placeholder" width="auto" style={{ borderRadius: "20px" , }} /> */}
      </div>
      <section className="section">
        <div className="container initiative-list">
          {initiatives.map((i, index) => (
            <div className={`initiative-row ${index % 2 ? "reverse" : ""}`}>
              <img src={i.image} alt={`${i.title} placeholder`} />
              <div>
                <span className="eyebrow">OBJECTIVE {i.num}</span>
                <h2>{i.title}</h2>
                <p>{i.short}</p>
                <ul className="check-list">
                  {i.details.slice(0, 3).map((d) => (
                    <li>
                      <CheckCircle2 />
                      {d}
                    </li>
                  ))}
                </ul>
                <div className="button-row">
                  <ActionButton to={`/initiatives/${i.id}`} outline>
                    Learn More
                  </ActionButton>
                  <ActionButton>Support This Initiative</ActionButton>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function InitiativeDetail() {
  const id = useLocation().pathname.split("/").pop();
  const item = initiatives.find((x) => x.id === id);
  if (!item) return <NotFound />;
  const Icon = item.icon;
  return (
    <>
      <PageIntro
        eyebrow={`OBJECTIVE ${item.num}`}
        title={item.title}
        subtitle={item.short}
      />
      <section className="section">
        <div className="container detail-grid">
          <img
            className="detail-image"
            src={item.image}
            alt={`${item.title} placeholder`}
          />
          <div>
            <div className="icon-box">
              <Icon />
            </div>
            <h2>Our Objectives</h2>
            <p>
              We aim to create meaningful opportunities and provide practical
              support through this initiative.
            </p>
            <ul className="check-list">
              {item.details.map((d) => (
                <li>
                  <CheckCircle2 />
                  {d}
                </li>
              ))}
            </ul>
            <ActionButton>Support This Initiative</ActionButton>
          </div>
        </div>
      </section>
    </>
  );
}
function Impact() {
  const areas = [
    [
      "Community Welfare",
      "Supporting poor and needy families.",
      HeartHandshake,
      IMG.community,
    ],
    [
      "Child Development",
      "Helping children access education, nutrition and healthcare.",
      Users,
      IMG.children,
    ],
    [
      "Educational Empowerment",
      "Supporting talented and deserving students.",
      GraduationCap,
      IMG.education,
    ],
    [
      "Employment & Skills",
      "Building practical skills and self-reliance.",
      BookOpen,
      IMG.skills,
    ],
    [
      "Rural Development",
      "Promoting sustainable technologies and awareness.",
      Sprout,
      IMG.rural,
    ],
  ];
  return (
    <>
      <PageIntro
        title="Every Small Action Can Create a Bigger Impact."
        subtitle="We believe that the true measure of our work lies in the positive difference made in people's lives. Through our initiatives, we aim to contribute towards a society where everyone has access to opportunities, care and support."
      
          backgroundImage={impact}
      />
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="OUR AREAS OF IMPACT"
            title="Where We Aim to Make a Difference"
          />
          <div className="impact-grid">
            {areas.map(([t, d, I, img]) => (
              <article className="impact-card">
                <img src={img} alt={`${t} placeholder`} />
                <div>
                  <I />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container narrow">
          <SectionTitle
            eyebrow="OUR JOURNEY"
            title="Progress Built on Purpose"
            description="This space will share verified programme updates and stories as the Foundation's work develops."
          />
          <div className="report-placeholder">
            <ShieldCheck size={30} />
            <h3>Activity reports and updates</h3>
            <p>
              Verified activity reports, programme photographs, beneficiary
              stories and completed project updates will be published here when
              available. No unverified impact figures are displayed.
            </p>
            <p className="muted">
              Annual reports and downloadable documents will appear here when
              officially released.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
const galleryItems = [
  ["Charity & Community Support", IMG.community],
  ["Child Welfare", IMG.children],
  ["Educational Programmes", IMG.education],
  ["Scholarship Activities", IMG.education],
  ["Skill Development Workshops", IMG.skills],
  ["Health & Blood Donation Camps", IMG.health],
  ["Rural Development Activities", IMG.rural],
  ["Events & Awareness Programmes", IMG.hero],
];
function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const cats = ["All", ...galleryItems.map((x) => x[0])];
  return (
    <>
      <PageIntro
        title="Moments of Humanity. Stories of Change."
        subtitle="Explore the moments, activities and community initiatives that represent our commitment towards social welfare."
      
        backgroundImage={gallery}
      />
      <section className="section">
        <div className="container">
          <div className="filter-row">
            {cats.map((c) => (
              <button
                className={filter === c ? "filter active" : "filter"}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {galleryItems
              .filter((x) => filter === "All" || x[0] === filter)
              .map(([name, img]) => (
                <button
                  className="gallery-item"
                  onClick={() => setSelected([name, img])}
                >
                  <img src={img} alt={`${name} sample placeholder`} />
                  <span>{name}</span>
                </button>
              ))}
          </div>
          <p className="gallery-note">
            These are sample placeholder photographs for layout demonstration.
            Replace them with authentic Foundation activity photographs before
            publication.
          </p>
          <SectionTitle
            eyebrow="VIDEO GALLERY"
            title="Stories in Motion"
            description="Programme videos and community stories can be added here as verified media becomes available."
          />
          <div className="video-placeholder">
            <div className="play-mark">▶</div>
            <p>Foundation video gallery</p>
            <small>Video content will be published here.</small>
          </div>
        </div>
      </section>
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <button aria-label="Close image">×</button>
          <img src={selected[1]} alt={selected[0]} />
          <p>{selected[0]}</p>
        </div>
      )}
    </>
  );
}
function FormField({ label, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
    </label>
  );
}
function DataForm({ type, fields, button }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setStatus("");
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const r = await fetch(`/api/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await r.json().catch(() => ({}));
      if (!r.ok)
        throw new Error(
          result.error ||
            "The form service is not connected yet. Please contact the Foundation directly.",
        );
      setStatus(result.message || "Your form was validated.");
      form.reset();
    } catch (err) {
      setStatus(
        err.message || "Unable to submit right now. Please try again later.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="form-card" onSubmit={submit}>
      <div className="form-grid">
        {fields.map((f) => (
          <FormField label={f.label}>
            {f.options ? (
              <select name={f.name} required={f.required !== false}>
                <option value="">Select {f.label.toLowerCase()}</option>
                {f.options.map((o) => (
                  <option>{o}</option>
                ))}
              </select>
            ) : f.textarea ? (
              <textarea
                name={f.name}
                rows={4}
                required={f.required !== false}
                placeholder={f.placeholder || ""}
              />
            ) : (
              <input
                name={f.name}
                type={f.type || "text"}
                required={f.required !== false}
                placeholder={f.placeholder || ""}
                min={f.min}
              />
            )}
          </FormField>
        ))}
      </div>
      <button className="btn" disabled={busy}>
        {busy ? "Submitting…" : button}
        <Send size={16} />
      </button>
      {status && (
        <p className="form-status" role="status">
          {status}
        </p>
      )}
    </form>
  );
}
function GetInvolved() {
  const cards = [
    [
      "Donate",
      "Your contribution can support charitable activities, child welfare, education, healthcare and community development.",
      Heart,
      "/donate",
      "Donate Now",
    ],
    [
      "Become a Volunteer",
      "Become a part of our mission by contributing your time, skills and dedication.",
      Users,
      "#volunteer",
      "Register as Volunteer",
    ],
    [
      "Partner With Us",
      "We welcome collaboration with individuals, institutions, NGOs and organizations interested in supporting social welfare initiatives.",
      Handshake,
      "/contact",
      "Discuss Partnership",
    ],
    [
      "Spread Awareness",
      "Help us reach more people by sharing our initiatives and encouraging others to participate.",
      Share2,
      "/contact",
      "Share Our Mission",
    ],
  ];
  return (
    <>
      <PageIntro
        title="Your Support Can Make a Difference."
        subtitle="Building a better society is a collective responsibility. Whether you contribute your time, knowledge, resources or financial support, every meaningful contribution can help create positive change."
      
        backgroundImage={involve}
      />
      <section className="section">
        <div className="container">
          <div className="involve-grid">
            {cards.map(([t, d, I, to, cta]) => (
              <div className="involve-card">
                <I />
                <h3>{t}</h3>
                <p>{d}</p>
                <Link to={to} className="text-link">
                  {cta} <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft" id="volunteer">
        <div className="container form-layout">
          <div>
            <span className="eyebrow">JOIN OUR TEAM</span>
            <h2>Volunteer Registration</h2>
            <p>
              Tell us a little about yourself and the causes you would like to
              support. Our team can follow up once the registration form is
              connected to the Foundation's backend.
            </p>
          </div>
          <DataForm
            type="volunteers"
            button="Submit Application"
            fields={[
              { label: "Full Name", name: "fullName" },
              { label: "Email Address", name: "email", type: "email" },
              { label: "Mobile Number", name: "mobile", type: "tel" },
              { label: "City", name: "city" },
              { label: "State", name: "state" },
              {
                label: "Area of Interest",
                name: "interest",
                options: [
                  "General Charitable Activities",
                  "Child Welfare",
                  "Education & Scholarships",
                  "Skill Development",
                  "Rural Development",
                  "Healthcare & Community Support",
                  "Other",
                ],
              },
              { label: "Skills & Experience", name: "skills", textarea: true },
              {
                label: "Why Would You Like to Volunteer?",
                name: "reason",
                textarea: true,
              },
            ]}
          />
        </div>
      </section>
    </>
  );
}
function Donate() {
  return (
    <>
      <PageIntro
        title="Your Kindness Can Help Change a Life."
        subtitle="Every Contribution Matters. Every Act of Giving Creates Hope."
      />
      <section className="section">
        <div className="container donation-layout">
          <div>
            <span className="eyebrow">WHERE YOUR CONTRIBUTION CAN HELP</span>
            <h2>Every Contribution Matters.</h2>
            <p>
              Your generosity can help us support individuals, children and
              communities through our charitable and social welfare initiatives.
            </p>
            <ul className="check-list">
              {initiatives.map((i) => (
                <li>
                  <CheckCircle2 />
                  {i.title}
                </li>
              ))}
            </ul>
            <div className="transparency">
              <ShieldCheck />
              <div>
                <h3>Donation transparency</h3>
                <p>
                  Official donation details, verified bank information,
                  applicable receipt information, annual reports and financial
                  transparency documents will be published here after
                  verification.
                </p>
              </div>
            </div>
          </div>
          <div>
            <DataForm
              type="donation-enquiries"
              button="Continue to Donate"
              fields={[
                { label: "Donor Full Name", name: "fullName" },
                { label: "Email Address", name: "email", type: "email" },
                { label: "Mobile Number", name: "mobile", type: "tel" },
                {
                  label: "Donation Amount (INR)",
                  name: "amount",
                  type: "number",
                  min: "1",
                  options: [
                    "₹101",
                    "₹501",
                    "₹1,001",
                    "₹2,001",
                    "Custom Amount",
                  ],
                },
                {
                  label: "Donation Purpose",
                  name: "purpose",
                  options: initiatives.map((i) => i.title),
                },
                {
                  label: "Optional Message",
                  name: "message",
                  textarea: true,
                  required: false,
                },
              ]}
            />
            <p className="form-disclaimer">
              Payment processing is not enabled yet. This form records a
              donation enquiry only. A secure payment gateway can be connected
              after legal and banking details are verified.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
function Contact() {
  return (
    <>
      <PageIntro
        title="Let's Connect. Let's Create Change Together."
        subtitle="Have a question, want to collaborate, or interested in supporting our mission? We would love to hear from you."
      backgroundImage={contact}
      />
      <section className="section">
        <div className="container contact-layout">
          <div>
            <span className="eyebrow">CONTACT INFORMATION</span>
            <h2>We'd love to hear from you.</h2>
            <p>
              Reach out to learn more about our initiatives, volunteering and
              partnership opportunities.
            </p>
            <div className="contact-detail">
              <Mail />
              <div>
                <b>Email</b>
                <span>[Insert Official Email Address]</span>
              </div>
            </div>
            <div className="contact-detail">
              <Phone />
              <div>
                <b>Phone</b>
                <span>[Insert Official Contact Number]</span>
              </div>
            </div>
            <div className="contact-detail">
              <MapPin />
              <div>
                <b>Registered Office</b>
                <span>
                  [Insert Registered Office Address], West Bengal, India
                </span>
              </div>
            </div>
            <div className="map-placeholder">
              <MapPin />
              <b>Office location map</b>
              <span>
                Add a Google Maps embed after confirming the registered office
                address.
              </span>
            </div>
          </div>
          <div>
            <DataForm
              type="contact"
              button="Send Message"
              fields={[
                { label: "Full Name", name: "fullName" },
                { label: "Email Address", name: "email", type: "email" },
                { label: "Mobile Number", name: "mobile", type: "tel" },
                { label: "Subject", name: "subject" },
                { label: "Message", name: "message", textarea: true },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
function Legal({ kind }) {
  const data = {
    privacy: [
      "Privacy Policy",
      "This page should describe what personal information is collected through the website forms, why it is used, how it is stored, who can access it and how users may request correction or deletion. Publish the Foundation’s reviewed privacy policy before collecting personal information.",
    ],
    terms: [
      "Terms & Conditions",
      "Use of this website is subject to applicable laws and the Foundation’s published policies. Content is provided for general information. Donation, volunteering and partnership requests are subject to confirmation by the Foundation.",
    ],
    disclaimer: [
      "Disclaimer",
      "Website photographs are illustrative placeholders unless explicitly identified as actual Foundation activities. No registration, tax exemption, CSR eligibility, impact figures, financial details or achievements are represented unless officially verified and published.",
    ],
  };
  return (
    <>
      <PageIntro title={data[kind][0]} />
      <section className="section">
        <div className="container narrow">
          <p>{data[kind][1]}</p>
          <p className="muted">
            This draft page should be reviewed and approved by the Foundation
            before publication.
          </p>
        </div>
      </section>
    </>
  );
}
function NotFound() {
  return (
    <PageIntro
      title="Page not found"
      subtitle="The page you're looking for may have moved or is not available."
    />
  );
}
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/initiatives" element={<Initiatives />} />
          <Route path="/initiatives/:id" element={<InitiativeDetail />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="/disclaimer" element={<Legal kind="disclaimer" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
