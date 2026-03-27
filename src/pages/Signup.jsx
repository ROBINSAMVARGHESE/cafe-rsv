import { useContext, useState } from "react";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import styled from "styled-components";

const Box = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a0a00 0%, #3d1a00 50%, #1a0a00 100%);
  padding: 20px;
`;

const Card = styled.div`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(244, 162, 97, 0.2);
  border-radius: 24px;
  padding: 48px 40px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.4);
`;

const Logo = styled.div`
  text-align: center;
  margin-bottom: 32px;

  .icon {
    font-size: 40px;
    margin-bottom: 8px;
  }

  h1 {
    font-size: 26px;
    font-weight: 900;
    color: #fff;
    letter-spacing: -0.5px;
  }

  p {
    color: rgba(255, 255, 255, 0.45);
    font-size: 14px;
    margin-top: 4px;
  }
`;

const Label = styled.label`
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.6);
  margin-bottom: 8px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 18px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(244, 162, 97, 0.2);
  border-radius: 12px;
  color: #fff;
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
  margin-bottom: 20px;

  &::placeholder {
    color: rgba(255, 255, 255, 0.25);
  }

  &:focus {
    border-color: #f4a261;
    background: rgba(244, 162, 97, 0.08);
  }
`;

const Btn = styled.button`
  width: 100%;
  padding: 15px;
  background: linear-gradient(90deg, #e76f51, #f4a261);
  color: #fff;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  letter-spacing: 0.4px;
  box-shadow: 0 6px 24px rgba(231, 111, 81, 0.4);
  transition: transform 0.2s, box-shadow 0.2s, filter 0.2s;
  margin-top: 4px;

  &:hover {
    transform: translateY(-2px);
    filter: brightness(1.1);
    box-shadow: 0 10px 32px rgba(231, 111, 81, 0.55);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Footer = styled.p`
  text-align: center;
  margin-top: 24px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.4);

  a {
    color: #f4a261;
    font-weight: 700;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Error = styled.p`
  color: #ff6b6b;
  font-size: 13px;
  margin-bottom: 16px;
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.2);
  border-radius: 8px;
  padding: 10px 14px;
`;

const Success = styled.p`
  color: #51cf66;
  font-size: 13px;
  margin-bottom: 16px;
  background: rgba(81, 207, 102, 0.1);
  border: 1px solid rgba(81, 207, 102, 0.2);
  border-radius: 8px;
  padding: 10px 14px;
`;

export default function Signup() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = () => {
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      setSuccess("");
      return;
    }
    setError("");
    const newUser = {
      name,
      email,
      avatar: `https://i.pravatar.cc/150?u=${email}`,
      history: [],
    };
    login(newUser);
    setSuccess("Account created! Redirecting...");
    setTimeout(() => navigate("/profile"), 1200);
  };

  return (
    <Box>
      <Card>
        <Logo>
          <div className="icon">☕</div>
          <h1>Create Account</h1>
          <p>Join RSV Café today</p>
        </Logo>

        {error && <Error>{error}</Error>}
        {success && <Success>{success}</Success>}

        <Label>Name</Label>
        <Input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Label>Email</Label>
        <Input
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Label>Password</Label>
        <Input
          type="password"
          placeholder="Min. 6 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSignup()}
        />

        <Btn onClick={handleSignup}>Create Account</Btn>

        <Footer>
          Already have an account? <Link to="/login">Sign in</Link>
        </Footer>
      </Card>
    </Box>
  );
}