import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";

// ─── Styled Components ───────────────────────────────────────────────────────

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 40px;
  background: #264653;
  color: white;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 15px 20px;
  }
`;

const Logo = styled.h1`
  font-size: 24px;
  margin: 0;
  color: #f4a261;
  flex-shrink: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Menu = styled.ul`
  display: flex;
  gap: 25px;
  list-style: none;
  margin: 0;
  padding: 0;
  flex: 1;
  justify-content: center;
  align-items: center;

  @media (max-width: 768px) {
    gap: 10px;
  }
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: color 0.3s ease;

  &:hover {
    color: #e76f51;
  }

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const DropdownContainer = styled.div`
  position: relative;
  display: inline-block;
`;

const DropdownBtn = styled.button`
  background: none;
  border: none;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  transition: color 0.3s ease;
  padding: 0;

  &:hover {
    color: #e76f51;
  }

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

const DropdownContent = styled.div`
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  background: #1d3a4a;
  min-width: 200px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  padding: 10px 0;
  border-radius: 5px;
  display: ${(props) => (props.$open ? "block" : "none")};
`;

const DropdownLink = styled(Link)`
  color: white;
  padding: 12px 20px;
  text-decoration: none;
  display: block;
  font-size: 14px;
  transition: background 0.3s ease, color 0.3s ease;

  &:hover {
    background: #264653;
    color: #e76f51;
  }
`;

const AuthButtons = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-shrink: 0;
`;

const LoginBtn = styled(Link)`
  padding: 7px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  color: white;
  border: 1.5px solid white;
  background: transparent;
  transition: all 0.3s ease;

  &:hover {
    background: white;
    color: #264653;
  }

  @media (max-width: 768px) {
    font-size: 11px;
    padding: 5px 10px;
  }
`;

const SignupBtn = styled(Link)`
  padding: 7px 16px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  color: #264653;
  background: #f4a261;
  border: 1.5px solid #f4a261;
  transition: all 0.3s ease;

  &:hover {
    background: #e76f51;
    border-color: #e76f51;
    color: white;
  }

  @media (max-width: 768px) {
    font-size: 11px;
    padding: 5px 10px;
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
`;

const Avatar = styled(Link)`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f4a261;
  color: #264653;
  font-weight: 700;
  font-size: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  transition: background 0.3s ease;

  &:hover {
    background: #e76f51;
    color: white;
  }
`;

const LogoutBtn = styled.button`
  background: none;
  border: 1.5px solid #e76f51;
  color: #e76f51;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #e76f51;
    color: white;
  }

  @media (max-width: 768px) {
    font-size: 11px;
    padding: 5px 10px;
  }
`;

// ─── Component ────────────────────────────────────────────────────────────────

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const avatarLetter = user?.displayName?.[0] || user?.email?.[0] || "U";

  return (
    <Nav>
      <Logo>RSV Café</Logo>

      <Menu>
        <li><StyledLink to="/">Home</StyledLink></li>
        <li><StyledLink to="/menu">Menu</StyledLink></li>
        <li>
          {user
            ? <StyledLink to="/order">Order</StyledLink>
            : <StyledLink to="/login" title="Login to order">Order</StyledLink>
          }
        </li>
        <li><StyledLink to="/blog">Blog</StyledLink></li>

        <DropdownContainer ref={dropdownRef}>
          <DropdownBtn onClick={() => setDropdownOpen((prev) => !prev)}>
            More {dropdownOpen ? "▲" : "▼"}
          </DropdownBtn>
          <DropdownContent $open={dropdownOpen}>
            <DropdownLink to="/about"        onClick={() => setDropdownOpen(false)}>About Us</DropdownLink>
            <DropdownLink to="/testimonials" onClick={() => setDropdownOpen(false)}>Testimonials</DropdownLink>
            <DropdownLink to="/faq"          onClick={() => setDropdownOpen(false)}>FAQ</DropdownLink>
            <DropdownLink to="/contact"      onClick={() => setDropdownOpen(false)}>Contact</DropdownLink>
            <DropdownLink to="/terms"        onClick={() => setDropdownOpen(false)}>Terms & Conditions</DropdownLink>
          </DropdownContent>
        </DropdownContainer>
      </Menu>

      {user ? (
        <UserSection>
          <Avatar to="/profile" title="View Profile">
            {avatarLetter.toUpperCase()}
          </Avatar>
          <LogoutBtn onClick={handleLogout}>Logout</LogoutBtn>
        </UserSection>
      ) : (
        <AuthButtons>
          <LoginBtn to="/login">Login</LoginBtn>
          <SignupBtn to="/signup">Sign Up</SignupBtn>
        </AuthButtons>
      )}
    </Nav>
  );
};

export default Navbar;