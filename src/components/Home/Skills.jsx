import React from 'react';
import ExpertiseSection from '../SkillsSection/ExpertiseSection';
import TechnicalSkillsSection from '../SkillsSection/TechnicalSkillsSection';
import CertificationsSection from '../SkillsSection/CertificationsSection';
import HireMeCTASection from '../SkillsSection/HireMeCTASection';


const Skills = () => {
    return (
        <div>
            <ExpertiseSection />
            <TechnicalSkillsSection />
            <CertificationsSection />
            <HireMeCTASection />
        </div>
    );
};

export default Skills;