import { motion } from "framer-motion";
import {
  staggerContainer,
  fadeUpVariant,
  scaleUpVariant,
} from "../../hooks/useReveal";
import teamImage1 from "../../assets/images/lakshit_profile.png";
import teamImage2 from "../../assets/images/team_mem_3.jpeg";
import teamImage3 from "../../assets/images/team_mem_krithika.jpeg";
import teamImage4 from "../../assets/images/team_mem_abdul_kani.jpeg";
import teamImage5 from "../../assets/images/team_mem_2.jpeg";
import teamImage6 from "../../assets/images/team_mem_mathan.jpeg";
import teamImage7 from "../../assets/images/team_mem_jayaP.jpeg";
import teamImage8 from "../../assets/images/SL_latest.png";
import teamImage9 from "../../assets/images/team_mem_01.png";
import teamImage10 from "../../assets/images/team_mem_selvin.jpeg";
import teamImage11 from "../../assets/images/new_joinee.jpeg";
import userIconImg from "../../assets/images/unknown_user_img.png";

const TEAM_MEMBERS = [
  {
    name: "SL SANTHOSH",
    role: "Business Development Executive",
    image: teamImage8,
    insta: "https://www.instagram.com/s.l.santhosh.official/",
  },
  {
    name: "KRITHIKA",
    role: "Chief Executive Manager",
    image: teamImage3,
    insta: "https://www.instagram.com/kae.here/",
  },
  {
    name: "JAYAPRADHA",
    role: "Social Media Manager",
    image: teamImage7,
    insta: "https://www.instagram.com/ft.jayyaa/",
  },
  {
    name: "LOKESH S",
    role: "Designer",
    image: teamImage2,
    insta: "https://www.instagram.com/lokeshsaraladevi/",
  },
  {
    name: "JOEL JEBAKUMAR P",
    role: "Editor",
    image: teamImage5,
    insta: "https://www.instagram.com/jooee__5490",
  },
  {
    name: "MATHAN KUMAR",
    role: "Editor",
    image: teamImage6,
    insta: "https://www.instagram.com/ft_maddy_75",
  },
  {
    name: "ABDUL KANI",
    role: "Chief Camera Man / Designer",
    image: teamImage4,
    insta: "https://www.instagram.com/shotby.abdul/",
  },
  {
    name: "RAFIQ ROSHAN",
    role: "Camera Man",
    image: teamImage9,
    insta: "https://www.instagram.com/the___rrm/",
  },
  {
    name: "B AARITBALA",
    role: "Music Director",
    image: teamImage11,
    insta: "https://www.instagram.com/aarit.official/",
  },
  {
    name: "SELVIN JUSTUS",
    role: "Intern",
    image: teamImage10,
    insta: "https://www.instagram.com/selvinjustus__/",
  },
];

export default function Team() {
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
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={index}
              variants={scaleUpVariant}
              className="group relative"
              role="link"
              tabIndex={0}
              onClick={() =>
                member.insta &&
                window.open(member.insta, "_blank", "noopener,noreferrer")
              }
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && member.insta) {
                  window.open(member.insta, "_blank", "noopener,noreferrer");
                }
              }}
            >
              {/* Card Container */}
              <div className="relative h-full flex flex-col overflow-hidden">
                {/* Image Container */}
                <div className="relative shrink-0 h-64 overflow-hidden border border-cinema-border bg-cinema-card cursor-pointer">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-cinema-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Info Section */}
                <div className="relative flex-1 flex flex-col bg-cinema-card border border-t-0 border-cinema-border p-6 transition-all duration-300 group-hover:bg-cinema-dark group-hover:border-cinema-gold/40">
                  <h3 className="text-cinema-cream font-bold text-lg mb-1">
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
          <a href="#contact" className="cinema-btn-solid">
            Get In Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
