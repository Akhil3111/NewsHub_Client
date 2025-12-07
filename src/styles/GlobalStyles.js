// client/src/styles/GlobalStyles.js
import { createGlobalStyle } from 'styled-components';
import { colors, sizes } from './variables';

const GlobalStyles = createGlobalStyle`
    /* Global Reset and Box Model */
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: 'Inter', 'Roboto', sans-serif; /* Use your preferred font stack */
        background-color: ${colors.lightBackground};
        color: ${colors.textPrimary};
        line-height: 1.6;
        min-height: 100vh;
        scroll-behavior: smooth;
    }

    #root {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
    }

    h1, h2, h3 {
        color: ${colors.textPrimary};
        font-weight: 700;
        margin-bottom: 0.5em;
    }

    a {
        text-decoration: none;
        color: ${colors.accentBlue};
        transition: color 0.2s;

        &:hover {
            color: #0056B3; /* Darker blue on hover */
        }
    }

    button {
        cursor: pointer;
        border: none;
        transition: background-color 0.2s;
        font-weight: 600;
    }
`;

export default GlobalStyles;