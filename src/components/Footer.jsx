import styled, { keyframes } from "styled-components";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { MdLocationOn, MdPhone, MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";
import { useState } from "react";

// ─── Animations ───────────────────────────────────────────────
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 0 0 rgba(231, 111, 81, 0.4); }
  50%       { box-shadow: 0 0 0 8px rgba(231, 111, 81, 0); }
`;

// ─── Wrapper ──────────────────────────────────────────────────
const Foot = styled.footer`
  background: #1a2e35;
  color: #e0d6cc;
  font-family: inherit;
  position: relative;
`;

const WarmStrip = styled.div`
  height: 5px;
  background: linear-gradient(90deg, #e76f51, #f4a261, #e9c46a, #f4a261, #e76f51);
`;

// ─── Full-width Newsletter Banner ─────────────────────────────
const NewsletterBanner = styled.div`
  background: linear-gradient(135deg, #e76f51 0%, #f4a261 50%, #e9c46a 100%);
  padding: 50px 20px;
  text-align: center;
  position: relative;
  overflow: hidden;

  /* decorative blobs */
  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
  }
  &::before {
    width: 300px; height: 300px;
    top: -100px; left: -80px;
  }
  &::after {
    width: 200px; height: 200px;
    bottom: -80px; right: -50px;
  }
`;

const BannerInner = styled.div`
  max-width: 600px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const BannerIcon = styled.div`
  font-size: 42px;
  margin-bottom: 12px;
  line-height: 1;
`;

const BannerTitle = styled.h3`
  font-size: 28px;
  font-weight: 900;
  color: #1a2e35;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
`;

const BannerSubtitle = styled.p`
  font-size: 14px;
  color: rgba(26, 46, 53, 0.75);
  margin-bottom: 28px;
  line-height: 1.6;
`;

const BannerInputRow = styled.div`
  display: flex;
  max-width: 460px;
  margin: 0 auto;
  border-radius: 50px;
  overflow: hidden;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  background: white;
`;

const BannerEmailInput = styled.input`
  flex: 1;
  padding: 14px 22px;
  border: none;
  background: transparent;
  font-size: 14px;
  color: #1a2e35;
  outline: none;
  font-family: inherit;
  &::placeholder { color: #aaa; }
`;

const BannerSubBtn = styled.button`
  background: #1a2e35;
  color: #f4a261;
  border: none;
  padding: 14px 28px;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  letter-spacing: 0.5px;
  transition: background 0.2s, color 0.2s;
  animation: ${pulse} 2.5s infinite;

  &:hover {
    background: #e76f51;
    color: white;
  }
`;

const BannerSuccess = styled.p`
  margin-top: 16px;
  font-size: 14px;
  font-weight: 700;
  color: #1a2e35;
  background: rgba(255,255,255,0.35);
  display: inline-block;
  padding: 6px 18px;
  border-radius: 20px;
`;

const BannerBadges = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

const Badge = styled.span`
  background: rgba(26, 46, 53, 0.12);
  color: #1a2e35;
  font-size: 12px;
  font-weight: 600;
  padding: 5px 14px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 5px;
`;

// ─── Main footer area ─────────────────────────────────────────
const MainFooter = styled.div`
  padding: 60px 20px 0;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const BrandRow = styled.div`
  text-align: center;
  margin-bottom: 50px;
  animation: ${fadeUp} 0.6s ease both;
`;

const BrandLogo = styled.div`
  font-size: 38px;
  font-weight: 900;
  color: #f4a261;
  letter-spacing: 2px;
  margin-bottom: 8px;
  span { color: #e9c46a; }
`;

const BrandTagline = styled.p`
  font-size: 14px;
  color: #9ab0b8;
  letter-spacing: 1.5px;
  text-transform: uppercase;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 40px;
  margin-bottom: 50px;
`;

const Col = styled.div``;

const ColTitle = styled.h4`
  color: #f4a261;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(244, 162, 97, 0.25);
`;

const NavList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const NavItem = styled.li`
  margin-bottom: 12px;
`;

const NavLink = styled(Link)`
  color: #b0c4cb;
  text-decoration: none;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.25s, gap 0.25s;

  &::before {
    content: "›";
    color: #e76f51;
    font-size: 16px;
  }

  &:hover {
    color: #f4a261;
    gap: 12px;
  }
`;

const HourRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: ${(p) => (p.$closed ? "#566a70" : "#b0c4cb")};
  margin-bottom: 10px;
  padding-bottom: 10px;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.08);
  opacity: ${(p) => (p.$closed ? "0.65" : "1")};

  span:last-child {
    color: ${(p) => (p.$closed ? "#e63946" : "#e9c46a")};
    font-weight: 700;
    font-size: 12px;
    letter-spacing: ${(p) => (p.$closed ? "1px" : "0")};
    text-transform: ${(p) => (p.$closed ? "uppercase" : "none")};
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 14px;
  font-size: 13.5px;
  color: #b0c4cb;
  line-height: 1.5;

  svg {
    color: #e76f51;
    font-size: 17px;
    flex-shrink: 0;
    margin-top: 2px;
  }

  a {
    color: #b0c4cb;
    text-decoration: none;
    transition: color 0.2s;
    &:hover { color: #f4a261; }
  }
`;

const SocialRow = styled.div`
  display: flex;
  gap: 14px;
  margin-top: 16px;
`;

const SocialIcon = styled.a`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(244, 162, 97, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #b0c4cb;
  font-size: 18px;
  text-decoration: none;
  transition: all 0.25s;

  &:hover {
    transform: translateY(-3px);
    border-color: ${(p) => p.$hoverColor};
    color: ${(p) => p.$hoverColor};
    background: rgba(255, 255, 255, 0.12);
  }
`;

const BottomBar = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  padding: 20px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
`;

const Copyright = styled.p`
  font-size: 13px;
  color: #6a8a93;
  margin: 0;
  span { color: #e76f51; }
`;

const BackToTop = styled.button`
  background: #e76f51;
  color: white;
  border: none;
  padding: 9px 18px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: background 0.2s, transform 0.2s;

  &:hover {
    background: #f4a261;
    transform: translateY(-2px);
  }
`;

// ─── Component ────────────────────────────────────────────────
const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const hours = [
    { day: "Monday",    time: "4PM – 11PM", closed: false },
    { day: "Tuesday",   time: "4PM – 11PM", closed: false },
    { day: "Wednesday", time: "4PM – 11PM", closed: false },
    { day: "Thursday",  time: "4PM – 11PM", closed: false },
    { day: "Friday",    time: "4PM – 11PM", closed: false },
    { day: "Saturday",  time: "Closed",     closed: true  },
    { day: "Sunday",    time: "Closed",     closed: true  },
  ];

  return (
    <Foot>
      <WarmStrip />

      {/* ── Full-width Newsletter Banner ── */}
      <NewsletterBanner>
        <BannerInner>
          <BannerIcon>☕</BannerIcon>
          <BannerTitle>Join the RSV Coffee Club</BannerTitle>
          <BannerSubtitle>
            Weekly brewing tips, secret menu drops &amp; exclusive offers —
            delivered every Monday morning to fuel your week.
          </BannerSubtitle>

          <BannerInputRow>
            <BannerEmailInput
              type="email"
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
            />
            <BannerSubBtn onClick={handleSubscribe}>Subscribe →</BannerSubBtn>
          </BannerInputRow>

          {subscribed ? (
            <BannerSuccess>✓ Welcome to the club! See you Monday.</BannerSuccess>
          ) : (
            <BannerBadges>
              <Badge>✦ No spam</Badge>
              <Badge>✦ Unsubscribe anytime</Badge>
              <Badge>✦ Free to join</Badge>
            </BannerBadges>
          )}
        </BannerInner>
      </NewsletterBanner>

      {/* ── Main Footer ── */}
      <MainFooter>
        <Container>

          {/* Brand */}
          <BrandRow>
            <BrandLogo>RSV <span>Café</span></BrandLogo>
            <BrandTagline>Brewed with love · Open Mon – Fri</BrandTagline>
          </BrandRow>

          <Grid>

            {/* Quick Links */}
            <Col>
              <ColTitle>Quick Links</ColTitle>
              <NavList>
                {[
                  { to: "/",        label: "Home" },
                  { to: "/menu",    label: "Menu" },
                  { to: "/order",   label: "Order Online" },
                  { to: "/blog",    label: "Blog" },
                  { to: "/about",   label: "About Us" },
                  { to: "/contact", label: "Contact" },
                  { to: "/faq",     label: "FAQ" },
                  { to: "/terms",   label: "Terms & Conditions" },
                ].map((item) => (
                  <NavItem key={item.to}>
                    <NavLink to={item.to}>{item.label}</NavLink>
                  </NavItem>
                ))}
              </NavList>
            </Col>

            {/* Opening Hours */}
            <Col>
              <ColTitle>Opening Hours</ColTitle>
              {hours.map((row) => (
                <HourRow key={row.day} $closed={row.closed}>
                  <span>{row.day}</span>
                  <span>{row.time}</span>
                </HourRow>
              ))}
            </Col>

            {/* Contact + Social */}
            <Col>
              <ColTitle>Contact Us</ColTitle>
              <ContactItem>
                <MdLocationOn />
                <span>Mandirampadi, Ranni<br />Pathanamthitta, Kerala 689673</span>
              </ContactItem>
              <ContactItem>
                <MdPhone />
                <a href="tel:+919876543210">+91 98765 43210</a>
              </ContactItem>
              <ContactItem>
                <MdEmail />
                <a href="mailto:hello@rsvcafe.in">hello@rsvcafe.in</a>
              </ContactItem>

              <ColTitle style={{ marginTop: "24px" }}>Follow Us</ColTitle>
              <SocialRow>
                <SocialIcon href="https://facebook.com"  target="_blank" rel="noopener noreferrer" $hoverColor="#1877F2" aria-label="Facebook"><FaFacebook /></SocialIcon>
                <SocialIcon href="https://instagram.com" target="_blank" rel="noopener noreferrer" $hoverColor="#E4405F" aria-label="Instagram"><FaInstagram /></SocialIcon>
                <SocialIcon href="https://youtube.com"   target="_blank" rel="noopener noreferrer" $hoverColor="#FF0000" aria-label="YouTube"><FaYoutube /></SocialIcon>
              </SocialRow>
            </Col>

          </Grid>

          {/* Bottom Bar */}
          <BottomBar>
            <Copyright>
              © 2026 <span>RSV Café</span>. All rights reserved.
            </Copyright>
            <BackToTop onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
              ↑ Back to Top
            </BackToTop>
          </BottomBar>

        </Container>
      </MainFooter>
    </Foot>
  );
};

export default Footer;