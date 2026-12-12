import styled, { keyframes } from "styled-components";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaFileAlt, FaCode, FaServer, FaCloud, FaArrowDown } from "react-icons/fa";
import Section from "../components/Section";
import { Button } from "../components/Button";
import profile from "../assets/profile.jpg";
import { fadeOut } from "../styles/fade";

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`;

const Background = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  mask-image: linear-gradient(to bottom, ${fadeOut("#000000", 1, 20, 100)});
  -webkit-mask-image: linear-gradient(to bottom, ${fadeOut("#000000", 1, 20, 100)});

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background:
      linear-gradient(135deg, ${({theme}) => fadeOut(theme.colors.primary, 0.14, 0, 70)}),
      linear-gradient(315deg, ${({theme}) => fadeOut(theme.colors.accent, 0.12, 0, 70)});
  }

  &::after {
    content: "";
    position: absolute;
    top: -25%;
    right: -15%;
    width: 70vw;
    max-width: 900px;
    aspect-ratio: 1;
    background: radial-gradient(circle closest-side, ${({theme}) => fadeOut(theme.colors.primary, 0.14)});
  }
`;

const Wrapper = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(2rem, 6vw, 5rem);
  min-height: min(760px, calc(100svh - 68px));
  padding: 3rem 0 4rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    min-height: auto;
    text-align: center;
    padding: 2rem 0 3rem;
  }
`;

const Content = styled(motion.div)`
  @media (max-width: 900px) {
    order: 2;
  }
`;

const Status = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.4rem 0.95rem;
  border-radius: 999px;
  border: 1px solid ${({theme}) => theme.colors.border};
  background: ${({theme}) => theme.colors.surface};
  color: ${({theme}) => theme.colors.textSecondary};
  font-size: 0.82rem;
  font-weight: 600;
  margin-bottom: 1.75rem;

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #2fb36d;
    box-shadow: 0 0 0 4px rgba(47, 179, 109, 0.2);
  }
`;

const Title = styled.h1`
  font-size: clamp(2.8rem, 6.4vw, 5rem);
  line-height: 1.02;
  font-weight: 800;
  letter-spacing: -0.03em;
  margin-bottom: 1.25rem;

  span {
    display: block;
    margin-top: 0.5rem;
    font-size: 0.5em;
    line-height: 1.3;
    padding-bottom: 0.15em;
    letter-spacing: -0.01em;
    background: linear-gradient(90deg, ${({theme}) => theme.colors.primary}, ${({theme}) => theme.colors.accent});
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const Subtitle = styled.p`
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: clamp(0.62rem, 2.6vw, 0.88rem);
  letter-spacing: 0.02em;
  white-space: nowrap;
  color: ${({theme}) => theme.colors.primary};
  margin-bottom: 1.25rem;
`;

const Description = styled.p`
  max-width: 580px;
  font-size: 1.12rem;
  line-height: 1.75;
  margin-bottom: 2.25rem;

  @media (max-width: 900px) {
    margin-left: auto;
    margin-right: auto;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 0.6rem;
  flex-wrap: nowrap;

  a {
    padding: 0.8rem clamp(0.85rem, 1.5vw, 1.35rem);
    white-space: nowrap;
  }

  @media (max-width: 900px) {
    justify-content: center;
  }

  @media (max-width: 520px) {
    flex-wrap: wrap;
  }
`;

const Visual = styled(motion.div)`
  position: relative;
  justify-self: center;
  width: min(100%, 420px);
  aspect-ratio: 1;

  @media (max-width: 900px) {
    order: 1;
    width: min(70%, 280px);
  }
`;

const Ring = styled.div`
  position: absolute;
  inset: -18px;
  border-radius: 50%;
  border: 1px dashed ${({theme}) => theme.colors.primary}66;
`;

const Glow = styled.div`
  position: absolute;
  inset: 8% -6% -6% 8%;
  border-radius: 50%;
  background: ${({theme}) => theme.colors.gradient};
  opacity: ${({theme}) => (theme.mode === "dark" ? 0.55 : 0.9)};
  filter: blur(0.5px);
`;

const Portrait = styled.img`
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  border-radius: 50%;
  border: 6px solid ${({theme}) => theme.colors.surface};
  box-shadow: ${({theme}) => theme.shadows.glow};
`;

const Chip = styled.div<{ $top?: string; $bottom?: string; $left?: string; $right?: string; $delay: string }>`
  position: absolute;
  top: ${({$top}) => $top ?? "auto"};
  bottom: ${({$bottom}) => $bottom ?? "auto"};
  left: ${({$left}) => $left ?? "auto"};
  right: ${({$right}) => $right ?? "auto"};
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 0.95rem;
  border-radius: 999px;
  background: ${({theme}) => theme.colors.surface};
  border: 1px solid ${({theme}) => theme.colors.border};
  box-shadow: ${({theme}) => theme.shadows.card};
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
  animation: ${float} 6s ease-in-out infinite;
  animation-delay: ${({$delay}) => $delay};

  svg {
    color: ${({theme}) => theme.colors.primary};
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

const ScrollHint = styled.a`
  position: absolute;
  bottom: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({theme}) => theme.colors.border};
  background: ${({theme}) => theme.colors.surface};
  color: ${({theme}) => theme.colors.textSecondary};
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  transition: color 0.2s ease, border-color 0.2s ease;

  &:hover {
    color: ${({theme}) => theme.colors.primary};
    border-color: ${({theme}) => theme.colors.primary};
  }

  @media (max-width: 900px) {
    display: none;
  }
`;

const Hero = () => {
  const reduceMotion = useReducedMotion();

  const enter = (delay: number, x = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: x ? 0 : 24, x },
          animate: { opacity: 1, y: 0, x: 0 },
          transition: { duration: 0.7, delay, ease: "easeOut" as const },
        };

  return (
    <Section background={<Background />}>
      <Wrapper>
        <Content {...enter(0.05)}>
          <Status>Ottawa, ON · Remote, Canada</Status>

          <Title>
            Vinicius Gonzalez
            <span>Senior Software Engineer</span>
          </Title>

          <Subtitle>Full-Stack · Cloud Infrastructure · API Integrations</Subtitle>

          <Description>
            I build and operate production-grade full-stack systems with Python,
            Django, Node.js, React, and TypeScript, deployed on AWS EKS with
            Terraform and CI/CD. Most recently, I've led backend architecture for
            a platform handling sensitive data under strict compliance requirements.
          </Description>

          <Actions>
            <Button href="mailto:vinigonzalez1993@gmail.com">Let's talk</Button>

            <Button
              $variant="ghost"
              href="https://vinigonz1993.github.io/portfolio/Vinicius-Gonzalez-Caetano-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <FaFileAlt /> Resume
            </Button>

            <Button
              $variant="ghost"
              href="https://github.com/vinigonz1993"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub /> GitHub
            </Button>

            <Button
              $variant="ghost"
              href="https://www.linkedin.com/in/vin%C3%ADcius-gonzalez-caetano-06943044/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin /> LinkedIn
            </Button>
          </Actions>
        </Content>

        <Visual {...enter(0.2, 30)}>
          <Glow />
          <Ring />
          <Portrait
            src={profile}
            alt="Portrait of Vinicius Gonzalez, Senior Software Engineer"
            fetchPriority="high"
          />
          <Chip $top="6%" $left="-14%" $delay="0s">
            <FaCode /> Python · Django · React
          </Chip>
          <Chip $top="46%" $right="-16%" $delay="1.5s">
            <FaServer /> REST APIs · PostgreSQL
          </Chip>
          <Chip $bottom="6%" $left="-8%" $delay="3s">
            <FaCloud /> AWS EKS · Terraform
          </Chip>
        </Visual>
      </Wrapper>

      <ScrollHint href="#about" aria-label="Scroll to About">
        <FaArrowDown />
      </ScrollHint>
    </Section>
  );
};

export default Hero;
