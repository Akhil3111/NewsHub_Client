// client/src/pages/BookmarksPage.js
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { colors, sizes } from '../styles/variables';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import ArticleCard from '../components/article/ArticleCard.jsx'; // Reuse Article Card

const BookmarksPage = () => {
    const { isLoggedIn } = useAuth();
    const [activeTab, setActiveTab] = useState('bookmarks');
    const [loading, setLoading] = useState(true);
    const [bookmarks, setBookmarks] = useState([]);
    const [history, setHistory] = useState([]);
    const [error, setError] = useState(null);

    // Fetch data for both tabs
    useEffect(() => {
        if (!isLoggedIn) {
            setLoading(false);
            return;
        }

        const fetchData = async () => {
            setLoading(true);
            try {
                // Fetch Bookmarks
                const bookmarkRes = await axiosClient.get('/bookmark');
                setBookmarks(bookmarkRes.data.map(b => b.article)); // Get the populated article data

                // Fetch Quiz History
                const historyRes = await axiosClient.get('/quiz/history');
                setHistory(historyRes.data);
            } catch (err) {
                setError('Failed to load user data. Please ensure you are logged in.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [isLoggedIn]);

    if (!isLoggedIn) {
        return <ProfileContainer><Message>You must be logged in to view your profile and saved items.</Message></ProfileContainer>;
    }

    if (loading) {
        return <ProfileContainer><Message>Loading user profile data...</Message></ProfileContainer>;
    }

    if (error) {
        return <ProfileContainer><ErrorMessage>{error}</ErrorMessage></ProfileContainer>;
    }

    return (
        <ProfileContainer>
            <Title>My Profile & History</Title>

            <TabsWrapper>
                <Tab $active={activeTab === 'bookmarks'} onClick={() => setActiveTab('bookmarks')}>
                    Saved Articles ({bookmarks.length})
                </Tab>
                <Tab $active={activeTab === 'history'} onClick={() => setActiveTab('history')}>
                    Quiz History ({history.length})
                </Tab>
            </TabsWrapper>

            {/* --- Bookmarks Content --- */}
            {activeTab === 'bookmarks' && (
                <ContentArea>
                    <GridContainer>
                        {bookmarks.length > 0 ? (
                            bookmarks.map(article => (
                                // Reuse the ArticleCard component
                                <ArticleCard key={article._id} article={article} />
                            ))
                        ) : (
                            <NoDataMessage>You have no saved articles yet.</NoDataMessage>
                        )}
                    </GridContainer>
                </ContentArea>
            )}

            {/* --- Quiz History Content --- */}
            {activeTab === 'history' && (
                <ContentArea>
                    <HistoryList>
                        {history.length > 0 ? (
                            history.map(attempt => (
                                <HistoryItem key={attempt._id}>
                                    <HistoryTitle>{attempt.quiz.title}</HistoryTitle>
                                    <HistoryDate>{new Date(attempt.createdAt).toLocaleDateString()}</HistoryDate>
                                    <Score>Score: {attempt.score} / {attempt.totalQuestions}</Score>
                                </HistoryItem>
                            ))
                        ) : (
                            <NoDataMessage>You have not attempted any quizzes yet.</NoDataMessage>
                        )}
                    </HistoryList>
                </ContentArea>
            )}
        </ProfileContainer>
    );
};

// --- Styled Components ---

const ProfileContainer = styled.div`
    max-width: 1200px;
    margin: 30px auto;
    padding: 0 ${sizes.contentPadding};
`;

const Title = styled.h1`
    font-size: 2em;
    color: ${colors.textPrimary};
    margin-bottom: 20px;
`;

const TabsWrapper = styled.div`
    display: flex;
    gap: 15px;
    margin-bottom: 20px;
    border-bottom: 2px solid ${colors.lightBackground};
`;

const Tab = styled.button`
    padding: 10px 15px;
    background: none;
    font-weight: 600;
    color: ${(props) => (props.$active ? colors.accentBlue : colors.textSecondary)};
    border-bottom: 3px solid ${(props) => (props.$active ? colors.accentBlue : 'transparent')};
    transition: color 0.2s, border-bottom 0.2s;
`;

const ContentArea = styled.div`
    padding: 20px 0;
`;

const GridContainer = styled.div`
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
`;

const HistoryList = styled.ul`
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const HistoryItem = styled.li`
    background-color: ${colors.white};
    padding: 15px 20px;
    border-radius: ${sizes.borderRadius};
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const HistoryTitle = styled.span`
    font-weight: 600;
    color: ${colors.textPrimary};
`;

const HistoryDate = styled.span`
    font-size: 0.9em;
    color: ${colors.textSecondary};
`;

const Score = styled.span`
    font-weight: 700;
    color: ${colors.sentimentPositive};
`;

const NoDataMessage = styled.p`
    padding: 50px 0;
    text-align: center;
    color: ${colors.textSecondary};
    font-style: italic;
    grid-column: 1 / -1; 
`;

const ErrorMessage = styled.div`
    padding: 20px;
    background-color: #FEE2E2;
    color: ${colors.sentimentNegative};
    border-radius: ${sizes.borderRadius};
    text-align: center;
`;

const Message = styled.p`
    text-align: center;
    padding: 50px;
    font-style: italic;
    color: ${colors.textSecondary};
`;

export default BookmarksPage;