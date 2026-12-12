import styled from "styled-components";
import { FaGraduationCap } from "react-icons/fa";
import Section from "../components/Section";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import Card from "../utils/Card";

const education = [
  {
    degree: "Post-Graduate Certificate, Business Intelligence System Infrastructure",
    school: "Algonquin College · Ottawa, ON",
    year: "2023",
  },
  {
    degree: "Bachelor of Mechanical Engineering",
    school: "FAESA · Vitória, ES, Brazil",
    year: "2017",
  },
];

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

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Item = styled(Card)`
  display: flex;
  align-items: flex-start;
  gap: 1.1rem;
`;

const Icon = styled.div`
  flex-shrink: 0;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.primarySoft};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Degree = styled.h3`
  font-size: 1.05rem;
  line-height: 1.35;
  margin-bottom: 0.35rem;
`;

const School = styled.p`
  font-size: 0.95rem;
`;

const Year = styled.span`
  display: inline-block;
  margin-top: 0.6rem;
  color: ${({ theme }) => theme.colors.primary};
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: 0.8rem;
  font-weight: 500;
`;

const Education = () => (
  <Section id="education">
    <SectionHeader eyebrow="03 / Education" title="Foundation." />
    <Grid>
      {education.map((item) => (
        <Reveal key={item.degree}>
          <Item>
            <Icon>
              <FaGraduationCap />
            </Icon>
            <div>
              <Degree>{item.degree}</Degree>
              <School>{item.school}</School>
              <Year>{item.year}</Year>
            </div>
          </Item>
        </Reveal>
      ))}
    </Grid>
  </Section>
);

export default Education;
