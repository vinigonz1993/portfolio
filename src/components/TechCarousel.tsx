import styled from "styled-components";
import { technologies } from "../data/technologies";


const Wrapper = styled.div`
    overflow:hidden;
    width:100%;
    margin-top:0;
    margin-bottom:4rem;
    padding:0.5rem 0;
    mask-image:linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
    -webkit-mask-image:linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
`;

const Track = styled.div`
    display:flex;
    width:max-content;
    animation:scroll 45s linear infinite;

    @keyframes scroll {
        from {
            transform:translateX(0);
        }

        to {
            transform:translateX(-50%);
        }
    }

    &:hover{
        animation-play-state:paused;
    }
`;

const Tech = styled.div`
    display:flex;
    align-items:center;
    gap:0.65rem;
    padding:0.7rem 1.15rem;
    border-radius:999px;
    background:${({theme})=>theme.colors.surface};
    border:1px solid ${({theme})=>theme.colors.border};
    box-shadow:${({theme})=>theme.shadows.card};
    color:${({theme})=>theme.colors.text};
    font-size:0.92rem;
    font-weight:600;
    white-space:nowrap;
    margin-right:1rem;
        font-size:1.3rem;
        color:${({theme})=>theme.colors.primary};
    }
`;


const TechCarousel = () => {
    const items = [
        ...technologies,
        ...technologies
    ];

    return (
        <Wrapper>
            <Track>

            {items.map((tech,index)=>{

                const Icon = tech.icon;

                return (

                <Tech key={index}>
                    <Icon />
                    <span>
                    {tech.name}
                    </span>

                </Tech>

                )
            })}

        </Track>

        </Wrapper>

    )
}

export default TechCarousel;