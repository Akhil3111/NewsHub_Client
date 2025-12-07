// client/src/components/common/Modal.js
import React from 'react';
import styled from 'styled-components';
import { colors, sizes } from '../../styles/variables';

const Modal = ({ children, title, onClose }) => {
    return (
        <ModalBackdrop onClick={onClose}>
            <ModalContent onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <h2>{title}</h2>
                    <CloseButton onClick={onClose}>&times;</CloseButton>
                </ModalHeader>
                <ModalBody>
                    {children}
                </ModalBody>
            </ModalContent>
        </ModalBackdrop>
    );
};

// --- Styled Components ---

const ModalBackdrop = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.7);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
`;

const ModalContent = styled.div`
    background: ${colors.white};
    padding: 30px;
    border-radius: ${sizes.borderRadius};
    width: 90%;
    max-width: 450px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
`;

const ModalHeader = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid ${colors.lightBackground};
    padding-bottom: 15px;
    margin-bottom: 20px;

    h2 {
        font-size: 1.5em;
        color: ${colors.textPrimary};
    }
`;

const CloseButton = styled.button`
    background: none;
    border: none;
    font-size: 1.8em;
    color: ${colors.textSecondary};
    cursor: pointer;
    line-height: 1;

    &:hover {
        color: ${colors.accentBlue};
    }
`;

const ModalBody = styled.div`
    /* Content wrapper */
`;

export default Modal;