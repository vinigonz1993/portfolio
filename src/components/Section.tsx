import styled, { css } from "styled-components";
import { fadeIn, fadeOut } from "../styles/fade";

interface WrapperProps {
  $alt?: boolean;
}

const Wrapper = styled.section<WrapperProps>`
  position: relative;
  width: 100%;

  ${({ $alt, theme }) =>
    $alt &&
    css`
      background: linear-gradient(
        to bottom,
        ${fadeIn(theme.colors.backgroundAlt, 1, 0, 28)},
        ${theme.colors.backgroundAlt} 28%,
        ${theme.colors.backgroundAlt} 72%,
        ${fadeOut(theme.colors.backgroundAlt, 1, 72, 100)}
      );
    `}
`;

const Container = styled.div`
  position: relative;
  max-width: ${({theme}) => theme.maxWidth};
  margin: 0 auto;
  padding-left: clamp(1.25rem, 5vw, 3rem);
  padding-right: clamp(1.25rem, 5vw, 3rem);
  width: 100%;
`;

interface Props {
  id?: string;
  alt?: boolean;
  background?: React.ReactNode;
  children: React.ReactNode;
}

export default function Section({id, alt, background, children}: Props) {
  return (
    <Wrapper id={id} $alt={alt}>
      {background}
      <Container>
        {children}
      </Container>
    </Wrapper>
  );
}
