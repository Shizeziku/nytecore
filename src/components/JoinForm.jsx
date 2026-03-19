import { useState } from "react";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function JoinForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    phone: "",
    email: "",
    city: "",
    state: "",
    interests: "",
    frequency: "",
    whatsappUpdates: true,
    terms: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const indianCities = [
    { value: "mumbai", label: "Mumbai" },
    { value: "delhi", label: "Delhi" },
    { value: "bangalore", label: "Bangalore" },
    { value: "hyderabad", label: "Hyderabad" },
    { value: "chennai", label: "Chennai" },
    { value: "kolkata", label: "Kolkata" },
    { value: "pune", label: "Pune" },
    { value: "jaipur", label: "Jaipur" },
    { value: "goa", label: "Goa" },
    { value: "other", label: "Other" }
  ];

  const indianStates = [
    { value: "maharashtra", label: "Maharashtra" },
    { value: "delhi", label: "Delhi" },
    { value: "karnataka", label: "Karnataka" },
    { value: "telangana", label: "Telangana" },
    { value: "tamilnadu", label: "Tamil Nadu" },
    { value: "westbengal", label: "West Bengal" },
    { value: "rajasthan", label: "Rajasthan" },
    { value: "gujarat", label: "Gujarat" },
    { value: "goa", label: "Goa" },
    { value: "kerala", label: "Kerala" },
    { value: "other", label: "Other" }
  ];

  const interestsOptions = [
    { value: "clubbing", label: "Clubbing & Nightclubs" },
    { value: "houseparties", label: "House Parties" },
    { value: "liveMusic", label: "Live Music & Concerts" },
    { value: "rooftop", label: "Rooftop Bars" },
    { value: "underground", label: "Underground Events" },
    { value: "all", label: "Everything Nightlife" }
  ];

  const frequencyOptions = [
    { value: "weekly", label: "Weekly (3+ times)" },
    { value: "biweekly", label: "Bi-weekly (1-2 times)" },
    { value: "monthly", label: "Monthly (2-3 times)" },
    { value: "occasional", label: "Occasionally" }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (parseInt(formData.age) < 18) {
      toast.error("You must be 18 or older to join NYTECORE.");
      return;
    }

    if (!formData.terms) {
      toast.error("Please agree to the Terms of Service and Privacy Policy");
      return;
    }

    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success(`Welcome to NYTECORE, ${formData.fullName}! 🎉\nYou've successfully joined our community.`);
      setFormData({
        fullName: "",
        age: "",
        phone: "",
        email: "",
        city: "",
        state: "",
        interests: "",
        frequency: "",
        whatsappUpdates: true,
        terms: false,
      });
      setIsSubmitting(false);
      setCurrentStep(1);
    }, 1500);
  };

  // Animation variants
  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.5
      }
    },
    exit: {
      opacity: 0,
      x: 20,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="form-section"
      id="form"
      style={{
        padding: '5rem 5%',
        maxWidth: '800px',
        margin: '0 auto'
      }}
    >
      <motion.div 
        variants={formVariants}
        className="form-container"
        style={{
          background: 'var(--card-bg)',
          borderRadius: '20px',
          padding: '3rem',
          border: '1px solid rgba(108, 78, 244, 0.1)',
          backdropFilter: 'blur(10px)',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
        }}
      >
        {/* Animated gradient line */}
        <motion.div
          initial={{ x: '-100%' }}
          whileInView={{ x: '100%' }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '5px',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
          }}
        />
        
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="form-title"
          style={{
            fontSize: '2.2rem',
            marginBottom: '1rem',
            fontWeight: '700',
            background: 'linear-gradient(to right, var(--primary), var(--accent))',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
            textAlign: 'center'
          }}
        >
          Join NYTECORE Community
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="form-subtitle"
          style={{
            textAlign: 'center',
            color: 'var(--text-secondary)',
            marginBottom: '2rem',
            fontSize: '1.1rem'
          }}
        >
          Fill in your details to get personalized event recommendations and exclusive access
        </motion.p>

        {/* Progress indicator */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            height: '4px',
            background: 'rgba(108, 78, 244, 0.2)',
            borderRadius: '2px',
            marginBottom: '2rem',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <motion.div
            initial={{ x: '-100%' }}
            whileInView={{ x: '0%' }}
            transition={{ delay: 0.6, duration: 0.8 }}
            style={{
              width: '33.33%',
              height: '100%',
              background: 'linear-gradient(to right, var(--primary), var(--accent))',
              borderRadius: '2px'
            }}
          />
        </motion.div>
        
        <form id="userForm" onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              variants={stepVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {currentStep === 1 && (
                <>
                  <div className="form-row" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <motion.div 
                      className="form-group" 
                      style={{ flex: 1, marginBottom: '1.5rem' }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label htmlFor="fullName" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                        Full Name *
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: 'rgba(10, 11, 20, 0.7)',
                          border: '1px solid rgba(108, 78, 244, 0.3)',
                          borderRadius: '10px',
                          color: 'var(--text)',
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                      />
                    </motion.div>
                    
                    <motion.div 
                      className="form-group" 
                      style={{ flex: 1, marginBottom: '1.5rem' }}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <label htmlFor="age" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                        Age *
                      </label>
                      <motion.input
                        whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="18"
                        max="60"
                        placeholder="18+"
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: 'rgba(10, 11, 20, 0.7)',
                          border: '1px solid rgba(108, 78, 244, 0.3)',
                          borderRadius: '10px',
                          color: 'var(--text)',
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                      />
                    </motion.div>
                  </div>
                  
                  <motion.div 
                    className="form-group" 
                    style={{ marginBottom: '1.5rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label htmlFor="phone" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                      Phone Number *
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      pattern="[0-9]{10}"
                      required
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(10, 11, 20, 0.7)',
                        border: '1px solid rgba(108, 78, 244, 0.3)',
                        borderRadius: '10px',
                        color: 'var(--text)',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </motion.div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <motion.div 
                    className="form-group" 
                    style={{ marginBottom: '1.5rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                  >
                    <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                      Email Address *
                    </label>
                    <motion.input
                      whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                      style={{
                        width: '100%',
                        padding: '1rem',
                        background: 'rgba(10, 11, 20, 0.7)',
                        border: '1px solid rgba(108, 78, 244, 0.3)',
                        borderRadius: '10px',
                        color: 'var(--text)',
                        fontSize: '1rem',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </motion.div>
                  
                  <div className="form-row" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <motion.div 
                      className="form-group" 
                      style={{ flex: 1, marginBottom: '1.5rem' }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label htmlFor="city" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                        City *
                      </label>
                      <motion.select
                        whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: 'rgba(10, 11, 20, 0.7)',
                          border: '1px solid rgba(108, 78, 244, 0.3)',
                          borderRadius: '10px',
                          color: 'var(--text)',
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <option value="" disabled>Select your city</option>
                        {indianCities.map(city => (
                          <option key={city.value} value={city.value}>{city.label}</option>
                        ))}
                      </motion.select>
                    </motion.div>
                    
                    <motion.div 
                      className="form-group" 
                      style={{ flex: 1, marginBottom: '1.5rem' }}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <label htmlFor="state" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                        State *
                      </label>
                      <motion.select
                        whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                        id="state"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: 'rgba(10, 11, 20, 0.7)',
                          border: '1px solid rgba(108, 78, 244, 0.3)',
                          borderRadius: '10px',
                          color: 'var(--text)',
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <option value="" disabled>Select your state</option>
                        {indianStates.map(state => (
                          <option key={state.value} value={state.value}>{state.label}</option>
                        ))}
                      </motion.select>
                    </motion.div>
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <div className="form-row" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                    <motion.div 
                      className="form-group" 
                      style={{ flex: 1, marginBottom: '1.5rem' }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                    >
                      <label htmlFor="interests" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                        Nightlife Interests
                      </label>
                      <motion.select
                        whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                        id="interests"
                        name="interests"
                        value={formData.interests}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: 'rgba(10, 11, 20, 0.7)',
                          border: '1px solid rgba(108, 78, 244, 0.3)',
                          borderRadius: '10px',
                          color: 'var(--text)',
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <option value="">Select your interests</option>
                        {interestsOptions.map(interest => (
                          <option key={interest.value} value={interest.value}>{interest.label}</option>
                        ))}
                      </motion.select>
                    </motion.div>
                    
                    <motion.div 
                      className="form-group" 
                      style={{ flex: 1, marginBottom: '1.5rem' }}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <label htmlFor="frequency" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                        How often do you go out?
                      </label>
                      <motion.select
                        whileFocus={{ scale: 1.02, borderColor: 'var(--primary)' }}
                        id="frequency"
                        name="frequency"
                        value={formData.frequency}
                        onChange={handleChange}
                        style={{
                          width: '100%',
                          padding: '1rem',
                          background: 'rgba(10, 11, 20, 0.7)',
                          border: '1px solid rgba(108, 78, 244, 0.3)',
                          borderRadius: '10px',
                          color: 'var(--text)',
                          fontSize: '1rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        <option value="">Select frequency</option>
                        {frequencyOptions.map(freq => (
                          <option key={freq.value} value={freq.value}>{freq.label}</option>
                        ))}
                      </motion.select>
                    </motion.div>
                  </div>
                  
                  <motion.div 
                    className="form-checkbox" 
                    style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '1.5rem', marginBottom: '2rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <motion.input
                      whileTap={{ scale: 0.9 }}
                      type="checkbox"
                      id="whatsappUpdates"
                      name="whatsappUpdates"
                      checked={formData.whatsappUpdates}
                      onChange={handleChange}
                      style={{ width: '18px', height: '18px' }}
                    />
                    <label htmlFor="whatsappUpdates" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      I want to receive updates on WhatsApp
                    </label>
                  </motion.div>
                  
                  <motion.div 
                    className="form-checkbox" 
                    style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '1.5rem', marginBottom: '2rem' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <motion.input
                      whileTap={{ scale: 0.9 }}
                      type="checkbox"
                      id="terms"
                      name="terms"
                      checked={formData.terms}
                      onChange={handleChange}
                      required
                      style={{ width: '18px', height: '18px' }}
                    />
                    <label htmlFor="terms" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      I agree to the <a href="#" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Terms of Service</a> and <a href="#" style={{ color: 'var(--accent)', textDecoration: 'none' }}>Privacy Policy</a> *
                    </label>
                  </motion.div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation buttons */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            {currentStep > 1 && (
              <motion.button
                type="button"
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="secondary-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  flex: 1,
                  padding: '1rem',
                  borderRadius: '10px',
                  border: '2px solid var(--primary)',
                  background: 'transparent',
                  color: 'var(--text)',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Previous
              </motion.button>
            )}
            
            {currentStep < 3 ? (
              <motion.button
                type="button"
                onClick={() => setCurrentStep(prev => prev + 1)}
                className="cta-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  flex: 1,
                  padding: '1rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(to right, var(--primary), var(--accent))',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Next
              </motion.button>
            ) : (
              <motion.button
                type="submit"
                className="submit-button"
                disabled={isSubmitting}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  flex: 1,
                  padding: '1rem',
                  borderRadius: '10px',
                  border: 'none',
                  background: 'linear-gradient(to right, var(--primary), var(--accent))',
                  color: 'white',
                  fontWeight: '600',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <i className="fas fa-spinner"></i> Processing...
                  </motion.div>
                ) : (
                  "Join NYTECORE Community"
                )}
              </motion.button>
            )}
          </div>
        </form>
      </motion.div>
    </motion.section>
  );
}