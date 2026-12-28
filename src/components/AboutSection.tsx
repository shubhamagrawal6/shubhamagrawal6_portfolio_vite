import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="min-h-screen py-20 px-6 flex items-center">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-white mb-12"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 space-y-6 text-gray-200"
        >
          <p>
            I'm a software engineer who enjoys building systems that solve complex problems at scale. 
            My work sits at the intersection of backend engineering, distributed systems, and cloud infrastructure, 
            with a focus on building software that is reliable, performant, and maintainable.
          </p>
          
          <p>
            Currently, I'm a System Development Engineer at Amazon, where I work on cloud-native platforms and 
            internal engineering systems. My work spans backend development with Python and FastAPI, AWS infrastructure, 
            automation, service integrations, and building reliable workflows that scale.
          </p>

          <p>
            Previously, at Oracle Financial Services, I worked on Java-based microservices, API security, and large-scale 
            access management systems. Some of the problems I've tackled include redesigning an RBAC architecture spanning 
            approximately 600 microservices and 8,000+ APIs, enabling SCIM-based migration for around 10,000 users, 
            and improving a core account-creation API from 4 seconds to 500 milliseconds through caching and database optimizations.
          </p>

          <p>
            I particularly enjoy engineering challenges that go beyond writing code like understanding system bottlenecks, 
            designing reliable service interactions, improving performance, and finding ways to simplify complex architectures.
          </p>

          <p>
            When I'm not coding, you can find me exploring new technologies, contributing to 
            open-source projects, or learning about the latest trends in cloud computing and 
            artificial intelligence.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
