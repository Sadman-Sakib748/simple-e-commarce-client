import React from 'react';
import HeroSection from '../Page/HeroSection/HeroSection';
import FeaturesSection from '../Page/FeaturesSection/FeaturesSection';
import CategoriesSection from '../Page/CategoriesSection/CategoriesSection';
import FeaturedProductsSection from '../Page/FeaturedProductsSection/FeaturedProductsSection';

const Home = () => {
    return (
        <div>
            <HeroSection />
            <FeaturesSection />
            <CategoriesSection />
            <FeaturedProductsSection />
        </div>
    );
};

export default Home;