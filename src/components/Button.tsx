import styled, { css } from "styled-components";

interface ButtonProps {
  $variant?: "primary" | "ghost";
}

export const Button = styled.a<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.85rem 1.55rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.95rem;
  cursor: pointer;
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease,
    border-color 0.2s ease, box-shadow 0.2s ease;

  ${({ $variant = "primary", theme }) =>
    $variant === "primary"
      ? css`
          background: ${theme.colors.primary};
          color: ${theme.colors.onPrimary};
          box-shadow: 0 10px 24px ${theme.colors.primary}40;

          &:hover {
            background: ${theme.colors.primaryDark};
            transform: translateY(-2px);
          }
        `
      : css`
          background: ${theme.colors.surface};
          color: ${theme.colors.text};
          border: 1px solid ${theme.colors.border};

          svg {
            color: ${theme.colors.primary};
            transition: color 0.2s ease;
          }

          &:hover {
            background: ${theme.colors.primary};
            border-color: ${theme.colors.primary};
            color: ${theme.colors.onPrimary};
            transform: translateY(-2px);

            svg {
              color: ${theme.colors.onPrimary};
            }
          }
        `}

  &:focus-visible {
    outline: 3px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 3px;
  }
`;
