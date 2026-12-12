import styled from "styled-components";

const Wrapper = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 2rem clamp(1.25rem, 5vw, 3rem);
  text-align: center;
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Footer = () => (
  <Wrapper>
    © {new Date().getFullYear()} Vinicius Gonzalez · Senior Software Engineer · Ottawa, ON
  </Wrapper>
);

export default Footer;
