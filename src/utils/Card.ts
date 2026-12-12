import styled from "styled-components";

const Card = styled.div`
    padding: clamp(1.25rem, 3vw, 2rem);
    background: ${({theme}) => theme.colors.surface};
    border: 1px solid ${({theme}) => theme.colors.border};
    border-radius: ${({theme}) => theme.radius.lg};
    box-shadow: ${({theme}) => theme.shadows.card};
    transition: box-shadow 0.25s ease, border-color 0.25s ease;

    &:hover {
        border-color: ${({theme}) => theme.colors.primary}55;
        box-shadow: ${({theme}) => theme.shadows.cardHover};
    }
`;

export default Card;