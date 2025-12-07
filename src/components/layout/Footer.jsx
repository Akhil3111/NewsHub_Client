// client/src/components/layout/Footer.jsx
import React from 'react';
import styled, { keyframes } from 'styled-components';
import { colors, sizes } from '../../styles/variables';

// Define the animation keyframes
const floatAnimation = keyframes`
    0% { transform: translateY(0px); opacity: 0.8; }
    50% { transform: translateY(-3px); opacity: 1; }
    100% { transform: translateY(0px); opacity: 0.8; }
`;

const Footer = () => {
    return (
        <FooterContainer>
            <p>&copy; {new Date().getFullYear()} NewsHub. Unified Digital Newspaper Platform.</p>
            <AnimatedText>
                <StarEmoji>★</StarEmoji> AI-Powered Insights for Smarter News Consumption.
            </AnimatedText>
        </FooterContainer>
    );
};

// --- Styled Components for Footer ---

const FooterContainer = styled.footer`
    background-color: ${colors.darkPrimary};
    color: ${colors.textSecondary};
    padding: ${sizes.contentPadding};
    text-align: center;
    font-size: 0.85em; /* Slightly larger font */
    margin-top: 20px;
    flex-shrink: 0;
    
    p {
        margin: 5px 0;
    }

    @media (max-width: 768px) {
        padding: ${sizes.mobilePadding};
    }
`;

const AnimatedText = styled.p`
    font-weight: 600;
    color: ${colors.sentimentPositive}; /* Highlight AI text */
    animation: ${floatAnimation} 4s ease-in-out infinite; /* Apply animation */
    display: inline-flex;
    align-items: center;
    gap: 5px;
`;

const StarEmoji = styled.span`
    font-size: 1.1em;
    color: ${colors.accentBlue}; /* Use accent color for star */
`;

export default Footer;