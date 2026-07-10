'use client';

import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Starter',
    price: 49,
    features: [
      'Access to gym equipment',
      '2 group classes per month',
      'Locker room access',
      'Free parking',
    ],
    popular: false,
  },
  {
    name: 'Pro',
    price: 89,
    features: [
      'Unlimited gym access',
      'Unlimited group classes',
      'Personal trainer session (2/month)',
      'Nutrition consultation',
      'Towel service',
      'Priority booking',
    ],
    popular: true,
  },
  {
    name: 'Elite',
    price: 149,
    features: [
      'All Pro features',
      'Unlimited personal training',
      'Private locker',
      'Massage therapy (1/month)',
      'Guest passes (5/month)',
      'Exclusive events access',
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-heading text-white mb-4">
            MEMBERSHIP <span className="text-[#C6FF3D]">PLANS</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Choose the plan that fits your fitness journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className={`relative rounded-2xl p-8 border-2 transition-all ${
                plan.popular
                  ? 'bg-[#C6FF3D] border-[#C6FF3D] text-black'
                  : 'bg-[#0D0D0D] border-gray-800 hover:border-[#C6FF3D]'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-[#FF5A1F] text-white px-4 py-1 rounded-full text-sm font-bold">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <h3 className={`text-2xl font-heading mb-2 ${plan.popular ? 'text-black' : 'text-white'}`}>
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className={`text-5xl font-heading ${plan.popular ? 'text-black' : 'text-[#C6FF3D]'}`}>
                  ${plan.price}
                </span>
                <span className={`text-lg ${plan.popular ? 'text-black' : 'text-gray-400'}`}>
                  /month
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className={`flex items-start ${plan.popular ? 'text-black' : 'text-gray-300'}`}>
                    <svg className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-3 rounded-full font-heading font-bold transition-colors ${
                  plan.popular
                    ? 'bg-black text-white hover:bg-[#FF5A1F]'
                    : 'bg-[#C6FF3D] text-black hover:bg-[#FF5A1F] hover:text-white'
                }`}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
