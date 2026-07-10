'use client';

import { motion } from 'framer-motion';

const programs = [
  {
    name: 'HIIT Burn',
    description: 'High-intensity interval training to maximize calorie burn and boost metabolism.',
    icon: '🔥',
  },
  {
    name: 'Strength Forge',
    description: 'Build lean muscle and increase strength with progressive weight training.',
    icon: '💪',
  },
  {
    name: 'Power Yoga',
    description: 'Enhance flexibility, balance, and mind-body connection in our yoga sessions.',
    icon: '🧘',
  },
  {
    name: 'Boxing Blast',
    description: 'Release stress and improve coordination with our high-energy boxing classes.',
    icon: '🥊',
  },
  {
    name: 'Spin Cycle',
    description: 'Indoor cycling classes set to motivating music for an intense cardio workout.',
    icon: '🚴',
  },
  {
    name: 'Core Crusher',
    description: 'Target your abs and build a strong, stable core with specialized exercises.',
    icon: '🎯',
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-white mb-4">
            OUR <span className="text-[#C6FF3D]">PROGRAMS</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose from our diverse range of classes designed to help you achieve your fitness goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="bg-[#1A1A1A] rounded-2xl p-8 border border-gray-800 hover:border-[#C6FF3D] transition-colors group"
            >
              <div className="text-5xl mb-4">{program.icon}</div>
              <h3 className="text-2xl font-heading text-white mb-3 group-hover:text-[#C6FF3D] transition-colors">
                {program.name}
              </h3>
              <p className="text-gray-400">{program.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
