import { useEffect, useRef } from "react";
import styled from "styled-components";
import { FaXmark } from "react-icons/fa6";

const Dialog = styled.dialog`
  margin: auto;
  padding: 0;
  max-width: 94vw;
  max-height: 92vh;
  overflow: hidden;
  border: 1px solid ${({theme}) => theme.colors.border};
  border-radius: ${({theme}) => theme.radius.lg};
  background: ${({theme}) => theme.colors.surface};

  &::backdrop {
    background: rgba(0, 0, 0, 0.8);
  }
`;

const Image = styled.img`
  display: block;
  max-width: 94vw;
  max-height: 92vh;
`;

const Close = styled.button`
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: flex;
  padding: 0.6rem;
  border: 0;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.65);
  color: #fff;
  cursor: pointer;
`;

interface ImageModalProps {
  image: { src: string; alt: string } | null;
  onClose: () => void;
}

const ImageModal = ({ image, onClose }: ImageModalProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!image) return;

    ref.current?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [image]);

  if (!image) return null;

  return (
    <Dialog
      ref={ref}
      aria-label={image.alt}
      onClose={onClose}
      // A click on the backdrop targets the dialog element itself
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <Image src={image.src} alt={image.alt} />
      <Close type="button" onClick={onClose} aria-label="Close image">
        <FaXmark aria-hidden="true" />
      </Close>
    </Dialog>
  );
};

export default ImageModal;
