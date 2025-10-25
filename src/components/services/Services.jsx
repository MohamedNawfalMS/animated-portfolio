import "./services.scss";
import { useRef } from "react";
import { animate, motion,useInView, stagger } from "framer-motion";

const variants = {
  initial:{
    x:-500,
    y:100,
    opacity:0,
  },
  animate:{
    x:0,
    y:0,
    opacity:1,
    transition:{
      duration:1,
      staggerChildren:0.1,
  },
 },
};

const Services = () => {
  const ref =useRef()
  const isInView = useInView(ref,{margin:"-100px"})

  return (
    <motion.div 
    className="services"
     variants={variants} 
     initial="initial"
      /* animate="animate" */
      /* whileInView="animate" */
      ref={ref}
      animate={isInView && "animate"}
    >
      <motion.div className="textContainer">
        <p>
          I focus on helping your brand grow
          <br /> and move forward
        </p>
        <hr />
      </motion.div>

      <motion.div className="titleContainer" variants={variants}>
        <div className="title">
          <img src="/people.webp" alt="Team" />
          <h1>
            <motion.b whileHover={{color:"orange"}}>Unique</motion.b> Ideas
          </h1>
        </div>
        <div className="title">
          <h1>
            <motion.b whileHover={{color:"orange"}}>For your</motion.b> business
          </h1>
          <button>WHAT WE DO?</button>
        </div>
      </motion.div>

      <motion.div className="listContainer" variants={variants}>
        {["Branding", "Design", "Development", "Marketing"].map((title, i) => (
          <motion.div
            key={i}
            className="box"
            whileHover={{
              scale: 1.05,
              background: "rgba(255,255,255,0.08)", // ✅ subtle glassy layer
              boxShadow: "0 8px 25px rgba(255,165,0,0.25)",
              transition: { duration: 0.3 },
            }}
          >
            <h2>{title}</h2>
            <p>
              {title === "Branding" &&
                "Creating a unique image and identity for your brand that sets you apart from the competition."}
              {title === "Design" &&
                "Transforming creative ideas into visually appealing digital experiences that captivate your audience."}
              {title === "Development" &&
                "Building modern, scalable, and responsive web applications tailored to your business needs."}
              {title === "Marketing" &&
                "Helping your brand reach a wider audience through effective digital marketing strategies."}
            </p>
            <button>Go</button>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Services;
