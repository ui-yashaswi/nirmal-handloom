import React from 'react';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiEye, FiHeart } from 'react-icons/fi';

const ProductCard = ({ product, onOpen }) => {
    return (
        <motion.div
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-sm overflow-hidden hover:shadow-2xl transition-all duration-300"
        >
            {/* Image Container */}
            <div className="relative h-80 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Discount Badge */}
                {product.discount > 0 && (
                    <div className="absolute top-4 left-4 bg-deep-red text-white text-xs font-bold px-3 py-1 rounded-sm">
                        -{product.discount}%
                    </div>
                )}

                {/* Hover Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <button
                        onClick={() => onOpen(product)}
                        className="p-3 bg-white text-royal-blue rounded-full hover:bg-royal-gold hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
                    >
                        <FiEye size={20} />
                    </button>
                    <button className="p-3 bg-white text-royal-blue rounded-full hover:bg-royal-gold hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100">
                        <FiShoppingBag size={20} />
                    </button>
                    <button className="p-3 bg-white text-royal-blue rounded-full hover:bg-royal-gold hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-150">
                        <FiHeart size={20} />
                    </button>
                </div>
            </div>

            {/* Details */}
            <div className="p-4 text-center">
                <p className="text-xs text-royal-gold uppercase tracking-wider mb-1">{product.category}</p>
                <h3 className="text-lg font-playfair text-off-white mb-2 group-hover:text-royal-gold transition-colors">
                    {product.name}
                </h3>
                <div className="flex justify-center items-center space-x-3">
                    <span className="text-lg font-bold text-off-white">₹{product.price.toLocaleString()}</span>
                    {product.discount > 0 && (
                        <span className="text-sm text-gray-400 line-through">
                            ₹{Math.round(product.price * (1 + product.discount / 100)).toLocaleString()}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
