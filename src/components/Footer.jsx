import React from 'react';
import { FiInstagram, FiFacebook, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="bg-[#0a0f1c] text-off-white pt-20 pb-10 border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-playfair font-bold text-royal-gold">Nirmal Saree</h2>
                        <p className="text-gray-400 font-lato text-sm leading-relaxed">
                            Preserving the heritage of Indian handlooms. We bring you the finest collection of authentic sarees, woven with love and tradition.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-royal-gold transition-colors"><FiInstagram size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-royal-gold transition-colors"><FiFacebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-royal-gold transition-colors"><FiTwitter size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-playfair font-bold mb-6">Quick Links</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-royal-gold transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-royal-gold transition-colors">Our Collections</a></li>
                            <li><a href="#" className="hover:text-royal-gold transition-colors">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-royal-gold transition-colors">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-playfair font-bold mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex items-start space-x-3">
                                <FiMapPin className="mt-1 text-royal-gold" />
                                <span>123, Saree Market, Varanasi, Uttar Pradesh, India</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FiPhone className="text-royal-gold" />
                                <span>+91 98765 43210</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <FiMail className="text-royal-gold" />
                                <span>hello@nirmalsaree.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-playfair font-bold mb-6">Newsletter</h3>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to get updates on new arrivals and special offers.</p>
                        <form className="flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="bg-white/5 border border-white/10 px-4 py-3 rounded-sm focus:outline-none focus:border-royal-gold text-sm"
                            />
                            <button className="bg-royal-gold text-royal-blue font-bold py-3 px-4 rounded-sm hover:bg-white transition-colors">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                    <p>&copy; 2025 Nirmal Saree. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-royal-gold">Privacy Policy</a>
                        <a href="#" className="hover:text-royal-gold">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
