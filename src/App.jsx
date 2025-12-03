import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Categories from './components/Categories';
import ProductCard from './components/ProductCard';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import { products } from './data';

function App() {
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div className="bg-royal-blue min-h-screen text-off-white selection:bg-royal-gold selection:text-royal-blue font-lato">
            <Navbar />
            <Hero />
            <Features />
            <Categories />

            {/* Featured Products Section */}
            <section id="new-arrivals" className="py-20 px-6 container mx-auto">
                <div className="text-center mb-16">
                    <h3 className="text-royal-gold font-lato uppercase tracking-widest mb-2">New Arrivals</h3>
                    <h2 className="text-4xl md:text-5xl font-playfair text-off-white">Trending This Season</h2>
                    <div className="w-24 h-1 bg-royal-gold mx-auto mt-6"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            onOpen={setSelectedProduct}
                        />
                    ))}
                </div>
            </section>

            <Reviews />
            <Footer />

            {/* Product Modal */}
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </div>
    );
}

export default App;
