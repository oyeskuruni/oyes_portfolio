import React from 'react';
import PortfolioHeaderSection from '../../components/PortfolioSection/PortfolioHeaderSection';
import PortfolioSection from '../../components/PortfolioSection/PortfolioSection';
import ResultsCTASection from '../../components/PortfolioSection/ResultsCTASection';

const PortfolioPage = () => {
    return (
        <div>
            <PortfolioHeaderSection />
            <PortfolioSection />
            <ResultsCTASection />
        </div>
    );
};

export default PortfolioPage;