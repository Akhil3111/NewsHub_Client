// client/src/pages/HomePage.jsx
import React from 'react';
import styled from 'styled-components';
import { colors, sizes } from '../styles/variables';
import useFetchArticles from '../hooks/useFetchArticles';
import ArticleCard from '../components/article/ArticleCard.jsx';
// Assume Loader component exists

const HomePage = () => {
    const {
        articles,
        loading,
        error,
        page,
        totalPages,
        selectedNewspaper,
        NEWSPAPER_TABS, // Now an array of objects
        loadMore,
        changeNewspaper
    } = useFetchArticles();

    const sampleHeadlines = articles.slice(0, 3);

    return (
        <HomePageContainer>
            {/* --- Internal Tab Navigation --- */}
            <TabsWrapper>
                {/* Loop over the new array of objects */}
                {NEWSPAPER_TABS.map(tab => (
                    <Tab
                        key={tab.value} // Use value for unique key
                        $active={selectedNewspaper === tab.display}
                        onClick={() => changeNewspaper(tab.display)} // Pass the DISPLAY name to changeNewspaper
                    >
                        {tab.display} {/* RENDER THE FULL NAME */}
                    </Tab>
                ))}
            </TabsWrapper>

            {/* --- Sample Headline Area --- */}
            {selectedNewspaper !== 'All' && sampleHeadlines.length > 0 && (
                <SampleArea>
                    <h3>Top Stories from {selectedNewspaper}</h3>
                    <SampleList>
                        {sampleHeadlines.map((article) => (
                            <li key={article._id}>
                                <a href={article.articleUrl} target="_blank" rel="noopener noreferrer">
                                    {article.headline}
                                </a>
                            </li>
                        ))}
                    </SampleList>
                </SampleArea>
            )}

            {/* --- Main Article Feed --- */}
            {error && <ErrorMessage>{error}</ErrorMessage>}

            <GridContainer>
                {articles.map((article) => (
                    <ArticleCard key={article._id} article={article} />
                ))}
            </GridContainer>

            {/* --- Load More Button --- */}
            {/* ... (Loader, Load More Button, and End Message logic remain the same) ... */}

        </HomePageContainer>
    );
};

// --- Styled Components (Remain the same) ---

const HomePageContainer = styled.div`
    padding: ${sizes.contentPadding} 0;
    max-width: 1200px;
    margin: 0 auto;
`;

const TabsWrapper = styled.div`
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-bottom: 20px;
    padding: 10px 0;
    background-color: ${colors.white};
    border-radius: ${sizes.borderRadius};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    @media (max-width: 768px) {
        overflow-x: auto;
        justify-content: flex-start;
        padding: 10px ${sizes.mobilePadding};
    }
`;

const Tab = styled.button`
    background: none;
    color: ${(props) => (props.$active ? colors.white : colors.textPrimary)};
    background-color: ${(props) => (props.$active ? colors.accentBlue : colors.lightBackground)};
    border-radius: 4px;
    padding: 8px 16px;
    font-weight: 600;
    transition: background-color 0.2s;
    flex-shrink: 0; 
    
    &:hover {
        background-color: ${(props) => (props.$active ? colors.accentBlue : colors.textSecondary)};
        color: ${colors.white};
    }
`;

const SampleArea = styled.div`
    background-color: ${colors.white};
    padding: 20px;
    margin-bottom: 20px;
    border-radius: ${sizes.borderRadius};
    border-left: 5px solid ${colors.highlightHindu}; 

    h3 {
        color: ${colors.textPrimary};
        font-size: 1.2em;
        margin-bottom: 10px;
    }
`;

const SampleList = styled.ul`
    list-style: disc;
    margin-left: 20px;
    
    li {
        margin-bottom: 5px;
        font-size: 0.9em;
        a {
            color: ${colors.textPrimary};
            &:hover {
                color: ${colors.accentBlue};
            }
        }
    }
`;

const GridContainer = styled.div`
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    
    @media (max-width: 768px) {
        grid-template-columns: 1fr;
        padding: 0 ${sizes.mobilePadding};
    }
`;

const ErrorMessage = styled.div`
    padding: 20px;
    color: ${colors.sentimentNegative};
    text-align: center;
`;

export default HomePage;