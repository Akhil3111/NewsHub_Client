// client/src/pages/ComparisonPage.js
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useParams, Link } from 'react-router-dom';
import { colors, sizes } from '../styles/variables';
import axiosClient from '../api/axiosClient';
import BiasChip from '../components/article/BiasChip.jsx';

const ComparisonPage = () => {
    const { articleId } = useParams();
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchClusterArticles = async () => {
            setLoading(true);
            try {
                // Fetch articles using the articleId from the URL params
                const response = await axiosClient.get(`/articles/compare/${articleId}`);
                setArticles(response.data);
            } catch (err) {
                setError(err.response?.data?.message || `Failed to load comparison for article ${articleId}.`);
            } finally {
                setLoading(false);
            }
        };

        if (articleId) {
            fetchClusterArticles();
        }
    }, [articleId]);

    if (loading) {
        return <ComparisonContainer><Message>Loading comparison data...</Message></ComparisonContainer>;
    }

    if (error || articles.length === 0) {
        return <ComparisonContainer><ErrorMessage>{error || "No matching coverage found across papers."}</ErrorMessage></ComparisonContainer>;
    }

    // Use the headline from the first article as the main topic title
    const mainTopic = articles[0].headline;

    return (
        <ComparisonContainer>
            <Header>
                <Title>Cross-Paper Comparison</Title>
                <TopicTitle>{mainTopic}</TopicTitle>
                <p>Viewing {articles.length} reports covering the same event.</p>
            </Header>

            <GridContainer>
                {articles.map((article) => (
                    <ComparisonCard key={article._id}>
                        <PaperName>{article.newspaper}</PaperName>
                        <BiasChip biasLabel={article.biasLabel} sentimentScore={article.sentimentScore} />

                        <Headline target="_blank" href={article.articleUrl}>
                            {article.headline}
                        </Headline>

                        <Summary>{article.shortDescription}</Summary>

                        <GoToArticle href={article.articleUrl} target="_blank">
                            Read Full Article &rarr;
                        </GoToArticle>
                    </ComparisonCard>
                ))}
            </GridContainer>

            <BackButton as={Link} to="/">← Back to Home</BackButton>
        </ComparisonContainer>
    );
};

// --- Styled Components ---

const ComparisonContainer = styled.div`
    max-width: 1400px;
    margin: 30px auto;
    padding: 0 ${sizes.contentPadding};
`;

const Header = styled.div`
    text-align: center;
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid ${colors.textSecondary};
`;

const Title = styled.h1`
    font-size: 2.5em;
    color: ${colors.accentBlue};
    margin-bottom: 10px;
`;

const TopicTitle = styled.h2`
    font-size: 1.5em;
    color: ${colors.textPrimary};
    font-weight: 700;
`;

const GridContainer = styled.div`
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    margin-bottom: 40px;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

const ComparisonCard = styled.div`
    background-color: ${colors.white};
    padding: 25px;
    border-radius: ${sizes.borderRadius};
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    border-top: 5px solid ${colors.darkPrimary}; /* Visual separation */
`;

const PaperName = styled.h3`
    font-size: 1.3em;
    margin-bottom: 10px;
    color: ${colors.darkPrimary};
`;

const Headline = styled.a`
    font-size: 1.1em;
    font-weight: 600;
    display: block;
    margin: 15px 0;
    color: ${colors.textPrimary};
    
    &:hover {
        color: ${colors.accentBlue};
    }
`;

const Summary = styled.p`
    font-size: 0.95em;
    color: ${colors.textSecondary};
    margin-bottom: 20px;
`;

const GoToArticle = styled.a`
    font-weight: 600;
    display: block;
    text-align: right;
    color: ${colors.accentBlue};
`;

const BackButton = styled.button`
    padding: 10px 20px;
    background-color: ${colors.textSecondary};
    color: ${colors.white};
    border-radius: ${sizes.borderRadius};
    display: block;
    margin: 0 auto;
    
    &:hover {
        background-color: ${colors.textPrimary};
    }
`;

const Message = styled.p`
    text-align: center;
    padding: 50px;
    font-style: italic;
    color: ${colors.textSecondary};
`;

const ErrorMessage = styled.div`
    padding: 20px;
    background-color: #FEE2E2;
    color: ${colors.sentimentNegative};
    border-radius: ${sizes.borderRadius};
    text-align: center;
`;


export default ComparisonPage;