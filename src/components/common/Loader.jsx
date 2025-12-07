import React from 'react';
import styled, { keyframes } from 'styled-components';
import { colors } from '../../styles/variables';

const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const LoaderSpinner = styled.div`
  border: 4px solid ${colors.lightBackground};
  border-top: 4px solid ${colors.accentBlue};
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: ${spin} 1s linear infinite;
  margin: 20px auto;
`;

const Loader = () => <LoaderSpinner />;

export default Loader;
