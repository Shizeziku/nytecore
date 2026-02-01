import { motion } from "framer-motion";
import { fadeUp, stagger } from "../lib/motion";

const features = [
  {
    icon: "fas fa-map-marker-alt",
    title: "Discover Nightlife Events",
    description: "Find the hottest clubs, bars, and nightlife events happening near you. Never miss out on the party again with real-time updates and personalized recommendations."
  },
  {
    icon: "fas fa-home",
    title: "Find & Host House Parties",
    description: "Discover authentic house parties around you or become the host and create your own gatherings. Connect with like-minded people and expand your social circle."
  },
  {
    icon: "fas fa-chart-line",
    title: "Club with Live Data",
    description: "Get real-time information on wait times, cover charges, crowd levels, and music vibe before you arrive. Make informed decisions and optimize your night out."
  },
  {
    icon: "fas fa-compass",
    title: "Explore Activities",
    description: "Find unique activities that match your interests. From rooftop bars to underground music scenes, discover experiences that go beyond the typical night out."
  }
];

export default function Features() {
  return (
    <motion.section 
      variants={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="features"
      id="features"
    >
      <motion.h2 
        variants={fadeUp}
        className="section-title fade-in"
        style={{
          textAlign: 'center',
          fontSize: '2.5rem',
          fontWeight: '700',
          marginBottom: '3rem',
          background: 'linear-gradient(to right, var(--primary), var(--secondary))',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent'
        }}
      >
        Powerful Features
      </motion.h2>
      
      <div className="features-grid">
        {features.map((feature, index) => (
          <motion.div 
            key={feature.title}
            variants={fadeUp}
            className={`feature-card fade-in ${index === 1 ? 'delay-1' : index === 2 ? 'delay-2' : index === 3 ? 'delay-3' : ''}`}
          >
            <div className="feature-icon">
              <i className={feature.icon} style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}></i>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}>{feature.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}