import { useState } from "react";
import styled from "styled-components";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import Section from "../components/Section";
import SectionHeader from "../components/SectionHeader";
import Reveal from "../components/Reveal";
import ImageModal from "../components/ImageModal";
import { projects } from "../data/projects";

const MAX_TAGS = 6;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.75rem;

  & > div {
    display: flex;

    & > * {
      flex: 1;
    }
  }

  & > div:first-child {
    grid-column: 1 / -1;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Preview = styled.div`
  overflow: hidden;
  background: ${({theme}) => theme.colors.backgroundAlt};
  border-bottom: 1px solid ${({theme}) => theme.colors.border};
`;

const ProjectImage = styled.img`
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  transition: transform 0.5s ease;
`;

const PreviewButton = styled.button`
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(1.25rem, 3vw, 1.9rem);
`;

const Index = styled.span`
  font-family: "JetBrains Mono", ui-monospace, Consolas, monospace;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  color: ${({theme}) => theme.colors.accent};
`;

const ProjectName = styled.h3`
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.01em;
`;

const Description = styled.p`
  line-height: 1.7;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: auto;
  padding-top: 0.5rem;
`;

const Tag = styled.span`
  padding: 0.22rem 0.7rem;
  border-radius: 999px;
  background: ${({theme}) => theme.colors.primarySoft};
  color: ${({theme}) => theme.colors.primary};
  font-size: 0.78rem;
  font-weight: 600;
`;

const MoreTag = styled(Tag)`
  background: transparent;
  border: 1px solid ${({theme}) => theme.colors.border};
  color: ${({theme}) => theme.colors.textSecondary};
`;

const Link = styled.a`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: ${({theme}) => theme.colors.primary};
  font-size: 0.92rem;
  font-weight: 700;

  svg {
    font-size: 0.8rem;
    transition: transform 0.2s ease;
  }

  &:hover svg {
    transform: translate(3px, -3px);
  }
`;

const Card = styled.article<{ $featured: boolean }>`
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: ${({theme}) => theme.colors.surface};
  border: 1px solid ${({theme}) => theme.colors.border};
  border-radius: ${({theme}) => theme.radius.lg};
  box-shadow: ${({theme}) => theme.shadows.card};
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: ${({theme}) => theme.colors.primary}66;
    box-shadow: ${({theme}) => theme.shadows.cardHover};
  }

  &:hover ${ProjectImage} {
    transform: scale(1.04);
  }

  @media (min-width: 861px) {
    ${({ $featured }) =>
      $featured &&
      `
        flex-direction: row;

        ${Preview} {
          flex: 1.15;
          border-bottom: 0;
          border-right: 1px solid transparent;
        }

        ${ProjectImage} {
          height: 100%;
          aspect-ratio: auto;
        }

        ${Body} {
          flex: 1;
          justify-content: center;
        }

        ${ProjectName} {
          font-size: 1.9rem;
        }
      `}
  }
`;

const Projects = () => {
  const [preview, setPreview] = useState<{ src: string; alt: string } | null>(null);

  return (
    <Section id="projects">
      <SectionHeader
        eyebrow="04 / Projects"
        title="Things I've built."
        subtitle="A selection of products and tools, from data platforms to developer tooling."
      />

      <Grid>
        {projects.map((project, index) => {
          const visibleTags = project.technologies.slice(0, MAX_TAGS);
          const hiddenCount = project.technologies.length - visibleTags.length;

          return (
            <Reveal key={project.name} delay={(index % 2) * 0.08}>
              <Card $featured={index === 0}>
                <Preview>
                  <PreviewButton
                    type="button"
                    aria-label={`Enlarge ${project.name} screenshot`}
                    onClick={() =>
                      setPreview({
                        src: project.image,
                        alt: `Screenshot of the ${project.name} project interface`,
                      })
                    }
                  >
                    <ProjectImage
                      src={project.image}
                      alt={`Screenshot of the ${project.name} project interface`}
                      loading="lazy"
                      decoding="async"
                    />
                  </PreviewButton>
                </Preview>

                <Body>
                  <Index>{String(index + 1).padStart(2, "0")}</Index>
                  <ProjectName>{project.name}</ProjectName>
                  <Description>{project.description}</Description>

                  {project.url && (
                    <Link href={project.url} target="_blank" rel="noopener noreferrer">
                      View {project.name} <FaArrowUpRightFromSquare aria-hidden="true" />
                    </Link>
                  )}

                  <Tags>
                    {visibleTags.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                    {hiddenCount > 0 && <MoreTag>+{hiddenCount}</MoreTag>}
                  </Tags>
                </Body>
              </Card>
            </Reveal>
          );
        })}
      </Grid>

      <ImageModal image={preview} onClose={() => setPreview(null)} />
    </Section>
  );
};

export default Projects;
