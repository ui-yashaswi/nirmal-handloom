import React from 'react';
import { motion } from 'framer-motion';
import { reviews } from '../data';
import { FiStar } from 'react-icons/fi';

const Reviews = () => {
    return (
        <section className="py-20 px-6 bg-royal-blue relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-royal-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="container mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h3 className="text-royal-gold font-lato uppercase tracking-widest mb-2">Testimonials</h3>
                    <h2 className="text-4xl md:text-5xl font-playfair text-off-white">What Our Clients Say</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-white/5 backdrop-blur-md p-8 rounded-sm border border-white/10 hover:border-royal-gold/30 transition-colors"
                        >
                            <div className="flex text-royal-gold mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <FiStar key={i} className="fill-current" />
                                ))}
                            </div>
                            <p className="text-gray-300 font-lato italic mb-6">"{review.comment}"</p>
                            <div>
                                <h4 className="text-xl font-playfair text-off-white">{review.name}</h4>
                                <p className="text-sm text-gray-500">{review.location}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;
