import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import emailjs from "emailjs-com";
import "./contact.scss";

// Animation variants for text fade-in
const textVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, staggerChildren: 0.2 },
  }),
};

const Contact = () => {
  const ref = useRef();
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const [showPhone, setShowPhone] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  // Controls phone animation visibility (3 seconds)
  useEffect(() => {
    if (isInView) {
      setShowPhone(true);
      const timer = setTimeout(() => setShowPhone(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission using EmailJS
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs
      .send(
        "service_axoe33a", // ✅ Gmail service ID
        "template_owc41ja", // ✅ Template ID
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
        },
        "jtKuQxpIi48geueO2" // ✅ Public Key
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setStatus(""), 3000); // clear after 3s
        },
        (error) => {
          console.error(error);
          setStatus("❌ Failed to send message. Try again.");
          setTimeout(() => setStatus(""), 3000);
        }
      );
  };

  return (
    <div className="contact" ref={ref}>
      {/* Phone animation (visible for 3 seconds when section comes into view) */}
      {showPhone && (
        <motion.div
          className="phoneSvg"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.svg
            width="350"
            height="350"
            viewBox="0 0 24 24"
            fill="none"
            stroke="orange"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 
                     19.86 19.86 0 0 1-8.63-3.07 
                     19.5 19.5 0 0 1-6-6 
                     19.86 19.86 0 0 1-3.07-8.63 
                     A2 2 0 0 1 4.11 2h3a2 2 0 0 1 
                     2 1.72c.12.81.37 1.6.72 2.34a2 
                     2 0 0 1-.45 2.11l-1.27 1.27a16 
                     16 0 0 0 6 6l1.27-1.27a2 2 0 0 
                     1 2.11-.45c.74.35 1.53.6 2.34.72A2 
                     2 0 0 1 22 16.92z" />
          </motion.svg>
        </motion.div>
      )}

      {/* Show form and text after 3 seconds */}
      {!showPhone && (
        <motion.div
          className="contentContainer"
          variants={textVariants}
          custom={0.1}
          initial="hidden"
          animate="visible"
        >
          <div className="textContainer">
            <motion.h1 variants={textVariants}>Let's work together</motion.h1>

            <motion.div className="item" variants={textVariants}>
              <h2>Mail</h2>
              <span>msnawfal007@gmail.com</span>
            </motion.div>

            <motion.div className="item" variants={textVariants}>
              <h2>Address</h2>
              <span>Hello Street, New York</span>
            </motion.div>

            <motion.div className="item" variants={textVariants}>
              <h2>Phone</h2>
              <span>+1 234 567890</span>
            </motion.div>
          </div>

          <motion.div className="formContainer" variants={textVariants}>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                placeholder="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <textarea
                rows={8}
                placeholder="Message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
              />
              <button type="submit">Submit</button>
              {status && <p className="status">{status}</p>}
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Contact;
