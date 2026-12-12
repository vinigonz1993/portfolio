import { useEffect, useState } from "react";
import styled from "styled-components";
import { FaMoon, FaSun } from "react-icons/fa";
import badge from "../assets/vinicius-gonzalez-badge.png";
import { useThemeMode } from "../styles/useThemeMode";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  background: ${({ theme }) => theme.colors.navBackground};
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Container = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: auto;
  min-height: 68px;
  padding: 0 clamp(1.25rem, 5vw, 3rem);
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 860px) {
    flex-wrap: wrap;
    gap: 0.5rem 1rem;
    padding-top: 0.7rem;
  }
`;

const Logo = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  margin-right: auto;

  img {
    width: 38px;
    height: 38px;
    border-radius: 10px;
  }
`;

const LogoText = styled.span`
  display: flex;
  flex-direction: column;
  line-height: 1.15;

  strong {
    font-family: "Manrope", "DM Sans", sans-serif;
    font-size: 1.02rem;
    font-weight: 800;
    color: ${({ theme }) => theme.colors.text};
  }

  small {
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Links = styled.div`
  display: flex;
  gap: 0.25rem;

  @media (max-width: 860px) {
    order: 3;
    width: 100%;
    overflow-x: auto;
    padding-bottom: 0.6rem;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

interface LinkProps {
  $active: boolean;
}

const Link = styled.a<LinkProps>`
  position: relative;
  padding: 0.5rem 0.85rem;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  color: ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.textSecondary)};
  background: ${({ theme, $active }) => ($active ? theme.colors.primarySoft : "transparent")};
  transition: color 0.2s ease, background 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
`;

const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Cta = styled.a`
  padding: 0.55rem 1.1rem;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.onPrimary};
  font-size: 0.9rem;
  font-weight: 700;
  transition: transform 0.2s ease, background 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-1px);
  }
`;

const Navbar = () => {
  const { mode, toggle } = useThemeMode();
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <Nav>
      <Container>
        <Logo href="#" aria-label="Vinicius Gonzalez home">
          <img src={badge} alt="" />
          <LogoText>
            <strong>Vinicius Gonzalez</strong>
            <small>Senior Software Engineer</small>
          </LogoText>
        </Logo>

        <Links>
          {links.map(({ id, label }) => (
            <Link key={id} href={`#${id}`} $active={active === id}>
              {label}
            </Link>
          ))}
        </Links>

        <Actions>
          <IconButton
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} theme`}
          >
            {mode === "dark" ? <FaSun /> : <FaMoon />}
          </IconButton>
          <Cta href="mailto:vinigonzalez1993@gmail.com">Let's talk</Cta>
        </Actions>
      </Container>
    </Nav>
  );
};

export default Navbar;
