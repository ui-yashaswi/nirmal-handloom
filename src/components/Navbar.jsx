import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiHeart, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'Collections', href: '#collections' },
        { name: 'New Arrivals', href: '#new-arrivals' },
        { name: 'About Us', href: '#about' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-effect py-4' : 'bg-royal-blue/95 backdrop-blur-md border-b border-white/10 py-6'
                }`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                {/* Logo */}
                <a href="#" className="text-2xl md:text-3xl font-playfair font-bold text-royal-gold tracking-wider">
                    Nirmal Saree
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex space-x-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-off-white hover:text-royal-gold transition-colors duration-300 font-lato tracking-wide text-sm uppercase"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Icons */}
                <div className="hidden md:flex items-center space-x-6">
                    <button className="text-off-white hover:text-royal-gold transition-colors">
                        <FiSearch size={20} />
                    </button>
                    <button className="text-off-white hover:text-royal-gold transition-colors">
                        <FiHeart size={20} />
                    </button>
                    <button className="text-off-white hover:text-royal-gold transition-colors relative">
                        <FiShoppingBag size={20} />
                        <span className="absolute -top-2 -right-2 bg-deep-red text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                            0
                        </span>
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-off-white hover:text-royal-gold"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-royal-blue/95 backdrop-blur-lg overflow-hidden"
                    >
                        <div className="flex flex-col items-center py-8 space-y-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-off-white hover:text-royal-gold text-lg font-playfair"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </a>
                            ))}
                            <div className="flex space-x-6 mt-4">
                                <FiSearch size={24} className="text-off-white" />
                                <FiHeart size={24} className="text-off-white" />
                                <FiShoppingBag size={24} className="text-off-white" />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
