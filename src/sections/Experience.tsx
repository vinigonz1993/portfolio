import styled from "styled-components";
import Section from "../components/Section";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import Card from "../utils/Card";
import { experiences } from "../data/experience";

const Timeline = styled.div`
  position: relative;
  max-width: 920px;

  &::before {
    content: "";
    position: absolute;
    top: 0.5rem;
    bottom: 0.5rem;
    left: 7px;
    width: 2px;
    background: linear-gradient(
      ${({theme}) => theme.colors.primary},
      ${({theme}) => theme.colors.border} 85%,
      transparent
    );
  }
`;

const TimelineItem = styled.div`
  position: relative;
  padding: 0 0 2rem 2.75rem;

  &:last-child {
    padding-bottom: 0;
  }
`;

const Dot = styled.div`
  position: absolute;
  top: 1.7rem;
  left: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${({theme}) => theme.colors.primary};
  border: 4px solid ${({theme}) => theme.colors.backgroundAlt};
  box-shadow: 0 0 0 2px ${({theme}) => theme.colors.primary}55;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
`;

const Role = styled.h3`
  font-size: 1.35rem;
  font-weight: 800;
`;

const Company = styled.h4`
  margin-top: 0.2rem;
  color: ${({theme}) => theme.colors.primary};
  font-size: 1rem;
  font-weight: 600;
`;

const Period = styled.span`
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  background: ${({theme}) => theme.colors.primarySoft};
  color: ${({theme}) => theme.colors.primary};
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: 0.78rem;
  font-weight: 500;
  white-space: nowrap;
`;

const List = styled.ul`
  list-style: none;
  display: grid;
  gap: 0.7rem;
  color: ${({theme}) => theme.colors.textSecondary};
  font-size: 0.98rem;
  line-height: 1.65;

  li {
    position: relative;
    padding-left: 1.4rem;
  }

  li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.62em;
    width: 7px;
    height: 7px;
    border-radius: 2px;
    background: ${({theme}) => theme.colors.accent};
    transform: rotate(45deg);
  }
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid ${({theme}) => theme.colors.border};
`;

const Tag = styled.span`
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  background: ${({theme}) => theme.colors.background};
  border: 1px solid ${({theme}) => theme.colors.border};
  color: ${({theme}) => theme.colors.textSecondary};
  font-size: 0.8rem;
  font-weight: 500;
`;

const Experience = () => (
  <Section id="experience" alt>
    <SectionHeader
      eyebrow="02 / Experience"
      title="Where I've made an impact."
    />

    <Timeline>
      {experiences.map((item) => (
        <TimelineItem key={`${item.sector}-${item.period}`}>
          <Dot />
          <Reveal>
            <Card>
              <Header>
                <div>
                  <Role>{item.role}</Role>
                  <Company>{item.sector}</Company>
                </div>
                <Period>{item.period}</Period>
              </Header>

              <List>
                {item.description.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </List>

              <Tags>
                {item.technologies.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </Tags>
            </Card>
          </Reveal>
        </TimelineItem>
      ))}
    </Timeline>
  </Section>
);

export default Experience;
