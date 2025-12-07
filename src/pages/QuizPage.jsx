// client/src/pages/QuizPage.jsx
import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { colors, sizes } from '../styles/variables';
import { useAuth } from '../context/AuthContext';
import useCountdown from '../hooks/useCountdown';
import axiosClient from '../api/axiosClient';

// --- Static Data ---
const WEEKLY_QUIZ_QUESTIONS = 15; // Fixed count as per requirement

const QuizPage = () => {
    const { isLoggedIn } = useAuth();
    const countdown = useCountdown();
    const [activeTab, setActiveTab] = useState('weekly');
    const [weeklyQuiz, setWeeklyQuiz] = useState(null);
    const [quizLoading, setQuizLoading] = useState(false);
    const [quizError, setQuizError] = useState(null);
    const [currentQuiz, setCurrentQuiz] = useState(null); // The quiz currently being taken
    const [currentAnswers, setCurrentAnswers] = useState({});
    const [quizResult, setQuizResult] = useState(null);

    const [flexiCount, setFlexiCount] = useState(10); // Default flexi questions

    // Fetch the Weekly Quiz status on component mount
    useEffect(() => {
        if (!isLoggedIn) return;

        const fetchWeeklyQuizStatus = async () => {
            setQuizLoading(true);
            try {
                const response = await axiosClient.get('/quiz/latest');
                setWeeklyQuiz(response.data); // Contains quiz object and hasAttempted status
            } catch (error) {
                // If 404 is returned, the quiz is not yet generated this week
                setWeeklyQuiz(null);
                setQuizError(error.response?.data?.message || 'Failed to fetch quiz status.');
            } finally {
                setQuizLoading(false);
            }
        };
        fetchWeeklyQuizStatus();
    }, [isLoggedIn]);

    // --- Quiz Logic Handlers ---

    const startWeeklyQuiz = () => {
        // Sets the current quiz state from the fetched weeklyQuiz object
        setCurrentQuiz(weeklyQuiz.quiz);
        setQuizResult(null); // Clear previous results
        setCurrentAnswers({});
    };

    const generateAndStartFlexiQuiz = async () => {
        if (flexiCount < 5 || flexiCount > 30) {
            setQuizError("Questions must be between 5 and 30.");
            return;
        }
        setQuizLoading(true);
        setQuizError(null);

        try {
            const response = await axiosClient.post('/quiz/generate-flexi', { numQuestions: flexiCount });
            setCurrentQuiz({
                ...response.data.quiz,
                _id: 'FLEXI_QUIZ', // Assign a dummy ID to identify it as Flexi
                isFlexi: true // <-- NEW FLAG
            });
            setQuizResult(null);
            setCurrentAnswers({});
        } catch (error) {
            setQuizError(error.response?.data?.message || 'Failed to generate Flexi-Quiz.');
        } finally {
            setQuizLoading(false);
        }
    };

    const handleAnswerChange = (questionId, answer) => {
        setCurrentAnswers(prev => ({ ...prev, [questionId]: answer }));
    };

    // --- New Local Scoring Function ---
    const handleLocalFlexiScoring = () => {
        // MOCK: Since we don't have the correct answers easily available on the client 
        // (they are in the currentQuiz object), we implement the comparison here.

        let correctCount = 0;

        currentQuiz.questions.forEach((q, index) => {
            const userAnswer = currentAnswers[index];
            // In the mock, the correct answer is the newspaper name or the subject.
            if (userAnswer === q.correctAnswer) {
                correctCount++;
            }
        });

        setQuizResult({
            score: correctCount,
            total: currentQuiz.questions.length,
            correctAnswers: currentQuiz.questions.map(q => ({
                questionText: q.questionText,
                correctAnswer: q.correctAnswer
            })),
            isWeekly: false
        });
        setCurrentQuiz(null);
    };

    const submitQuiz = async (quizId) => {
        // Determine if this is a Flexi-Quiz
        if (currentQuiz.isFlexi) {
            handleLocalFlexiScoring(); // Call new local scoring function
            return;
        }

        // Logic for Weekly Quiz submission (requires real ID)
        if (!quizId) {
            setQuizError("Cannot submit quiz without a valid ID.");
            return;
        }

        setQuizLoading(true);
        try {
            const answersArray = currentQuiz.questions.map((q, index) => ({
                questionId: index.toString(), // Mock ID
                userAnswer: currentAnswers[index],
            }));

            const response = await axiosClient.post('/quiz/submit', {
                quizId: quizId,
                answers: answersArray
            });

            setQuizResult({
                score: response.data.score,
                total: response.data.total,
                correctAnswers: response.data.correctAnswers, // Display required
                isWeekly: true
            });
            setCurrentQuiz(null); // Hide quiz questions

        } catch (error) {
            setQuizError(error.response?.data?.message || 'Submission failed.');
        } finally {
            setQuizLoading(false);
        }
    };

    const isWeeklyQuizAvailable = weeklyQuiz && !weeklyQuiz.hasAttempted;

    if (!isLoggedIn) {
        return <QuizContainer><NotLoggedInMessage>Please log in to access the Quiz and Assessment Center.</NotLoggedInMessage></QuizContainer>;
    }

    // --- Render Logic ---
    if (quizLoading) return <QuizContainer><p>Loading quiz data...</p></QuizContainer>;
    if (quizError) return <QuizContainer><ErrorMessage>{quizError}</ErrorMessage></QuizContainer>;

    // If user is currently taking a quiz (either weekly or flexi)
    if (currentQuiz) {
        return (
            <QuizContainer>
                <QuizTitle>{currentQuiz.title}</QuizTitle>
                <QuizForm>
                    {currentQuiz.questions.map((q, index) => (
                        <QuestionBlock key={index}>
                            <QuestionText>{index + 1}. {q.questionText}</QuestionText>
                            <OptionsGrid>
                                {q.options.map(option => (
                                    <OptionButton
                                        key={option}
                                        $selected={currentAnswers[index] === option}
                                        onClick={() => handleAnswerChange(index, option)}
                                    >
                                        {option}
                                    </OptionButton>
                                ))}
                            </OptionsGrid>
                        </QuestionBlock>
                    ))}
                    <SubmitButton
                        onClick={() => submitQuiz(currentQuiz._id)}
                        disabled={Object.keys(currentAnswers).length !== currentQuiz.questions.length}
                    >
                        Submit Quiz
                    </SubmitButton>
                </QuizForm>
            </QuizContainer>
        );
    }

    // If result is available
    if (quizResult) {
        return (
            <QuizContainer>
                <ResultTitle>Quiz Completed!</ResultTitle>
                <ScoreDisplay>
                    Your Score: {quizResult.score} / {quizResult.total}
                </ScoreDisplay>
                <ReviewList>
                    {quizResult.correctAnswers.map((q, index) => (
                        <ReviewItem key={index}>
                            <ReviewQuestion>{index + 1}. {q.questionText}</ReviewQuestion>
                            <ReviewAnswer>Correct Answer: {q.correctAnswer}</ReviewAnswer>
                        </ReviewItem>
                    ))}
                </ReviewList>
                <StartNewButton onClick={() => setQuizResult(null)}>Start New Quiz</StartNewButton>
            </QuizContainer>
        );
    }


    // Default view: Tabs for Weekly and Flexi Quiz
    return (
        <QuizContainer>
            <TabsWrapper>
                <Tab $active={activeTab === 'weekly'} onClick={() => setActiveTab('weekly')}>Weekly Quiz</Tab>
                <Tab $active={activeTab === 'flexi'} onClick={() => setActiveTab('flexi')}>Flexi-Quiz (On-Demand)</Tab>
            </TabsWrapper>

            <ContentWrapper>
                {activeTab === 'weekly' && (
                    <WeeklyQuizTab
                        isAvailable={isWeeklyQuizAvailable}
                        countdown={countdown}
                        startQuiz={startWeeklyQuiz}
                        hasAttempted={weeklyQuiz?.hasAttempted}
                    />
                )}
                {activeTab === 'flexi' && (
                    <FlexiQuizTab
                        flexiCount={flexiCount}
                        setFlexiCount={setFlexiCount}
                        generateAndStartQuiz={generateAndStartFlexiQuiz}
                    />
                )}
            </ContentWrapper>
        </QuizContainer>
    );
};

// --- Sub-Components ---

const WeeklyQuizTab = ({ isAvailable, countdown, startQuiz, hasAttempted }) => (
    <QuizCard>
        <h3>Weekly Assessment ({WEEKLY_QUIZ_QUESTIONS} Questions)</h3>
        {hasAttempted && <p style={{ color: colors.sentimentPositive, fontWeight: 'bold' }}>Status: Already Completed This Week!</p>}

        {isAvailable && !hasAttempted ? (
            <StartButton onClick={startQuiz}>Start Weekly Quiz Now</StartButton>
        ) : (
            <>
                <p>Next Quiz Available In:</p>
                <Timer>
                    <span>{countdown.days}D</span>:<span>{countdown.hours}H</span>:<span>{countdown.minutes}M</span>:<span>{countdown.seconds}S</span>
                </Timer>
                {!hasAttempted && <p style={{ color: colors.textSecondary, marginTop: '10px' }}>The weekly quiz will be available shortly.</p>}
            </>
        )}
    </QuizCard>
);

const FlexiQuizTab = ({ flexiCount, setFlexiCount, generateAndStartQuiz }) => (
    <QuizCard>
        <h3>Custom Practice Quiz</h3>
        <p>Select the number of questions you want to practice with (5-30).</p>

        <FlexiInputContainer>
            <FlexiLabel>Questions: {flexiCount}</FlexiLabel>
            <FlexiInput
                type="range"
                min="5"
                max="30"
                step="1"
                value={flexiCount}
                onChange={(e) => setFlexiCount(parseInt(e.target.value))}
            />
        </FlexiInputContainer>

        <StartButton onClick={generateAndStartQuiz}>
            Generate {flexiCount}-Question Quiz
        </StartButton>
    </QuizCard>
);


// --- Styled Components (Minimal) ---

const QuizContainer = styled.div`
    max-width: 800px;
    margin: 30px auto;
    padding: 0 ${sizes.mobilePadding};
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

const ContentWrapper = styled.div`
    padding: 20px;
    background-color: ${colors.white};
    border-radius: ${sizes.borderRadius};
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const QuizCard = styled.div`
    padding: 20px;
    text-align: center;
`;

const StartButton = styled.button`
    padding: 12px 25px;
    background-color: ${colors.accentBlue};
    color: ${colors.white};
    border-radius: ${sizes.borderRadius};
    font-size: 1.1em;
    margin-top: 20px;

    &:hover {
        background-color: #0056B3;
    }
`;

const Timer = styled.div`
    font-size: 2.2em;
    font-weight: 700;
    color: ${colors.sentimentNegative};
    margin: 20px 0;
`;

const FlexiInputContainer = styled.div`
    margin: 20px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
`;

const FlexiLabel = styled.label`
    font-weight: 600;
`;

const FlexiInput = styled.input`
    width: 80%;
    max-width: 300px;
`;

const NotLoggedInMessage = styled.p`
    text-align: center;
    color: ${colors.textSecondary};
    font-style: italic;
    padding: 50px;
`;

const ErrorMessage = styled.div`
    padding: 20px;
    background-color: #FEE2E2;
    color: ${colors.sentimentNegative};
    border-radius: ${sizes.borderRadius};
    text-align: center;
`;

// --- Quiz Taking Styles ---

const QuizTitle = styled.h2`
    text-align: center;
    margin-bottom: 30px;
    color: ${colors.accentBlue};
`;

const QuizForm = styled.div`
    display: flex;
    flex-direction: column;
    gap: 25px;
`;

const QuestionBlock = styled.div`
    background-color: ${colors.lightBackground};
    padding: 20px;
    border-radius: ${sizes.borderRadius};
`;

const QuestionText = styled.p`
    font-weight: 700;
    margin-bottom: 15px;
    font-size: 1.1em;
`;

const OptionsGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;

    @media (max-width: 480px) {
        grid-template-columns: 1fr;
    }
`;

const OptionButton = styled.button`
    padding: 10px;
    border: 2px solid ${(props) => (props.$selected ? colors.accentBlue : colors.textSecondary)};
    border-radius: 4px;
    text-align: left;
    background-color: ${(props) => (props.$selected ? '#E0F2FE' : colors.white)};
    transition: all 0.2s;
    
    &:hover {
        border-color: ${colors.accentBlue};
    }
`;

const SubmitButton = styled(StartButton)`
    align-self: center;
    width: 50%;
    margin-top: 30px;
    
    &:disabled {
        background-color: ${colors.textSecondary};
        cursor: not-allowed;
    }
`;

// --- Result View Styles ---

const ResultTitle = styled.h2`
    text-align: center;
    color: ${colors.sentimentPositive};
    margin-bottom: 20px;
`;

const ScoreDisplay = styled.p`
    text-align: center;
    font-size: 1.8em;
    font-weight: 700;
    margin-bottom: 40px;
`;

const ReviewList = styled.ul`
    list-style: none;
    padding: 0;
`;

const ReviewItem = styled.li`
    padding: 15px;
    border-bottom: 1px solid ${colors.lightBackground};
`;

const ReviewQuestion = styled.p`
    font-weight: 700;
    margin-bottom: 5px;
`;

const ReviewAnswer = styled.p`
    color: ${colors.sentimentPositive};
    font-style: italic;
`;

const StartNewButton = styled(StartButton)`
    margin-top: 30px;
    width: 100%;
`;


export default QuizPage;