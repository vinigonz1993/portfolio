import styled from "styled-components";
import { FaBriefcase, FaCloud, FaCheckCircle, FaShieldAlt } from "react-icons/fa";
import Section from "../components/Section";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import TechCarousel from "../components/TechCarousel";

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Content = styled.div`
  font-size: 1.1rem;
  line-height: 1.85;
  max-width: 680px;

  p + p {
    margin-top: 1.25rem;
  }
`;

const Highlight = styled.span`
  color: ${({theme}) => theme.colors.text};
  font-weight: 700;
  background: linear-gradient(transparent 62%, ${({theme}) => theme.colors.primary}33 62%);
`;

const Facts = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

const Fact = styled.div`
  background: ${({theme}) => theme.colors.surface};
  border: 1px solid ${({theme}) => theme.colors.border};
  border-radius: ${({theme}) => theme.radius.lg};
  box-shadow: ${({theme}) => theme.shadows.card};
  padding: 1.25rem;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({theme}) => theme.colors.primary};
    box-shadow: ${({theme}) => theme.shadows.cardHover};
  }
`;

const Icon = styled.div`
  width: 42px;
  height: 42px;
  margin-bottom: 0.9rem;
  border-radius: 12px;
  background: ${({theme}) => theme.colors.primarySoft};
  color: ${({theme}) => theme.colors.primary};
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const FactContent = styled.div`
  line-height: 1.35;

  strong {
    display: block;
    font-family: "Manrope", "DM Sans", sans-serif;
    font-size: 1.15rem;
    font-weight: 800;
    color: ${({theme}) => theme.colors.text};
    margin-bottom: 0.25rem;
  }

  span {
    font-size: 0.85rem;
    color: ${({theme}) => theme.colors.textSecondary};
  }
`;

const About = () => (
  <Section id="about">
    <SectionHeader
      eyebrow="01 / About"
      title="Production systems, built to last."
    />

    <TechCarousel />

    <Layout>
      <Reveal>
        <Content>
          <p>
            I'm a <Highlight>Senior Software Engineer</Highlight> with +8 years of
            experience building production backend and full-stack systems, most
            recently a platform that handles sensitive data under strict
            compliance requirements (<Highlight>PHIPA</Highlight>).
          </p>

          <p>
            My core stack is{" "}
            <Highlight>Python, Django REST Framework, Node.js/NestJS, React, and TypeScript</Highlight>,
            backed by <Highlight>PostgreSQL and RabbitMQ</Highlight>. I run production
            infrastructure on <Highlight>AWS EKS with Terraform</Highlight>, with{" "}
            <Highlight>GitHub Actions</Highlight> CI/CD for repeatable multi-environment releases.
          </p>

          <p>
            I enjoy owning systems end to end: secure, compliant data handling,{" "}
            <Highlight>integrations of all kinds</Highlight> (third-party APIs, SSO, and
            external systems), and <Highlight>test-driven development</Highlight> with
            high coverage.
          </p>
        </Content>
      </Reveal>

      <Reveal delay={0.1}>
        <Facts>
          <Fact>
            <Icon><FaBriefcase /></Icon>
            <FactContent>
              <strong>8+ years</strong>
              <span>Building production software</span>
            </FactContent>
          </Fact>

          <Fact>
            <Icon><FaCheckCircle /></Icon>
            <FactContent>
              <strong>99% coverage</strong>
              <span>TDD and integration tests</span>
            </FactContent>
          </Fact>

          <Fact>
            <Icon><FaShieldAlt /></Icon>
            <FactContent>
              <strong>Security &amp; compliance</strong>
              <span>RBAC, encryption, audit logging</span>
            </FactContent>
          </Fact>

          <Fact>
            <Icon><FaCloud /></Icon>
            <FactContent>
              <strong>AWS EKS</strong>
              <span>Terraform and CI/CD releases</span>
            </FactContent>
          </Fact>
        </Facts>
      </Reveal>
    </Layout>
  </Section>
);

export default About;
