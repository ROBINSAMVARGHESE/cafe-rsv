import styled from "styled-components";

const AboutContainer = styled.div`
  max-width: 1200px;
  margin: 50px auto;
  padding: 0 20px;
`;

const AboutHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const AboutTitle = styled.h1`
  font-size: 48px;
  color: #264653;
  margin-bottom: 20px;
`;

const AboutSubtitle = styled.p`
  font-size: 18px;
  color: #666;
`;

const AboutSection = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
  margin-bottom: 60px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const AboutText = styled.div`
  h2 {
    font-size: 32px;
    color: #264653;
    margin-bottom: 20px;
  }

  p {
    font-size: 16px;
    color: #666;
    line-height: 1.8;
    margin-bottom: 15px;
  }
`;

const AboutImage = styled.div`
  height: 300px;
  background: linear-gradient(135deg, #e76f51 0%, #f4a261 100%);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 100px;
`;

const TeamSection = styled.div`
  margin-top: 60px;
`;

const TeamGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
  margin-top: 30px;
`;

const TeamCard = styled.div`
  text-align: center;
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
  }
`;

const TeamAvatar = styled.div`
  width: 100px;
  height: 100px;
  margin: 0 auto 15px;
  background: linear-gradient(135deg, #264653 0%, #2a9d8f 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 50px;
`;

const TeamName = styled.h3`
  font-size: 20px;
  color: #264653;
  margin-bottom: 5px;
`;

const TeamRole = styled.p`
  color: #e76f51;
  font-weight: bold;
  margin-bottom: 10px;
`;

const TeamBio = styled.p`
  color: #666;
  font-size: 14px;
  line-height: 1.6;
`;

const About = () => {
  const team = [
    { id: 1, name: "Priya Sharma", role: "Owner & Founder", emoji: "👩‍💼" },
    { id: 2, name: "Rajesh Kumar", role: "Head Chef", emoji: "👨‍🍳" },
    { id: 3, name: "Anita Verma", role: "Manager", emoji: "👩‍💼" },
  ];

  return (
    <AboutContainer>
      <AboutHeader>
        <AboutTitle>About RSV Café</AboutTitle>
        <AboutSubtitle>Where Coffee Meets Community</AboutSubtitle>
      </AboutHeader>

      <AboutSection>
        <AboutText>
          <h2>Our Story</h2>
          <p>
            Founded in 2015, RSV Café started as a small passion project to bring quality coffee culture to Mandirampadi. What began as a small corner café has grown into a beloved community space where coffee enthusiasts and friends gather.
          </p>
          <p>
            We believe in serving not just coffee, but experiences. Every cup is carefully crafted with premium beans sourced from ethical suppliers around the world.
          </p>
        </AboutText>
        <AboutImage>☕</AboutImage>
      </AboutSection>

      <AboutSection>
        <AboutImage>🌱</AboutImage>
        <AboutText>
          <h2>Our Mission</h2>
          <p>
            To create a welcoming space that celebrates the art of coffee making while fostering connections between people. We are committed to:
          </p>
          <p>
            ✓ Serving specialty-grade coffee<br />
            ✓ Supporting sustainable farming practices<br />
            ✓ Creating memorable experiences for our customers<br />
            ✓ Building a vibrant community<br />
          </p>
        </AboutText>
      </AboutSection>

      <TeamSection>
        <AboutText>
          <h2>Meet Our Team</h2>
          <p>Our passionate team is dedicated to making your visit special every time.</p>
        </AboutText>
        <TeamGrid>
          {team.map((member) => (
            <TeamCard key={member.id}>
              <TeamAvatar>{member.emoji}</TeamAvatar>
              <TeamName>{member.name}</TeamName>
              <TeamRole>{member.role}</TeamRole>
              <TeamBio>Dedicated to excellence and customer satisfaction</TeamBio>
            </TeamCard>
          ))}
        </TeamGrid>
      </TeamSection>

      <AboutSection style={{ marginTop: "60px" }}>
        <AboutText>
          <h2>Why Choose RSV?</h2>
          <p>
            <strong>Quality First:</strong> We use only the finest coffee beans and fresh ingredients sourced ethically from around the world.
          </p>
          <p>
            <strong>Expert Baristas:</strong> Our team undergoes continuous training to perfect their craft and deliver the best coffee experience.
          </p>
          <p>
            <strong>Community Focus:</strong> We host regular events, workshops, and create a space for coffee lovers to connect and share their passion.
          </p>
        </AboutText>
        <AboutImage>🏆</AboutImage>
      </AboutSection>
    </AboutContainer>
  );
};

export default About;
