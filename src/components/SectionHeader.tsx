import styled from "styled-components";
import Reveal from "./Reveal";

const Header = styled.div`
  margin-bottom: 3rem;
  max-width: 720px;
`;

const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 0.9rem;
  font-family: "JetBrains Mono", ui-monospace, "Cascadia Code", Consolas, monospace;
  font-size: 0.78rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({theme}) => theme.colors.primary};

  &::before {
    content: "";
    width: 28px;
    height: 2px;
    border-radius: 2px;
    background: ${({theme}) => theme.colors.accent};
  }
`;

const Heading = styled.h2`
  font-size: clamp(2rem, 4.2vw, 2.9rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.02em;
`;

const Subtitle = styled.p`
  margin-top: 1rem;
  font-size: 1.08rem;
  line-height: 1.7;
`;

interface Props {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ eyebrow, title, subtitle }: Props) {
  return (
    <Reveal>
      <Header>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading>{title}</Heading>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}
      </Header>
    </Reveal>
  );
}
