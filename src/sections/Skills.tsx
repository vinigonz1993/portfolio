import styled from "styled-components";
import Section from "../components/Section";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import Card from "../utils/Card";
import { technologies } from "../data/technologies";
import { projects } from "../data/projects";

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

const Popup = styled.div`
  position: absolute;
  bottom: calc(100% + 10px);
  left: 50%;
  transform: translate(-50%, 4px);
  min-width: 160px;
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  background: ${({theme}) => theme.colors.surface};
  border: 1px solid ${({theme}) => theme.colors.primary};
  box-shadow: ${({theme}) => theme.shadows.card};
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s;
  z-index: 20;
  text-align: left;
`;

const PopupTitle = styled.div`
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({theme}) => theme.colors.primary};
  margin-bottom: 0.4rem;
`;

const PopupList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 0.85rem;
  font-weight: 500;
  color: ${({theme}) => theme.colors.text};
  white-space: nowrap;

  li + li {
    margin-top: 0.2rem;
  }
`;

const SkillWrapper = styled.div`
  position: relative;

  &:hover ${Popup}, &:focus-within ${Popup} {
    opacity: 1;
    visibility: visible;
    transform: translate(-50%, 0);
  }
`;

const projectsUsing = (techName: string) =>
  projects
    .filter((project) =>
      project.technologies.some((t) => {
        const a = t.toLowerCase();
        const b = techName.toLowerCase();
        return a === b || b.startsWith(a + " (");
      })
    )
    .map((project) => project.name);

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
                    const used = projectsUsing(tech.name);
                    return (
                      <SkillWrapper key={tech.name}>
                        <Skill tabIndex={used.length ? 0 : undefined}>
                          <Icon />
                          {tech.name}
                        </Skill>
                        {used.length > 0 && (
                          <Popup role="tooltip">
                            <PopupTitle>Used in</PopupTitle>
                            <PopupList>
                              {used.map((name) => (
                                <li key={name}>{name}</li>
                              ))}
                            </PopupList>
                          </Popup>
                        )}
                      </SkillWrapper>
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
