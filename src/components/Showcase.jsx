import styled, { keyframes, css } from "styled-components";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

import bg1 from "../assets/rsv-cafe-header.webp";
import bg2 from "../assets/cafe-header-desktop.webp";
import bg3 from "../assets/coffees cafe.jpg";

// ─── Slides data ──────────────────────────────────────────────
const slides = [
  {
    bg: bg1,
    tag: "☕ Est. 2020",
    title: "Coffee Café Day",
    subtitle: "Great ideas start with a good coffee",
    btnLabel: "Order Now",
    btnTo: "/order",
    accent: "#e76f51",
  },
  {
    bg: bg2,
    tag: "🌿 Fresh & Warm",
    title: "Your Morning Ritual",
    subtitle: "Hand-crafted brews made just for you",
    btnLabel: "View Menu",
    btnTo: "/menu",
    accent: "#f4a261",
  },
  {
    bg: bg3,
    tag: "✨ Premium Blends",
    title: "Taste the Difference",
    subtitle: "Every sip tells a story of passion",
    btnLabel: "Explore Blog",
    btnTo: "/blog",
    accent: "#e9c46a",
  },
];

// ─── Animations ───────────────────────────────────────────────
const slideUp = keyframes`
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const progressAnim = keyframes`
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
`;

const shimmer = keyframes`
  0%   { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

// ─── Layout ───────────────────────────────────────────────────
const Section = styled.section`
  height: 100vh;
  min-height: 640px;
  position: relative;
  overflow: hidden;
  font-family: inherit;
`;

// ─── Background slide ─────────────────────────────────────────
const Slide = styled.div`
  position: absolute;
  inset: 0;
  background-image: url(${(p) => p.$bg});
  background-size: cover;
  background-position: center;
  opacity: ${(p) => (p.$active ? 1 : 0)};
  transform: ${(p) => (p.$active ? "scale(1)" : "scale(1.04)")};
  transition: opacity 1.1s ease, transform 1.1s ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      160deg,
      rgba(0,0,0,0.18) 0%,
      rgba(10,20,25,0.52) 45%,
      rgba(10,20,25,0.82) 100%
    );
  }
`;

// ─── Content ──────────────────────────────────────────────────
const Content = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  padding: 0 8vw;
  max-width: 780px;

  @media (max-width: 600px) {
    align-items: center;
    text-align: center;
    padding: 0 24px;
    max-width: 100%;
  }
`;

const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: ${(p) => p.$accent}22;
  border: 1px solid ${(p) => p.$accent}88;
  color: ${(p) => p.$accent};
  font-size: 13px;
  font-weight: 700;
  padding: 7px 18px;
  border-radius: 30px;
  margin-bottom: 22px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  backdrop-filter: blur(8px);
  animation: ${slideUp} 0.6s ease both;
`;

const Title = styled.h1`
  font-size: clamp(38px, 6.5vw, 78px);
  font-weight: 900;
  color: #fff;
  line-height: 1.05;
  margin-bottom: 18px;
  letter-spacing: -1px;
  text-shadow: 0 4px 24px rgba(0,0,0,0.35);
  animation: ${slideUp} 0.6s ease 0.1s both;

  /* warm shimmer on title */
  background: linear-gradient(
    90deg,
    #fff 30%,
    #f4a261 50%,
    #fff 70%
  );
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: ${slideUp} 0.6s ease 0.1s both,
             ${shimmer} 4s linear 0.7s infinite;
`;

const Subtitle = styled.p`
  font-size: clamp(15px, 1.8vw, 19px);
  color: rgba(255,255,255,0.78);
  margin-bottom: 36px;
  max-width: 460px;
  line-height: 1.7;
  animation: ${slideUp} 0.6s ease 0.2s both;
`;

const BtnRow = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  animation: ${slideUp} 0.6s ease 0.3s both;
`;

const PrimaryBtn = styled(Link)`
  background: ${(p) => p.$accent};
  color: #fff;
  text-decoration: none;
  padding: 15px 34px;
  border-radius: 50px;
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.4px;
  box-shadow: 0 6px 24px ${(p) => p.$accent}66;
  transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;

  &:hover {
    transform: translateY(-3px);
    filter: brightness(1.1);
    box-shadow: 0 10px 32px ${(p) => p.$accent}88;
  }
`;

const SecondaryBtn = styled(Link)`
  color: #fff;
  text-decoration: none;
  padding: 14px 32px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 15px;
  border: 1.5px solid rgba(255,255,255,0.45);
  backdrop-filter: blur(8px);
  background: rgba(255,255,255,0.1);
  transition: background 0.2s, transform 0.2s, border-color 0.2s;

  &:hover {
    background: rgba(255,255,255,0.2);
    border-color: rgba(255,255,255,0.7);
    transform: translateY(-3px);
  }
`;

// ─── Decorative side label ────────────────────────────────────
const SideLabel = styled.div`
  position: absolute;
  right: 32px;
  top: 50%;
  transform: translateY(-50%) rotate(90deg);
  z-index: 3;
  color: rgba(255,255,255,0.35);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;

  @media (max-width: 600px) { display: none; }
`;

// ─── Counter ──────────────────────────────────────────────────
const Counter = styled.div`
  position: absolute;
  top: 28px;
  right: 28px;
  z-index: 3;
  display: flex;
  align-items: baseline;
  gap: 4px;
  color: rgba(255,255,255,0.9);

  .current {
    font-size: 28px;
    font-weight: 900;
    line-height: 1;
    color: #f4a261;
  }
  .sep {
    font-size: 13px;
    color: rgba(255,255,255,0.4);
    margin: 0 2px;
  }
  .total {
    font-size: 14px;
    color: rgba(255,255,255,0.5);
  }
`;

// ─── Arrows ───────────────────────────────────────────────────
const ArrowsWrapper = styled.div`
  position: absolute;
  bottom: 60px;
  right: 8vw;
  z-index: 3;
  display: flex;
  gap: 10px;

  @media (max-width: 600px) {
    bottom: 70px;
    right: 50%;
    transform: translateX(50%);
  }
`;

const Arrow = styled.button`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1.5px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.08);
  color: white;
  font-size: 20px;
  cursor: pointer;
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s;

  &:hover {
    background: ${(p) => p.$accent || "#e76f51"};
    border-color: transparent;
    transform: scale(1.1);
    box-shadow: 0 4px 16px rgba(231,111,81,0.5);
  }
`;

// ─── Dots ─────────────────────────────────────────────────────
const Dots = styled.div`
  position: absolute;
  bottom: 28px;
  left: 8vw;
  z-index: 3;
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 600px) {
    left: 50%;
    transform: translateX(-50%);
  }
`;

const Dot = styled.button`
  height: 4px;
  width: ${(p) => (p.$active ? "36px" : "14px")};
  border-radius: 2px;
  background: ${(p) =>
    p.$active ? (p.$accent || "#e76f51") : "rgba(255,255,255,0.35)"};
  border: none;
  cursor: pointer;
  padding: 0;
  transition: width 0.35s ease, background 0.35s ease;
`;

// ─── Progress bar ─────────────────────────────────────────────
const ProgressTrack = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: rgba(255,255,255,0.1);
  z-index: 3;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #e76f51, #f4a261, #e9c46a);
  transform-origin: left center;
  animation: ${progressAnim} 4s linear;
`;

// ─── Scroll hint ──────────────────────────────────────────────
const bounceDown = keyframes`
  0%, 100% { transform: translateY(0); opacity: 0.6; }
  50%       { transform: translateY(7px); opacity: 1; }
`;

const ScrollHint = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  color: rgba(255,255,255,0.5);
  font-size: 22px;
  animation: ${bounceDown} 1.8s ease infinite;

  @media (max-width: 600px) { display: none; }
`;

// ─── Component ────────────────────────────────────────────────
const Showcase = () => {
  const [current, setCurrent] = useState(0);
  const [progKey, setProgKey] = useState(0);

  const goTo = (index) => {
    setCurrent((index + slides.length) % slides.length);
    setProgKey((k) => k + 1);
  };

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  useEffect(() => {
    const t = setTimeout(next, 4000);
    return () => clearTimeout(t);
  }, [current]);

  const accent = slides[current].accent;

  return (
    <Section>
      {/* Background slides */}
      {slides.map((s, i) => (
        <Slide key={i} $bg={s.bg} $active={i === current} />
      ))}

      {/* Slide counter */}
      <Counter>
        <span className="current">{String(current + 1).padStart(2, "0")}</span>
        <span className="sep">/</span>
        <span className="total">{String(slides.length).padStart(2, "0")}</span>
      </Counter>

      {/* Side label */}
      <SideLabel>RSV Café · Since 2020</SideLabel>

      {/* Text content */}
      <Content key={current}>
        <Tag $accent={accent}>{slides[current].tag}</Tag>
        <Title>{slides[current].title}</Title>
        <Subtitle>{slides[current].subtitle}</Subtitle>
        <BtnRow>
          <PrimaryBtn to={slides[current].btnTo} $accent={accent}>
            {slides[current].btnLabel}
          </PrimaryBtn>
          <SecondaryBtn to="/about">Our Story ↗</SecondaryBtn>
        </BtnRow>
      </Content>

      {/* Arrow controls */}
      <ArrowsWrapper>
        <Arrow $accent={accent} onClick={prev}>‹</Arrow>
        <Arrow $accent={accent} onClick={next}>›</Arrow>
      </ArrowsWrapper>

      {/* Dot indicators */}
      <Dots>
        {slides.map((_, i) => (
          <Dot
            key={i}
            $active={i === current}
            $accent={accent}
            onClick={() => goTo(i)}
          />
        ))}
      </Dots>

      {/* Progress bar */}
      <ProgressTrack>
        <ProgressFill key={progKey} />
      </ProgressTrack>

      {/* Scroll hint */}
      <ScrollHint>↓</ScrollHint>
    </Section>
  );
};

export default Showcase;