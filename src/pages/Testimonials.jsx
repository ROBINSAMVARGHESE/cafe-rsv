import styled from "styled-components";

const TestimonialsContainer = styled.div`
  max-width: 1200px;
  margin: 50px auto;
  padding: 0 20px;
`;

const TestimonialsHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const TestimonialsTitle = styled.h1`
  font-size: 48px;
  color: #264653;
  margin-bottom: 20px;
`;

const TestimonialsSubtitle = styled.p`
  font-size: 18px;
  color: #666;
`;

const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 50px;
`;

const TestimonialCard = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border-top: 4px solid #e76f51;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
  }
`;

const StarRating = styled.div`
  color: #f4a261;
  font-size: 18px;
  margin-bottom: 15px;
  letter-spacing: 2px;
`;

const TestimonialText = styled.p`
  color: #666;
  font-size: 15px;
  line-height: 1.8;
  margin-bottom: 20px;
  font-style: italic;
`;

const CustomerInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const Avatar = styled.div`
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #e76f51 0%, #f4a261 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  flex-shrink: 0;
`;

const CustomerDetails = styled.div`
  h4 {
    color: #264653;
    font-size: 16px;
    margin: 0 0 5px 0;
  }

  p {
    color: #999;
    font-size: 13px;
    margin: 0;
  }
`;

const StatsSection = styled.div`
  background: linear-gradient(135deg, #264653 0%, #2a9d8f 100%);
  color: white;
  padding: 50px 20px;
  border-radius: 12px;
  margin-bottom: 50px;
  text-align: center;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  margin-top: 30px;
`;

const StatItem = styled.div`
  h3 {
    font-size: 36px;
    margin: 0 0 10px 0;
  }

  p {
    font-size: 16px;
    opacity: 0.9;
    margin: 0;
  }
`;

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      rating: "★★★★★",
      text: "The best coffee I've had in years! The ambiance is perfect for work or catching up with friends. The staff is incredibly friendly and remembers my usual order.",
      name: "Priya Sanyal",
      role: "Coffee Enthusiast",
      emoji: "👩"
    },
    {
      id: 2,
      rating: "★★★★★",
      text: "RSV Café changed my weekends for the better. The food is delicious, the coffee is exceptional, and the service is always with a smile. Can't recommend it enough!",
      name: "Rajesh Menon",
      role: "Regular Customer",
      emoji: "👨"
    },
    {
      id: 3,
      rating: "★★★★★",
      text: "I hosted my birthday party here and it was amazing! The team arranged everything perfectly and the food was absolutely delicious. Everyone loved it!",
      name: "Anita Patel",
      role: "Birthday Celebrant",
      emoji: "👩"
    },
    {
      id: 4,
      rating: "★★★★★",
      text: "The latte art on my cappuccino was simply beautiful! Not just pretty, but the coffee tasted incredible. This place is truly special.",
      name: "Vikram Singh",
      role: "Coffee Lover",
      emoji: "👨"
    },
    {
      id: 5,
      rating: "★★★★★",
      text: "Perfect place for remote work with excellent Wi-Fi. The staff is helpful, the environment is calm, and the coffee keeps me energized all day.",
      name: "Shreya Kapoor",
      role: "Digital Nomad",
      emoji: "👩"
    },
    {
      id: 6,
      rating: "★★★★★",
      text: "The attention to detail in every aspect is impressive. From the coffee quality to the presentation of pastries to the hygiene standards. Truly professional!",
      name: "Arjun Gupta",
      role: "Food Blogger",
      emoji: "👨"
    }
  ];

  return (
    <TestimonialsContainer>
      <TestimonialsHeader>
        <TestimonialsTitle>What Our Customers Say</TestimonialsTitle>
        <TestimonialsSubtitle>Real reviews from real coffee lovers</TestimonialsSubtitle>
      </TestimonialsHeader>

      <StatsSection>
        <h2>RSV Café by the Numbers</h2>
        <StatsGrid>
          <StatItem>
            <h3>4.9★</h3>
            <p>Customer Rating</p>
          </StatItem>
          <StatItem>
            <h3>2,500+</h3>
            <p>Happy Customers</p>
          </StatItem>
          <StatItem>
            <h3>11 Years</h3>
            <p>Serving Excellence</p>
          </StatItem>
          <StatItem>
            <h3>100%</h3>
            <p>Quality Assured</p>
          </StatItem>
        </StatsGrid>
      </StatsSection>

      <TestimonialsGrid>
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id}>
            <StarRating>{testimonial.rating}</StarRating>
            <TestimonialText>"{testimonial.text}"</TestimonialText>
            <CustomerInfo>
              <Avatar>{testimonial.emoji}</Avatar>
              <CustomerDetails>
                <h4>{testimonial.name}</h4>
                <p>{testimonial.role}</p>
              </CustomerDetails>
            </CustomerInfo>
          </TestimonialCard>
        ))}
      </TestimonialsGrid>

      <StatsSection>
        <h2>Join Our Community</h2>
        <p style={{ marginTop: "20px", fontSize: "16px" }}>
          Be part of the RSV Café family and experience the joy of exceptional coffee and warm hospitality.
        </p>
      </StatsSection>
    </TestimonialsContainer>
  );
};

export default Testimonials;
