import { useState } from "react";

import { Link } from "react-router-dom";
import heroCar from "../assets/hero-car.jpg";

import {
  FaCalendarCheck,
  FaCreditCard,
  FaBell,
  FaCar,
  FaSearch,
  FaStar,
  FaArrowRight,
  FaBolt,
} from "react-icons/fa";

import { motion } from "framer-motion";
import CountUp from "react-countup";
// import { useInView } from "react-intersection-observer";

const tokens = `
:root{
  --ps-ink:#0f172a;
  --ps-muted:#64748b;
  --ps-border:#e2e8f0;
  --ps-primary:#2563eb;
  --ps-accent:#06b6d4;
  --ps-gradient: linear-gradient(135deg, #2563eb 0%, #06b6d4 100%);
  --ps-shadow: 0 25px 70px -20px rgba(37,99,235,.28);
}


body{
  font-family:'Inter',sans-serif;
  background:#fff;
  color:#0f172a;
}

.ps-display{
  font-family:'Space Grotesk',sans-serif;
  letter-spacing:-2px;
}

.ps-gradient-text{
  background:var(--ps-gradient);
  -webkit-background-clip:text;
  color:transparent;
}

.ps-glass{
  background:rgba(255,255,255,.82);
  backdrop-filter:blur(18px);
  border-bottom:1px solid rgba(15,23,42,.06);
}

.ps-nav-link{
  text-decoration:none;
  color:#64748b;
  font-weight:500;
  transition:.3s;
}

.ps-nav-link:hover{
  color:#0f172a;
}

.ps-btn-primary{
  background:var(--ps-gradient);
  color:#fff;
  border:none;
  border-radius:18px;

  box-shadow:
  0 20px 40px rgba(99,102,241,.25);

  transition:.3s;
}

.ps-btn-primary:hover{
  transform:translateY(-2px);
  color:#fff;
}

.ps-btn-light{
  background:#fff;
  border:1px solid #e2e8f0;
  border-radius:18px;
  transition:.3s;
}

.ps-btn-light:hover{
  transform:translateY(-2px);
}

.ps-pill{
  display:inline-flex;
  align-items:center;
  gap:.5rem;

  padding:.55rem 1rem;

  border-radius:999px;

  background:#eef2ff;

  color:#4f46e5;

  font-size:.85rem;
  font-weight:600;
}

.ps-hero{
  position:relative;
  overflow:hidden;

  background:
  linear-gradient(
    135deg,
    #f5f7ff 0%,
    #eef2ff 40%,
    #ecfeff 100%
  );
}

.ps-card{
  background:#fff;
  border:1px solid var(--ps-border);
  border-radius:28px;
  transition:.3s;
}

.ps-card:hover{
  transform:translateY(-6px);
  box-shadow:var(--ps-shadow);
}


/* Landing enhancements (no layout/color changes) */
.ps-stat-card-wrap{
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  padding:0.25rem 0;
  height:100%;
  border-radius:16px;
  transition:transform .25s ease, box-shadow .25s ease;
}

.ps-stat-card-wrap:hover{
  transform:translateY(-8px);
  box-shadow:0 18px 40px rgba(37,99,235,.18);
}

.ps-feature-card{
  position:relative;
  overflow:hidden;
}

.ps-feature-arrow{
  position:absolute;
  right:18px;
  bottom:18px;
  width:42px;
  height:42px;
  border-radius:999px;
  background:rgba(37,99,235,.08);
  color:#2563eb;
  display:flex;
  align-items:center;
  justify-content:center;
  transition:transform .25s ease, background .25s ease;
}

.ps-feature-arrow:hover{
  background:rgba(37,99,235,.14);
}


.ps-icon{
  width:58px;
  height:58px;

  border-radius:18px;

  background:var(--ps-gradient);

  display:flex;
  align-items:center;
  justify-content:center;

  color:#fff;
  font-size:1.4rem;

  margin-bottom:20px;
}

.ps-footer{
  background:#0b1020;
  color:#cbd5e1;
}

.ps-fade{
  animation:fade .8s ease both;
}

@keyframes fade{
  from{
    opacity:0;
    transform:translateY(20px);
  }
  to{
    opacity:1;
    transform:none;
  }
}
`;

function HomePage() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const features = [
    {
      icon:<FaSearch />,
      title:"Real-Time Search",
      desc:"Find nearby available parking spots instantly.",
    },

    {
      icon:<FaCalendarCheck />,
      title:"Easy Booking",
      desc:"Reserve parking spots in one click.",
    },

    {
      icon:<FaCreditCard />,
      title:"Secure Payments",
      desc:"Fast and encrypted online payment system.",
    },

    {
      icon:<FaBell />,
      title:"Smart Alerts",
      desc:"Receive reminders before booking ends.",
    },
  ];

  return (

    <div>

      <style>{tokens}</style>

      <header className="ps-public-nav">
        <div className="ps-public-nav__inner">
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
            <span className="ps-navbar__logo"><FaCar /></span>
            <span className="ps-display fw-bold fs-4 text-dark">ParkSmart</span>
          </Link>

          <nav className="ps-public-nav__links" aria-label="Landing">
            <a href="#features" className="ps-public-nav__link">Features</a>
            <a href="#dashboard" className="ps-public-nav__link">Dashboard</a>
            <a href="#admin" className="ps-public-nav__link">Admin</a>
          </nav>

          <div className="d-flex align-items-center gap-2">
            <Link to="/login" className="btn fw-semibold d-none d-sm-inline-flex">Login</Link>
            <Link to="/login" className="btn ps-btn-primary fw-semibold px-3 py-2 d-none d-sm-inline-flex">
              Get Started <FaArrowRight className="ms-1" size={12} />
            </Link>
            <button
              type="button"
              className="ps-public-nav__toggle"
              aria-expanded={mobileOpen}
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((o) => !o)}
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        <div className={`ps-public-nav__mobile ${mobileOpen ? "is-open" : ""}`}>
          <a href="#features" className="ps-public-nav__link" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="#dashboard" className="ps-public-nav__link" onClick={() => setMobileOpen(false)}>Dashboard</a>
          <a href="#admin" className="ps-public-nav__link" onClick={() => setMobileOpen(false)}>Admin</a>
          <Link to="/login" className="ps-btn ps-btn--primary" onClick={() => setMobileOpen(false)}>Get Started</Link>
        </div>
      </header>

      {/* HERO */}

      <section
        className="ps-hero"
        style={{
          paddingTop:"90px",
          paddingBottom:"110px",
        }}
      >

        <div className="container">

          <div className="row align-items-center g-5">

            {/* LEFT */}

            <div className="col-lg-6 ps-fade">

              <span className="ps-pill mb-4">
                <FaBolt />
                Trusted by 940+ drivers in Nashik
              </span>

              <h1
                className="ps-display fw-bold mb-4"
                style={{
                  fontSize:"clamp(2.5rem, 8vw, 5rem)",
                  lineHeight:"0.95",
                  color:"#020617",
                }}
              >
                Smart parking,
                <br />

                <span className="ps-gradient-text">
                  simplified.
                </span>

              </h1>

              <p
                className="lead mb-4"
                style={{
                  color:"#64748b",
                  maxWidth:"560px",
                  fontSize:"1.2rem",
                  lineHeight:"1.8",
                }}
              >
                Stop circling the block. ParkSmart
                finds, books, and manages parking
                spots in real-time — so you arrive,
                park, and go.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4">

                <Link
                  to="/login"
                  className="btn ps-btn-primary btn-lg fw-semibold px-4 py-3"
                >
                  Get Started Free
                  <FaArrowRight className="ms-2" />
                </Link>

                <button
                  className="btn ps-btn-light btn-lg fw-semibold px-4 py-3"
                >
                  Explore the Map
                </button>

              </div>

              <div className="d-flex align-items-center gap-3">

                <div
                  className="d-flex"
                  style={{
                    color:"#f59e0b",
                  }}
                >
                  {[...Array(5)].map((_,i)=>(
                    <FaStar key={i} />
                  ))}
                </div>

                <div
                  style={{
                    color:"#64748b",
                  }}
                >
                  <strong style={{color:"#0f172a"}}>
                    4.9
                  </strong>{" "}
                  from 1,200+ reviews
                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="col-lg-6 ps-fade">

              <div
                style={{
                  position:"relative",
                  borderRadius:"36px",
                  overflow:"hidden",

                  boxShadow:
                  "0 30px 80px -20px rgba(0,0,0,.25)",
                }}
              >

                <img
                  src={heroCar}
                  alt="car"
                  style={{
                    width:"100%",
                    height:"clamp(280px, 50vh, 520px)",
                    objectFit:"cover",
                    borderRadius:"36px",
                  }}
                />

                {/* FLOAT CARD */}

                <div
                  style={{
                    position:"absolute",
                    bottom:"25px",
                    left:"25px",

                    width:"240px",

                    padding:"20px",

                    borderRadius:"24px",

                    background:
                    "rgba(255,255,255,.72)",

                    backdropFilter:"blur(18px)",

                    boxShadow:
                    "0 20px 60px rgba(0,0,0,.15)",
                  }}
                >

                  <div
                    style={{
                      fontSize:"13px",
                      color:"#64748b",
                    }}
                  >
                    Nearest available
                  </div>

                  <h5 className="fw-bold mt-2 mb-2">
                    Tech Park Garage
                  </h5>

                  <div
                    style={{
                      color:"#10b981",
                      fontWeight:"600",
                    }}
                  >
                    84 slots open · ₹30/hr
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* STATS */}

      <section
        style={{
          background:"#fff",
          borderTop:"1px solid #e2e8f0",
          borderBottom:"1px solid #e2e8f0",
        }}
      >

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="container py-5"
        >


          <div className="row text-center g-4">


            {[
              {
                key: "live",
                target: 320,
                suffix: "+",
                label: "Live Slots",
              },
              {
                key: "bookings",
                target: 1284,
                separator: ",",
                label: "Bookings",
              },
              {
                key: "locations",
                target: 45,
                suffix: "+",
                label: "Parking Locations",
              },
              {
                key: "rating",
                target: 4.9,
                decimal: 1,
                suffix: "★",
                label: "Rated by Drivers",
              },
            ].map((s) => (
              <div key={s.key} className="col-6 col-md-3">
                <div className="ps-stat-card-wrap">
                  <div
                    className="ps-gradient-text fw-bold"
                    style={{
                      fontSize: "2.6rem",
                      fontFamily: "Space Grotesk",
                    }}
                  >
                    <CountUp
                      start={0}
                      end={s.target}
                      duration={2}
                      startOnMount={false}
                      decimals={s.decimal ?? 0}
                      separator={s.separator ?? undefined}
                      suffix={s.suffix ?? ""}
                      useEasing={true}
                      formattingFn={(n) => {
                        if (s.key === "rating") return n.toFixed(1) + (s.suffix ?? "");
                        if (s.key === "locations") return `${n}+`;
                        if (s.key === "live") return `${n}+`;
                        if (s.key === "bookings") return `${n}`;
                        return `${n}`;
                      }}
                      preserveValue={true}
                      isCounting={false}
                    />
                  </div>

                  <div
                    style={{
                      color: "#64748b",
                      fontWeight: "600",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

</motion.div>
      </section>

      {/* FEATURES */}

      <section
        id="features"
        className="py-5"
        style={{
          background:"#fafbff",
        }}
      >

<div className="container pt-5 pb-2">
          <div className="text-center mb-5">

            <h2
              className="ps-display fw-bold"
              style={{
                fontSize:"3.5rem",
              }}
            >
              Everything you need to park.
            </h2>

            <p
              className="lead mt-3"
              style={{
                color:"#64748b",
              }}
            >
              Built for drivers, lot owners,
              and city operators.
            </p>

          </div>

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="row g-4">

              {features.map((f,i)=>(

                <div
                  key={i}
                  className="col-md-6 col-lg-3"
                >

                  <motion.div
                    className="ps-card p-4 h-100 ps-feature-card"
                    whileHover={{
                      y: -10,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                  >

                    <motion.div
                      className="ps-icon"
                      whileHover={{
                        scale: 1.1,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                    >
                      {f.icon}
                    </motion.div>

                    <h5 className="fw-bold">
                      {f.title}
                    </h5>

                    <p
                      style={{
                        color:"#64748b",
                        lineHeight:"1.7",
                      }}
                    >
                      {f.desc}
                    </p>

                    <motion.div
                      className="ps-feature-arrow"
                      whileHover={{
                        x: 5,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                    >
                      <FaArrowRight />
                    </motion.div>

                  </motion.div>

                </div>
              ))}

            </div>
          </motion.div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-5">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="container py-5"
        >

          <div
            style={{
              borderRadius:"36px",
              padding:"80px 40px",

              background:"var(--ps-gradient)",

              textAlign:"center",

              boxShadow:"var(--ps-shadow)",
            }}
          >

            <h2
              className="fw-bold text-white"
              style={{
                fontSize:"3.5rem",
              }}
            >
              Ready to park smarter?
            </h2>

            <p
              className="mt-3"
              style={{
                color:"rgba(255,255,255,.85)",
                fontSize:"1.2rem",
              }}
            >
              Join thousands of drivers using ParkSmart daily.
            </p>

            <motion.div
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.25,
              }}
              style={{ display: "inline-block" }}
            >
              <Link
                to="/login"
                className="btn btn-light btn-lg fw-bold px-5 py-3 mt-4 rounded-4"
              >
                Create Free Account <FaArrowRight className="ms-2" />
              </Link>
            </motion.div>

          </div>

      </motion.div>
      </section>

      {/* FOOTER */}

      <footer className="ps-footer py-5">

        <div className="container d-flex justify-content-between align-items-center flex-wrap">

          <div className="d-flex align-items-center gap-2">

            <span
              style={{
                width:38,
                height:38,
                borderRadius:12,

                background:"var(--ps-gradient)",

                color:"#fff",

                display:"flex",
                alignItems:"center",
                justifyContent:"center",
              }}
            >
              <FaCar />
            </span>

            <span className="fw-bold fs-5">
              ParkSmart
            </span>

          </div>

          <div
            style={{
              opacity:.7,
            }}
          >
            © {new Date().getFullYear()} ParkSmart
          </div>

        </div>

      </footer>

    </div>
  );
}

export default HomePage;