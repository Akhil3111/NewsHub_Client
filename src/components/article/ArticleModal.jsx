import React from 'react';

const ArticleModal = ({ article, onClose }) => {
    if (!article) return null;

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
            <div style={{ background: '#fff', padding: '2rem', borderRadius: '8px', maxWidth: '600px', width: '90%', position: 'relative' }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '10px', right: '10px', border: 'none', background: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
                <h2>{article.headline}</h2>
                <div style={{ margin: '1rem 0', fontStyle: 'italic', color: '#555' }}>
                    <strong>Simplified:</strong>
                    <p>{article.simplifiedText || "Simplification not available."}</p>
                </div>
                <div style={{ marginTop: '1rem' }}>
                    <p><strong>Sentiment:</strong> {article.sentimentScore}</p>
                    <p><strong>Bias:</strong> {article.biasLabel}</p>
                </div>
            </div>
        </div>
    );
};

export default ArticleModal;
