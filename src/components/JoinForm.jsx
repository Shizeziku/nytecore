import { useState } from "react"
import { toast } from "react-hot-toast"
import { motion } from "framer-motion"
import { fadeUp, stagger } from "../lib/motion"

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
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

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
  ]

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
  ]

  const interestsOptions = [
    { value: "clubbing", label: "Clubbing & Nightclubs" },
    { value: "houseparties", label: "House Parties" },
    { value: "liveMusic", label: "Live Music & Concerts" },
    { value: "rooftop", label: "Rooftop Bars" },
    { value: "underground", label: "Underground Events" },
    { value: "all", label: "Everything Nightlife" }
  ]

  const frequencyOptions = [
    { value: "weekly", label: "Weekly (3+ times)" },
    { value: "biweekly", label: "Bi-weekly (1-2 times)" },
    { value: "monthly", label: "Monthly (2-3 times)" },
    { value: "occasional", label: "Occasionally" }
  ]

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (parseInt(formData.age) < 18) {
      toast.error("You must be 18 or older to join NYTECORE.")
      return
    }

    if (!formData.terms) {
      toast.error("Please agree to the Terms of Service and Privacy Policy")
      return
    }

    setIsSubmitting(true)

    setTimeout(() => {
      toast.success(`Welcome to NYTECORE, ${formData.fullName}! 🎉\nYou've successfully joined our community.`)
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
      })
      setIsSubmitting(false)
    }, 1500)
  }

  return (
    <motion.section
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="form-section"
      id="form"
      style={{
        padding: '5rem 5%',
        maxWidth: '800px',
        margin: '0 auto'
      }}
    >
      <motion.div 
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="form-container fade-in"
        style={{
          background: 'var(--card-bg)',
          borderRadius: '20px',
          padding: '3rem',
          border: '1px solid rgba(108, 78, 244, 0.1)',
          backdropFilter: 'blur(10px)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '5px', background: 'linear-gradient(to right, var(--primary), var(--accent))' }}></div>
        
        <h2 className="form-title" style={{
          fontSize: '2.2rem',
          marginBottom: '1.5rem',
          fontWeight: '700',
          background: 'linear-gradient(to right, var(--primary), var(--accent))',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          textAlign: 'center'
        }}>
          Join NYTECORE Community
        </h2>
        
        <p className="form-subtitle" style={{
          textAlign: 'center',
          color: 'var(--text-secondary)',
          marginBottom: '2.5rem',
          fontSize: '1.1rem'
        }}>
          Fill in your details to get personalized event recommendations and exclusive access
        </p>
        
        <form id="userForm" onSubmit={handleSubmit}>
          <div className="form-row" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="fullName" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                Full Name *
              </label>
              <input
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              />
            </div>
            
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="age" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                Age *
              </label>
              <input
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              />
            </div>
          </div>
          
          <div className="form-row" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="phone" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                Phone Number *
              </label>
              <input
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              />
            </div>
            
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                Email Address *
              </label>
              <input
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              />
            </div>
          </div>
          
          <div className="form-row" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="city" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                City *
              </label>
              <select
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              >
                <option value="" disabled>Select your city</option>
                {indianCities.map(city => (
                  <option key={city.value} value={city.value}>{city.label}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="state" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                State *
              </label>
              <select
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              >
                <option value="" disabled>Select your state</option>
                {indianStates.map(state => (
                  <option key={state.value} value={state.value}>{state.label}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-row" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="interests" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                Nightlife Interests
              </label>
              <select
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              >
                <option value="">Select your interests</option>
                {interestsOptions.map(interest => (
                  <option key={interest.value} value={interest.value}>{interest.label}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group" style={{ flex: 1, marginBottom: '1.5rem' }}>
              <label htmlFor="frequency" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text)', fontWeight: '500' }}>
                How often do you go out?
              </label>
              <select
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
                  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.1)'
                }}
              >
                <option value="">Select frequency</option>
                {frequencyOptions.map(freq => (
                  <option key={freq.value} value={freq.value}>{freq.label}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="form-checkbox" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '1.5rem', marginBottom: '2rem' }}>
            <input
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
          </div>
          
          <div className="form-checkbox" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '1.5rem', marginBottom: '2rem' }}>
            <input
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
          </div>
          
          <button type="submit" className="submit-button" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Processing...
              </>
            ) : (
              "Join NYTECORE Community"
            )}
          </button>
        </form>
      </motion.div>
    </motion.section>
  )
}