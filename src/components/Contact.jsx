import styled from "styled-components";

const Section = styled.section`
  padding: 80px 20px;
  background: linear-gradient(135deg, #f4a261 0%, #e9c46a 100%);
  color: #264653;
`;

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 40px;
  align-items: center;
`;

const ImageWrapper = styled.div`
  img {
    width: 100%;
    border-radius: 16px;
    object-fit: cover;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
  }
`;

const FormWrapper = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  h2 {
    margin-bottom: 20px;
    color: #264653;
  }
  input,
  textarea {
    width: 100%;
    padding: 12px 14px;
    margin-bottom: 15px;
    border: 1px solid #ced4da;
    border-radius: 8px;
    font-size: 16px;
    font-family: inherit;
    outline: none;
    &:focus {
      border-color: #264653;
      box-shadow: 0 0 0 4px rgba(38, 70, 83, 0.12);
    }
  }
  textarea {
    resize: vertical;
  }
`;

const SubmitButton = styled.a`
  display: inline-block;
  background: #264653;
  color: #fff;
  text-decoration: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 700;
  transition: transform 0.2s ease, background 0.2s ease;
  &:hover {
    background: #2a9d8f;
    transform: translateY(-2px);
  }
`;

const Contact = () => {
  return (
    <Section id="contact">
      <Container>
        <ImageWrapper>
          <img src="https://i.postimg.cc/1XvYM67V/restraunt2.jpg" alt="Cafe table" />
        </ImageWrapper>
        <FormWrapper>
          <h2>Contact Us</h2>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="E-Mail" />
          <textarea cols="30" rows="6" placeholder="Message" />
          <SubmitButton href="#">Submit</SubmitButton>
        </FormWrapper>
      </Container>
    </Section>
  );
};

export default Contact;