import { motion } from "framer-motion";
import { 
  Tv, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Wifi, 
  Settings, 
  CheckCircle, 
  Star, 
  Phone, 
  Mail, 
  MapPin 
} from "lucide-react";

export default function App() {
  const services = [
    { 
      icon: Tv, 
      title: "TV Support", 
      description: "Struggling with setup, picture issues, or connectivity? We've got you covered." 
    },
    { 
      icon: Monitor, 
      title: "Computer Assistance", 
      description: "Slow performance, software glitches, or startup problems? Let us diagnose and fix." 
    },
    { 
      icon: Smartphone, 
      title: "Mobile Device Support", 
      description: "Troubleshooting common smartphone and tablet issues." 
    },
    { 
      icon: Tablet, 
      title: "Smart Device Help", 
      description: "Wi-Fi connectivity, app issues, or device pairing? We make your smart home smarter." 
    }
  ];

  const howItWorks = [
    {
      step: 1,
      icon: Settings,
      title: "Describe Your Issue",
      description: "Tell us what's wrong with your device."
    },
    {
      step: 2,
      icon: Wifi,
      title: "Connect with a Tech",
      description: "Our friendly T1 support specialists will guide you."
    },
    {
      step: 3,
      icon: CheckCircle,
      title: "Resolution",
      description: "Get your device back to working order quickly."
    }
  ];

  const testimonials = [
    {
      quote: "TechEase fixed my smart TV connectivity issues in under 10 minutes! The technician was patient and explained everything clearly.",
      name: "Sarah J.",
      rating: 5
    },
    {
      quote: "My laptop was running so slow I thought I needed a new one. TechEase diagnosed and fixed it remotely - works like new!",
      name: "Michael T.",
      rating: 5
    },
    {
      quote: "Finally found a tech support service that actually understands smart home devices. Resolved my thermostat issues in one call.",
      name: "David L.",
      rating: 4
    }
  ];

  const commonIssues = [
    "No power", "Slow performance", "Connectivity problems", 
    "Software errors", "Setup assistance", "Basic troubleshooting"
  ];

  return (
    <div className="font-sans bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-sky-50 to-blue-100">
        <div className="absolute inset-0 bg-[url('https://placehold.co/1920x1080/sky-200/sky-50?text=Devices&font=montserrat')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Your Everyday Electronics, <span className="text-sky-600">Running Smoothly Again!</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-700 mb-10 max-w-2xl"
            >
              Fast, reliable T1 tech support for TVs, computers, smart devices, and more. Get help now!
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <a 
                href="#contact" 
                className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-medium py-3 px-8 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Support
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive T1 support for all your everyday electronics
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="bg-sky-100 w-14 h-14 rounded-lg flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-sky-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-sky-50 rounded-2xl p-8 max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Common Issues We Resolve</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {commonIssues.map((issue, index) => (
                <span 
                  key={index}
                  className="bg-white text-sky-700 px-4 py-2 rounded-full font-medium border border-sky-100 shadow-sm"
                >
                  {issue}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple, straightforward support in just three easy steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {howItWorks.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-sm text-center h-full">
                  <div className="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center mx-auto mb-6">
                    <step.icon className="w-8 h-8 text-sky-600" />
                  </div>
                  <div className="text-sky-600 font-bold text-3xl mb-3">Step {step.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose TechEase Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The smart choice for reliable, professional tech support
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              "Expert T1 Support Technicians",
              "Fast Response Times",
              "Affordable & Transparent Pricing",
              "Satisfaction Guaranteed",
              "Support for Major Brands",
              "24/7 Availability",
              "Remote & In-Home Options",
              "No Hidden Fees"
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex items-start"
              >
                <div className="flex-shrink-0 mt-1">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                <p className="ml-4 text-gray-700 font-medium">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real experiences from satisfied customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < testimonial.rating ? 'text-amber-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6 line-clamp-3">"{testimonial.quote}"</p>
                <div className="font-semibold text-gray-900">- {testimonial.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get Support Today</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Reach out to our support team for immediate assistance
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Form</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">Device Type</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500">
                      <option>Select device</option>
                      <option>TV</option>
                      <option>Computer/Laptop</option>
                      <option>Smartphone</option>
                      <option>Tablet</option>
                      <option>Smart Home Device</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Describe Your Issue</label>
                  <textarea 
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    placeholder="Please describe the problem you're experiencing..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-medium py-3 px-8 rounded-lg text-lg transition-all duration-300"
                >
                  Request Support
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="bg-sky-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Phone Support</h4>
                      <a href="tel:1-800-555-1234" className="text-sky-100 hover:text-white transition-colors">1-800-555-1234</a>
                      <p className="mt-1 text-sky-100">Mon-Fri: 9 AM - 7 PM, Sat: 10 AM - 4 PM</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email Support</h4>
                      <a href="mailto:support@techease.com" className="text-sky-100 hover:text-white transition-colors">support@techease.com</a>
                      <p className="mt-1 text-sky-100">Response within 24 hours</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Service Area</h4>
                      <p className="text-sky-100">Nationwide remote support<br />In-home service in select metro areas</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Operating Hours</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">9 AM - 7 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium">10 AM - 4 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium text-gray-500">Closed</span>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-sky-50 rounded-lg">
                  <p className="font-medium text-sky-800">Emergency support available 24/7 for critical issues</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4">TechEase Solutions</h3>
              <p className="text-gray-400 mb-6">
                Providing reliable T1 technical support for everyday electronics since 2015.
              </p>
              <div className="flex space-x-4">
                {["Facebook", "Twitter", "Instagram", "LinkedIn"].map((social, index) => (
                  <a 
                    key={index} 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors"
                    aria-label={social}
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Services</h4>
              <ul className="space-y-3">
                {["TV Support", "Computer Assistance", "Mobile Support", "Smart Devices", "Remote Support"].map((service, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{service}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-3">
                {["About Us", "Careers", "Blog", "Press", "Partners"].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-3">
                {["Privacy Policy", "Terms of Service", "Refund Policy", "Cookie Policy"].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} TechEase Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}