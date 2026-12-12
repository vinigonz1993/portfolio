import styled from "styled-components";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Section from "../components/Section";
import Reveal from "../components/Reveal";

const Banner = styled.div`
  position: relative;
  overflow: hidden;
  padding: clamp(2.5rem, 7vw, 5rem) clamp(1.5rem, 5vw, 4rem);
  border-radius: 28px;
  text-align: center;
  background: ${({theme}) => theme.colors.gradient};
  box-shadow: ${({theme}) => theme.shadows.glow};

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.07);
  }

  &::before {
    width: 420px;
    height: 420px;
    top: -200px;
    right: -120px;
  }

  &::after {
    width: 300px;
    height: 300px;
    bottom: -160px;
    left: -80px;
  }
`;

const Inner = styled.div`
  position: relative;
  z-index: 1;
  max-width: 680px;
  margin: 0 auto;
`;

const Eyebrow = styled.p`
  margin-bottom: 1rem;
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.75);
`;

const Heading = styled.h2`
  font-size: clamp(2rem, 5vw, 3.2rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: #fff;
`;

const Description = styled.p`
  margin: 1.25rem 0 2.25rem;
  font-size: 1.1rem;
  line-height: 1.75;
  color: rgba(255, 255, 255, 0.82);
`;

const Actions = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.85rem;
  flex-wrap: wrap;
`;

const ActionLink = styled.a<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.85rem 1.5rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.95rem;
  background: ${({ $primary }) => ($primary ? "#fff" : "rgba(255, 255, 255, 0.12)")};
  color: ${({ $primary }) => ($primary ? "#0d4f47" : "#fff")};
  border: 1px solid ${({ $primary }) => ($primary ? "#fff" : "rgba(255, 255, 255, 0.35)")};
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    background: #fff;
    color: #0d4f47;
  }

  &:focus-visible {
    outline: 3px solid #fff;
    outline-offset: 3px;
  }
`;

const Contact = () => (
  <Section id="contact">
    <Reveal>
      <Banner>
        <Inner>
          <Eyebrow>06 / Contact</Eyebrow>
          <Heading>Let's build something reliable together.</Heading>
          <Description>
            I'm always interested in discussing new opportunities, interesting
            projects, and challenging engineering problems.
          </Description>

          <Actions>
            <ActionLink $primary href="mailto:vinigonzalez1993@gmail.com">
              <FaEnvelope /> Email me
            </ActionLink>

            <ActionLink
              href="https://www.linkedin.com/in/vin%C3%ADcius-gonzalez-caetano-06943044/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin /> LinkedIn
            </ActionLink>

            <ActionLink
              href="https://github.com/vinigonz1993"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub /> GitHub
            </ActionLink>
          </Actions>
        </Inner>
      </Banner>
    </Reveal>
  </Section>
);

export default Contact;
