// client/src/components/article/ArticleCard.jsx
import React, { useState } from 'react';
import styled from 'styled-components';
import { colors, sizes } from '../../styles/variables';
import BiasChip from './BiasChip';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axiosClient from '../../api/axiosClient';

const ArticleCard = ({ article }) => {
    const { isLoggedIn } = useAuth();
    const [isBookmarked, setIsBookmarked] = useState(article.isBookmarked || false); 
    const [loading, setLoading] = useState(false); 
    
    const formatDate = (dateString) => {
        const now = new Date();
        const past = new Date(dateString);
        const diffInMinutes = Math.round((now - past) / (1000 * 60));

        if (diffInMinutes < 60) return `${diffInMinutes} mins ago`;
        if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
        return past.toLocaleDateString();
    };

    const handleExplain = () => {
        alert(`Simplified Text:\n\n${article.simplifiedText}`);
    };

    const handleBookmark = async () => { 
        if (!isLoggedIn) {
            alert("Please log in to bookmark articles."); 
            return;
        }
        
        setLoading(true);
        try {
            const response = await axiosClient.post('/bookmark/toggle', { 
                articleId: article._id 
            });
            
            if (response.data.status === 'added') {
                setIsBookmarked(true);
                alert("Article saved!");
            } else if (response.data.status === 'removed') {
                setIsBookmarked(false);
                alert("Bookmark removed.");
            }
        } catch (error) {
            console.error('Bookmark toggle failed:', error.response?.data?.message || error.message);
            alert("Failed to save/remove bookmark. Are you logged in?");
        } finally {
            setLoading(false);
        }
    };

    return (
        <CardContainer>
            <Header>
                <Metadata>{article.newspaper} | {article.category} | {formatDate(article.publishDate)}</Metadata>
                <BiasChip biasLabel={article.biasLabel} sentimentScore={article.sentimentScore} />
            </Header>
            
            <Headline target="_blank" href={article.articleUrl} title="Go to original article">
                {article.headline}
            </Headline>
            
            <Description>{article.shortDescription}</Description>

            <ActionBar>
                {/* FIX: Comparison link now uses the article._id */}
                <CompareButton as={Link} to={`/compare/${article._id}`}> 
                    Compare Coverage
                </CompareButton>

                {article.simplifiedText && (
                    <ActionButton onClick={handleExplain}>
                        Explain Simply
                    </ActionButton>
                )}
                
                <BookmarkButton 
                    onClick={handleBookmark} 
                    disabled={!isLoggedIn || loading} 
                    $isBookmarked={isBookmarked}
                >
                    {loading ? 'Processing...' : isBookmarked ? '★ Saved' : '⭐ Save'}
                </BookmarkButton>
            </ActionBar>
        </CardContainer>
    );
};

// --- Styled Components (Minimal changes) ---
// ... (All styled components remain the same) ...

const CardContainer = styled.div`
    background-color: ${colors.white};
    border-radius: ${sizes.borderRadius};
    padding: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    transition: transform 0.2s;
    
    &:hover {
        transform: translateY(-2px);
    }
`;

const Header = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 10px;
    gap: 10px;
`;

const Metadata = styled.span`
    font-size: 0.8em;
    color: ${colors.textSecondary};
    font-weight: 500;
`;

const Headline = styled.a`
    font-size: 1.25em;
    font-weight: 700;
    color: ${colors.textPrimary};
    display: block;
    margin-bottom: 8px;

    &:hover {
        color: ${colors.accentBlue};
    }
`;

const Description = styled.p`
    font-size: 0.95em;
    color: ${colors.textPrimary};
    margin-bottom: 15px;
`;

const ActionBar = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    border-top: 1px solid ${colors.lightBackground};
    padding-top: 10px;
`;

const ActionButton = styled.button`
    padding: 8px 12px;
    border-radius: 4px;
    font-size: 0.9em;
    background-color: ${colors.lightBackground};
    color: ${colors.textPrimary};

    &:hover {
        background-color: ${colors.accentBlue};
        color: ${colors.white};
    }
    
    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;

const CompareButton = styled(ActionButton)`
    background-color: ${colors.accentBlue};
    color: ${colors.white};
`;

const BookmarkButton = styled(ActionButton)`
    background-color: ${(props) => 
        props.$isBookmarked ? colors.accentBlue : colors.white
    };
    color: ${(props) => 
        props.$isBookmarked ? colors.white : colors.textPrimary
    };
    border: 1px solid ${(props) => 
        props.$isBookmarked ? colors.accentBlue : colors.textSecondary
    };

    &:hover {
        background-color: ${(props) => 
            props.$isBookmarked ? '#0056B3' : colors.accentBlue
        };
        color: ${colors.white};
        border-color: ${colors.accentBlue};
    }
    
    &:disabled {
        background-color: ${colors.textSecondary};
        color: ${colors.white};
        opacity: 0.8;
    }
`;

export default ArticleCard;