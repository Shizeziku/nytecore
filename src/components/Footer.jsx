import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { 
  faInstagram, 
  faTwitter, 
  faFacebookF, 
  faTiktok, 
  faWhatsapp 
} from "@fortawesome/free-brands-svg-icons"

export default function Footer() {
  return (
    <footer className="footer bg-nytecore-dark-light py-12 border-t border-nytecore-primary/20">
      <div className="container mx-auto px-[5%]">
        <div className="footer-content flex flex-col md:flex-row justify-between gap-8 mb-8">
          <div className="footer-info flex-1">
            <div className="footer-logo text-2xl font-extrabold mb-4 text-gradient-primary">
              NYTECORE
            </div>
            <p className="text-nytecore-text-secondary max-w-xs mb-6">
              Your all-access pass to the pulse of your city's nightlife.
            </p>
            <div className="social-icons flex gap-3">
              {[
                { icon: faInstagram, label: 'Instagram' },
                { icon: faTwitter, label: 'Twitter' },
                { icon: faFacebookF, label: 'Facebook' },
                { icon: faTiktok, label: 'TikTok' },
                { icon: faWhatsapp, label: 'WhatsApp' },
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-nytecore-primary/10 text-nytecore-text hover:bg-nytecore-primary hover:text-white transition-all"
                  aria-label={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="footer-links flex flex-wrap gap-8">
            <div className="footer-column">
              <h4 className="text-nytecore-text font-semibold mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Features</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Pricing</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">API</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Documentation</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4 className="text-nytecore-text font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#about" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">About</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Blog</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Careers</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Press</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4 className="text-nytecore-text font-semibold mb-4">Support</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Help Center</a></li>
                <li><a href="#community" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Community</a></li>
                <li><a href="#form" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Join Us</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            
            <div className="footer-column">
              <h4 className="text-nytecore-text font-semibold mb-4">Indian Cities</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Mumbai</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Delhi</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Bangalore</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">Hyderabad</a></li>
                <li><a href="#" className="text-nytecore-text-secondary hover:text-nytecore-accent transition-colors">More Cities</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="copyright text-center pt-8 border-t border-white/5 text-nytecore-text-secondary text-sm">
          © 2026 NYTECORE. All rights reserved. | Designed for nightlife enthusiasts across India.
        </div>
      </div>
    </footer>
  )
}