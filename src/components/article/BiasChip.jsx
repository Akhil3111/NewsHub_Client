// client/src/components/article/BiasChip.js
import React from 'react';
import styled from 'styled-components';
import { colors, sizes } from '../../styles/variables';

const getChipColor = (label) => {
    if (label.includes('Positive')) return colors.sentimentPositive;
    if (label.includes('Negative')) return colors.sentimentNegative;
    if (label.includes('Left') || label.includes('Right')) return colors.accentBlue; // Use accent for political bias
    return colors.sentimentNeutral;
};

const Chip = styled.div`
    display: inline-flex;
    align-items: center;
    padding: 4px 8px;
    border-radius: ${sizes.borderRadius};
    font-size: 0.8em;
    font-weight: 600;
    color: ${colors.white};
    background-color: ${(props) => getChipColor(props.$label)};
    white-space: nowrap;
`;

const BiasChip = ({ biasLabel, sentimentScore }) => {
    const formattedScore = sentimentScore ? ` (${sentimentScore.toFixed(2)})` : '';
    const label = biasLabel || 'Analyzing';
    
    return (
        <Chip $label={label} title={`Sentiment Score: ${sentimentScore}`}>
            {label}{formattedScore}
        </Chip>
    );
};

export default BiasChip;