import styled from "styled-components";
import { useState } from "react";

const FAQContainer = styled.div`
  max-width: 900px;
  margin: 50px auto;
  padding: 0 20px;
`;

const FAQHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const FAQTitle = styled.h1`
  font-size: 48px;
  color: #264653;
  margin-bottom: 20px;
`;

const FAQSubtitle = styled.p`
  font-size: 18px;
  color: #666;
`;

const FAQGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 15px;
  margin-bottom: 40px;
`;

const CategoryBtn = styled.button`
  padding: 12px 20px;
  border: 2px solid #e76f51;
  background: ${props => props.active ? "#e76f51" : "white"};
  color: ${props => props.active ? "white" : "#e76f51"};
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  font-weight: bold;
  transition: all 0.3s ease;

  &:hover {
    background: #e76f51;
    color: white;
  }
`;

const FAQItem = styled.div`
  background: white;
  border-radius: 12px;
  margin-bottom: 15px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow: hidden;
`;

const FAQQuestion = styled.button`
  width: 100%;
  padding: 20px;
  border: none;
  background: white;
  color: #264653;
  font-size: 16px;
  font-weight: bold;
  text-align: left;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;

  &:hover {
    background: #f8f8f8;
  }

  &:focus {
    outline: none;
    background: #f0f0f0;
  }
`;

const Icon = styled.span`
  font-size: 20px;
  transition: transform 0.3s ease;
  transform: ${props => props.open ? "rotate(180deg)" : "rotate(0)"};
`;

const FAQAnswer = styled.div`
  padding: ${props => props.open ? "0 20px 20px 20px" : "0 20px"};
  color: #666;
  font-size: 15px;
  line-height: 1.8;
  max-height: ${props => props.open ? "500px" : "0"};
  overflow: hidden;
  transition: all 0.3s ease;
`;

const FAQ = () => {
  const [openId, setOpenId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const faqData = [
    {
      id: 1,
      category: "Menu",
      question: "Do you offer vegan options?",
      answer: "Yes! We offer a range of vegan pastries, dairy-free milk alternatives, and plant-based snacks. Ask our staff for recommendations."
    },
    {
      id: 2,
      category: "Menu",
      question: "Can I order custom coffee beverages?",
      answer: "Absolutely! Our baristas can customize any drink to your preferences. Just let us know your preferences, and we'll create the perfect cup for you."
    },
    {
      id: 3,
      category: "Menu",
      question: "Do you have sugar-free options?",
      answer: "Yes, we offer sugar-free syrups and sweeteners for all our beverages. We also have naturally low-sugar food options available."
    },
    {
      id: 4,
      category: "Reservation",
      question: "How can I reserve a table?",
      answer: "You can make a reservation through our website's reservation system. Just select your preferred date, time, and party size. We'll confirm your booking via email."
    },
    {
      id: 5,
      category: "Reservation",
      question: "What is the cancellation policy?",
      answer: "Reservations can be cancelled up to 24 hours before your booking time. Cancellations made within 24 hours may incur a small fee."
    },
    {
      id: 6,
      category: "Reservation",
      question: "Do you accommodate large groups?",
      answer: "Yes! For parties larger than 8 people, please contact us directly. We can arrange a special setup and menu options for your group."
    },
    {
      id: 7,
      category: "Orders",
      question: "What are your delivery hours?",
      answer: "We offer delivery from Mon-Fri 4PM-11PM and Sat-Sun 9AM-10PM. Delivery takes 30-45 minutes depending on your location."
    },
    {
      id: 8,
      category: "Orders",
      question: "Can I place a bulk order for an event?",
      answer: "Yes! For events and parties, we offer special catering packages. Please call us or email to discuss your requirements."
    },
    {
      id: 9,
      category: "General",
      question: "Where is RSV Café located?",
      answer: "We're located in Mandirampadi, Ranni. You can find our exact location and directions on the contact page."
    },
    {
      id: 10,
      category: "General",
      question: "Do you have Wi-Fi?",
      answer: "Yes! We provide free high-speed Wi-Fi to all our customers. Just ask for the password at the counter."
    },
    {
      id: 11,
      category: "General",
      question: "Are you pet-friendly?",
      answer: "We welcome well-behaved pets in our outdoor seating area. Please ensure your pet doesn't disturb other guests."
    },
    {
      id: 12,
      category: "Payment",
      question: "What payment methods do you accept?",
      answer: "We accept cash, credit/debit cards, UPI, and digital wallets. All payment methods are secure and processed instantly."
    }
  ];

  const categories = ["All", "Menu", "Reservation", "Orders", "General", "Payment"];
  
  const filteredFAQ = selectedCategory === "All" 
    ? faqData 
    : faqData.filter(item => item.category === selectedCategory);

  return (
    <FAQContainer>
      <FAQHeader>
        <FAQTitle>Frequently Asked Questions</FAQTitle>
        <FAQSubtitle>Find answers to common questions about RSV Café</FAQSubtitle>
      </FAQHeader>

      <FAQGrid>
        {categories.map((category) => (
          <CategoryBtn
            key={category}
            active={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </CategoryBtn>
        ))}
      </FAQGrid>

      <div>
        {filteredFAQ.map((faq) => (
          <FAQItem key={faq.id}>
            <FAQQuestion onClick={() => setOpenId(openId === faq.id ? null : faq.id)}>
              <span>{faq.question}</span>
              <Icon open={openId === faq.id}>▼</Icon>
            </FAQQuestion>
            <FAQAnswer open={openId === faq.id}>
              {faq.answer}
            </FAQAnswer>
          </FAQItem>
        ))}
      </div>
    </FAQContainer>
  );
};

export default FAQ;
