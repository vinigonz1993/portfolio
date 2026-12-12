import styled, { css } from "styled-components";

interface WrapperProps {
  $alt?: boolean;
}

const Wrapper = styled.section<WrapperProps>`
  position: relative;
  width: 100%;

  ${({ $alt, theme }) =>
    $alt &&
    css`
      background: ${theme.colors.backgroundAlt};
      border-top: 1px solid ${theme.colors.border};
      border-bottom: 1px solid ${theme.colors.border};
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
