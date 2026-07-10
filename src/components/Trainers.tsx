'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const trainers = [
  {
    name: 'Marcus Johnson',
    specialty: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
  },
  {
    name: 'Sarah Chen',
    specialty: 'HIIT & Cardio',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
  },
  {
    name: 'Mike Rodriguez',
    specialty: 'Boxing & MMA',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&q=80',
  },
  {
    name: 'Emma Williams',
    specialty: 'Yoga & Flexibility',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-white mb-4">
            ELITE <span className="text-[#C6FF3D]]">TRAINERS</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Work with the best in the industry to achieve your fitness goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  width={400}
                  height={500}
                  className="object-cover w-full h-80 transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent opacity-60" />
              </div>
              <h3 className="text-xl font-heading text-white mb-1 group-hover:text-[#C6FF3D] transition-colors">
                {trainer.name}
              </h3>
              <p className="text-gray-400">{trainer.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
