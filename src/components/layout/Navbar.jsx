// client/src/components/layout/Navbar.jsx
import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { colors, sizes } from '../../styles/variables';
import { useAuth } from '../../context/AuthContext';
import Modal from '../common/Modal.jsx'; 
import AuthForm from '../auth/AuthForm.jsx'; 

// --- Static Data ---
const NAV_TABS = [
    { name: 'Home', path: '/' },
    { name: 'Summary', path: '/summary' },
    { name: 'Quiz', path: '/quiz' },
];
const LOGGED_IN_TABS = [
    { name: 'Bookmarks', path: '/bookmarks' },
];

const Navbar = () => {
    const location = useLocation();
    const { isLoggedIn, logout, user } = useAuth(); 
    const [showAuthModal, setShowAuthModal] = useState(false); 

    const getDynamicContent = () => {
        const path = location.pathname;
        
        if (path === '/') return <PageTitle>Home Feed</PageTitle>;
        if (path === '/summary') return <PageTitle>Daily AI Summary</PageTitle>;
        if (path === '/quiz') return <PageTitle>Quiz & Assessment Center</PageTitle>;
        if (path.startsWith('/cluster/')) return <PageTitle>Cross-Paper Comparison</PageTitle>;
        if (path === '/bookmarks') return <PageTitle>Saved Articles</PageTitle>;
        
        return <PageTitle>NewsHub</PageTitle>;
    };

    const handleAuthAction = () => {
        if (isLoggedIn) {
            logout();
        } else {
            setShowAuthModal(true); 
        }
    };

    return (
        <HeaderContainer>
            {/* Site Name Change: NewsHub */}
            <Logo as={Link} to="/">NewsHub</Logo> 
            
            <DynamicContentWrapper>
                {getDynamicContent()}
            </DynamicContentWrapper>

            <RightNav>
                {NAV_TABS.map(tab => (
                    <NavLink key={tab.name} to={tab.path} $active={location.pathname === tab.path}>
                        {tab.name}
                    </NavLink>
                ))}
                
                {isLoggedIn && (
                    <>
                        {LOGGED_IN_TABS.map(tab => (
                             <NavLink key={tab.name} to={tab.path} $active={location.pathname === tab.path}>
                                {tab.name}
                            </NavLink>
                        ))}
                        <UserGreeting title={user.email}>Hi, {user.username || 'User'}!</UserGreeting>
                    </>
                )}
                
                <AuthButton onClick={handleAuthAction}>
                    {isLoggedIn ? 'Logout' : 'Login / Register'}
                </AuthButton>
            </RightNav>
            
            {showAuthModal && (
                <Modal title="Account Access" onClose={() => setShowAuthModal(false)}>
                    <AuthForm onSuccess={() => setShowAuthModal(false)} />
                </Modal>
            )}
        </HeaderContainer>
    );
};

// --- Styled Components for Navbar ---

const HeaderContainer = styled.header`
    height: ${sizes.headerHeight};
    background-color: ${colors.darkPrimary};
    color: ${colors.white};
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 ${sizes.contentPadding};
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2); /* Enhanced Shadow */
    flex-shrink: 0; 
    position: sticky; /* Keep Navbar at the top */
    top: 0;
    z-index: 100; /* Ensure it stays above other content */

    @media (max-width: 768px) {
        padding: 0 ${sizes.mobilePadding};
    }
`;

const Logo = styled.span`
    font-size: 1.6em; /* Slightly larger */
    font-weight: 900; /* Bolder */
    color: ${colors.white};
    letter-spacing: 0.5px;
    margin-right: 25px;
    flex-shrink: 0;
`;

const DynamicContentWrapper = styled.div`
    flex-grow: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    
    @media (max-width: 992px) { /* Hide on medium screens down */
        display: none;
    }
`;

const PageTitle = styled.h3`
    color: ${colors.white};
    font-weight: 500;
    font-size: 1.1em;
    text-transform: uppercase;
    letter-spacing: 0.5px;
`;


const RightNav = styled.nav`
    display: flex;
    align-items: center;
    gap: 20px; /* Increased gap */
    flex-shrink: 0;

    @media (max-width: 768px) {
        gap: 10px;
    }
`;

const NavLink = styled(Link)`
    position: relative;
    color: ${(props) => (props.$active ? colors.accentBlue : colors.white)};
    font-weight: 500;
    font-size: 0.95em;
    transition: color 0.2s;

    &:hover {
        color: ${colors.accentBlue};
    }
    
    /* Underline animation */
    &::after {
        content: '';
        position: absolute;
        width: ${(props) => (props.$active ? '100%' : '0%')};
        height: 2px;
        background-color: ${colors.accentBlue};
        bottom: -5px;
        left: 0;
        transition: width 0.3s ease-in-out;
    }

    &:hover::after {
        width: 100%;
    }

    @media (max-width: 480px) {
        font-size: 0.8em;
    }
`;

const UserGreeting = styled.span`
    color: ${colors.sentimentPositive};
    font-size: 0.9em;
    font-weight: 500;
`;

const AuthButton = styled.button`
    padding: 8px 15px;
    border-radius: 20px; /* Rounded pill shape */
    background-color: ${colors.accentBlue};
    color: ${colors.white};
    font-size: 0.9em;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);

    &:hover {
        background-color: #0056B3; 
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
    }
`;

export default Navbar;