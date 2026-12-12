import styled from "styled-components";
import Section from "../components/Section";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import Card from "../utils/Card";
import { technologies } from "../data/technologies";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;

  & > div {
    display: flex;

    & > * {
      flex: 1;
    }
  }

  & > div:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Category = styled.h3`
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 1.25rem;
  color: ${({theme}) => theme.colors.primary};
`;

const Items = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
`;

const Skill = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.5rem 0.85rem;
  border-radius: 999px;
  background: ${({theme}) => theme.colors.background};
  border: 1px solid ${({theme}) => theme.colors.border};
  color: ${({theme}) => theme.colors.text};
  font-size: 0.9rem;
  font-weight: 500;
  transition: border-color 0.2s ease, transform 0.2s ease;

  svg {
    font-size: 1.1rem;
    color: ${({theme}) => theme.colors.primary};
  }

  &:hover {
    border-color: ${({theme}) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const Skills = () => {
  const categories = [...new Set(technologies.map((tech) => tech.category))];

  return (
    <Section id="skills" alt>
      <SectionHeader
        eyebrow="05 / Skills"
        title="The toolkit I work with."
      />

      <Grid>
        {categories.map((category) => (
          <Reveal key={category}>
            <Card>
              <Category>{category}</Category>
              <Items>
                {technologies
                  .filter((tech) => tech.category === category)
                  .map((tech) => {
                    const Icon = tech.icon;
                    return (
                      <Skill key={tech.name}>
                        <Icon />
                        {tech.name}
                      </Skill>
                    );
                  })}
              </Items>
            </Card>
          </Reveal>
        ))}
      </Grid>
    </Section>
  );
};

export default Skills;
