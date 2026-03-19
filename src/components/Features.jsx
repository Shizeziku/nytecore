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

// Additional animation variants for scroll effects
const cardVariants = {
  hidden: { 
    opacity: 0,
    y: 50,
    scale: 0.9
  },
  visible: { 
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
      duration: 0.6
    }
  }
};

export default function Features() {
  return (
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="features"
      id="features"
      style={{
        padding: '5rem 5%',
        maxWidth: '1400px',
        margin: '0 auto',
        position: 'relative'
      }}
    >
      {/* Background decorative element */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1 }}
        style={{
          position: 'absolute',
          top: '20%',
          right: '0',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--primary), transparent 70%)',
          filter: 'blur(60px)',
          zIndex: -1
        }}
      />
      
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="section-title"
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
      
      <motion.div 
        className="features-grid"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginTop: '3rem'
        }}
      >
        {features.map((feature, index) => (
          <motion.div 
            key={feature.title}
            variants={cardVariants}
            whileHover={{ 
              y: -10,
              boxShadow: '0 20px 40px rgba(108, 78, 244, 0.3)',
              transition: { type: "spring", stiffness: 300 }
            }}
            className="feature-card"
            style={{
              background: 'var(--card-bg)',
              borderRadius: '20px',
              padding: '2rem',
              border: '1px solid rgba(108, 78, 244, 0.1)',
              backdropFilter: 'blur(10px)',
              position: 'relative',
              overflow: 'hidden',
              cursor: 'pointer'
            }}
          >
            {/* Animated gradient border on hover */}
            <motion.div
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.8 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '5px',
                background: 'linear-gradient(to right, var(--primary), var(--secondary), var(--accent))',
              }}
            />
            
            <motion.div 
              className="feature-icon"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
            >
              <i className={feature.icon} style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--accent)' }}></i>
            </motion.div>
            
            <motion.h3 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ fontSize: '1.5rem', marginBottom: '1rem', fontWeight: '600' }}
            >
              {feature.title}
            </motion.h3>
            
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', lineHeight: '1.6' }}
            >
              {feature.description}
            </motion.p>
            
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                width: '40px',
                height: '2px',
                background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                marginTop: '1rem'
              }}
            />
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}