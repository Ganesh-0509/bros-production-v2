import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  staggerContainer,
  fadeUpVariant,
  scaleUpVariant,
} from "../../hooks/useReveal";
// Local fallback images
import teamFallback1 from "../../assets/images/SL_3.webp";
import teamFallback2 from "../../assets/images/KRITHIKA_Z_1.webp";
import teamFallback3 from "../../assets/images/team_mem_jayaP.jpeg";
import teamFallback4 from "../../assets/images/loki_latest.jpeg";
import teamFallback5 from "../../assets/images/JOEL_1.webp";
import teamFallback6 from "../../assets/images/MATHAN_Z_1.webp";
import teamFallback7 from "../../assets/images/abdul_kaniLlatest.png";
import teamFallback8 from "../../assets/images/RAFIQ_3.webp";
import teamFallback9 from "../../assets/images/new_joinee.jpeg";
import teamFallback10 from "../../assets/images/team_mem_selvin.jpeg";
import teamFallback11 from "../../assets/images/sujit.webp";
import teamFallback12 from "../../assets/images/Raehan.jpeg";

const FALLBACK_TEAM = [
  {
    _id: "tm-1",
    name: "SL SANTHOSH",
    role: "Business Development Executive",
    photo: teamFallback1,
    instagramUrl: "https://www.instagram.com/s.l.santhosh.official/",
  },
  {
    _id: "tm-2",
    name: "KRITHIKA",
    role: "Chief Executive Manager",
    photo: teamFallback2,
    instagramUrl: "https://www.instagram.com/kae.here/",
  },
  {
    _id: "tm-3",
    name: "JAYAPRADHA",
    role: "Social Media Manager",
    photo: teamFallback3,
    instagramUrl: "https://www.instagram.com/ft.jayyaa/",
  },
  {
    _id: "tm-4",
    name: "LOKESH S",
    role: "Designer",
    photo: teamFallback4,
    instagramUrl: "https://www.instagram.com/lokeshsaraladevi/",
  },
  {
    _id: "tm-5",
    name: "JOEL JEBAKUMAR P",
    role: "Editor",
    photo: teamFallback5,
    instagramUrl: "https://www.instagram.com/jooee__5490",
  },
  {
    _id: "tm-6",
    name: "MATHAN KUMAR",
    role: "Editor",
    photo: teamFallback6,
    instagramUrl: "https://www.instagram.com/ft_maddy_75",
  },
  {
    _id: "tm-7",
    name: "ABDUL KANI",
    role: "Chief Camera Man / Designer",
    photo: teamFallback7,
    instagramUrl: "https://www.instagram.com/shotby.abdul/",
  },
  {
    _id: "tm-8",
    name: "RAFIQ ROSHAN",
    role: "Camera Man",
    photo: teamFallback8,
    instagramUrl: "https://www.instagram.com/the___rrm/",
  },
  {
    _id: "tm-9",
    name: "Sujith B",
    role: "Production Manager",
    photo: teamFallback11,
    instagramUrl:
      "https://www.instagram.com/___suji___36?igsh=MXZqMmxzM2w2cGp3dA==",
  },
  {
    _id: "tm-10",
    name: "Raehan PB",
    role: "Camera Man",
    photo: teamFallback12,
    instagramUrl:
      "https://www.instagram.com/___suji___36?igsh=MXZqMmxzM2w2cGp3dA==",
  },
  {
    _id: "tm-11",
    name: "B AARITBALA",
    role: "Music Director",
    photo: teamFallback9,
    instagramUrl: "https://www.instagram.com/aarit.official/",
  },
  {
    _id: "tm-12",
    name: "SELVIN JUSTUS",
    role: "Intern",
    photo: teamFallback10,
    instagramUrl: "https://www.instagram.com/selvinjustus__/",
  },
];

export default function Team({ team }) {
  const members = (() => {
    const base = FALLBACK_TEAM.map((m) => ({ ...m })); // clone fallbacks

    if (team && Array.isArray(team) && team.length > 0) {
      team.forEach((sanityMember) => {
        const idx =
          typeof sanityMember.order === "number" ? sanityMember.order - 1 : -1;

        if (idx >= 0 && idx < base.length) {
          // Override this specific slot; keep fallback photo if Sanity has none
          base[idx] = {
            ...base[idx],
            ...sanityMember,
            photo: sanityMember.photo || base[idx].photo,
          };
        } else {
          // No matching slot — append as an extra member
          base.push(sanityMember);
        }
      });
    }

    return base;
  })();

  return (
    <section
      id="team"
      className="relative bg-black py-24 lg:py-36 overflow-hidden"
    >
      <div className="noise-overlay" />

      {/* BG Accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background:
            "radial-gradient(ellipse at center top, rgba(200,169,110,0.6) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 text-center"
        >
          <motion.div
            variants={fadeUpVariant}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <div className="gold-line" />
            <span className="section-label">Our Team</span>
            <div className="gold-line" />
          </motion.div>
          <motion.h2 variants={fadeUpVariant} className="section-title mb-4">
            Meet The{" "}
            <em className="text-gradient-gold not-italic">Creative Minds</em>{" "}
            Behind Bros
          </motion.h2>
          <motion.p
            variants={fadeUpVariant}
            className="text-cinema-muted text-base leading-relaxed max-w-2xl mx-auto"
          >
            A talented team of storytellers, designers, and strategists
            dedicated to bringing your vision to life with innovation and
            passion.
          </motion.p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {members.map((member, index) => (
            <motion.div
              key={member._id || index}
              variants={scaleUpVariant}
              className="group relative"
              role="link"
              tabIndex={0}
              onClick={() =>
                member.instagramUrl &&
                window.open(
                  member.instagramUrl,
                  "_blank",
                  "noopener,noreferrer",
                )
              }
              onKeyDown={(e) => {
                if (
                  (e.key === "Enter" || e.key === " ") &&
                  member.instagramUrl
                ) {
                  window.open(
                    member.instagramUrl,
                    "_blank",
                    "noopener,noreferrer",
                  );
                }
              }}
            >
              {/* Card Container */}
              <div className="relative h-full flex flex-col overflow-hidden">
                {/* Image Container */}
                <div className="relative shrink-0 aspect-[3/4] sm:aspect-auto sm:h-64 overflow-hidden border border-cinema-border bg-cinema-card cursor-pointer">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-cinema-dark">
                      <span className="text-cinema-muted text-4xl">👤</span>
                    </div>
                  )}
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cinema-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Info Section */}
                <div className="relative flex-1 flex flex-col bg-cinema-card border border-t-0 border-cinema-border p-6 transition-all duration-300 group-hover:bg-cinema-dark group-hover:border-cinema-gold/40">
                  <h3 className="text-cinema-cream font-bold text-lg mb-1 uppercase">
                    {member.name}
                  </h3>
                  <p className="text-cinema-gold text-sm font-mono tracking-cinematic mb-4">
                    {member.role}
                  </p>

                  {/* Animated Line */}
                  <div className="mt-auto h-px w-full bg-gradient-to-r from-cinema-gold/0 via-cinema-gold/60 to-cinema-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Accent border on hover */}
                <div className="absolute inset-0 border-2 border-cinema-gold/0 group-hover:border-cinema-gold/30 pointer-events-none transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center"
        >
          <p className="text-cinema-muted text-base mb-6">
            Want to collaborate with our talented team?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="cinema-btn-solid">
              Get In Touch
            </a>
            <Link to="/careers" className="cinema-btn">
              Join Our Team
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
