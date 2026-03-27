import styled from "styled-components";
import { useOrder } from "../context/OrderContext.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Section = styled.section`
  padding: 60px 20px;
  background: linear-gradient(135deg, #f4a261 0%, #e9c46a 100%);
  min-height: 100vh;
  color: #264653;
`;

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const Heading = styled.h1`
  text-align: center;
  font-size: 42px;
  margin-bottom: 40px;
  color: #264653;
`;

const CheckoutWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const OrderSummaryBox = styled.div`
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
`;

const FormBox = styled.div`
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
`;

const SummaryTitle = styled.h2`
  font-size: 22px;
  color: #264653;
  margin-bottom: 20px;
  border-bottom: 2px solid #e76f51;
  padding-bottom: 12px;
`;

const FormTitle = styled.h2`
  font-size: 22px;
  color: #264653;
  margin-bottom: 20px;
  border-bottom: 2px solid #e76f51;
  padding-bottom: 12px;
`;

const ItemRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #efefef;
  &:last-child {
    border-bottom: none;
  }
`;

const ItemName = styled.span`
  font-weight: 600;
  color: #264653;
`;

const ItemPrice = styled.span`
  font-weight: 700;
  color: #e76f51;
`;

const TotalBox = styled.div`
  background: #f9f5f0;
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
  text-align: right;
`;

const TotalLabel = styled.p`
  font-size: 18px;
  color: #666;
  margin: 0 0 8px 0;
`;

const TotalAmount = styled.p`
  font-size: 32px;
  font-weight: 700;
  color: #e76f51;
  margin: 0;
`;

const FormGroup = styled.div`
  margin-bottom: 18px;
`;

const Label = styled.label`
  display: block;
  font-weight: 600;
  color: #264653;
  margin-bottom: 8px;
  font-size: 14px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.3s ease;
  &:focus {
    outline: none;
    border-color: #264653;
    box-shadow: 0 0 0 3px rgba(38, 70, 83, 0.1);
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.3s ease;
  &:focus {
    outline: none;
    border-color: #264653;
    box-shadow: 0 0 0 3px rgba(38, 70, 83, 0.1);
  }
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`;

const SubmitButton = styled.button`
  width: 100%;
  background: #264653;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 14px 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 20px;
  transition: background 0.3s ease, transform 0.2s ease;
  &:hover {
    background: #2a9d8f;
    transform: translateY(-2px);
  }
`;

const ErrorMessage = styled.p`
  color: #d4504f;
  font-size: 14px;
  margin-top: 10px;
`;

const DiscountSection = styled.div`
  background: #f0f8ff;
  padding: 16px;
  border-radius: 8px;
  border-left: 4px solid #2a9d8f;
  margin-bottom: 20px;
`;

const DiscountRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
`;

const DiscountInput = styled.input`
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  &:focus {
    outline: none;
    border-color: #2a9d8f;
  }
`;

const ApplyButton = styled.button`
  background: #2a9d8f;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 10px 18px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;
  &:hover {
    background: #1f8a7e;
  }
`;

const DiscountMessage = styled.p`
  font-size: 14px;
  margin: 0;
  color: ${(props) => (props.success ? "#155724" : "#d4504f")};
  font-weight: 600;
`;

const DiscountRow2 = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #efefef;
  color: ${(props) => (props.highlight ? "#2a9d8f" : "#264653")};
`;

const SuccessMessage = styled.div`
  background: #d4edda;
  color: #155724;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-weight: 600;
`;

const Checkout = () => {
  const { order, clearOrder } = useOrder();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    reservationDate: "",
    reservationTime: "",
    specialRequests: ""
  });
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountMessage, setDiscountMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const applyDiscount = () => {
    // Sample discount codes
    const discountCodes = {
      "WELCOME10": 10,    // 10% off
      "SAVE15": 15,       // 15% off
      "CAFE20": 20,       // 20% off
      "SUMMER25": 25      // 25% off
    };

    const code = discountCode.toUpperCase().trim();

    if (!code) {
      setDiscountMessage("Please enter a discount code");
      return;
    }

    if (discountCodes[code]) {
      const discountPercent = discountCodes[code];
      const discountAmount = (total * discountPercent) / 100;
      setAppliedDiscount(discountAmount);
      setDiscountMessage(`✓ Discount applied! ${discountPercent}% off`);
      setDiscountCode("");
    } else {
      setAppliedDiscount(0);
      setDiscountMessage("Invalid discount code");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.address) {
      setError("Please fill in all required fields");
      return;
    }

    if (!formData.reservationDate || !formData.reservationTime) {
      setError("Please select reservation date and time");
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      clearOrder();
      navigate("/");
    }, 2000);
  };

  if (order.items.length === 0) {
    return (
      <Section>
        <Container>
          <Heading>Checkout</Heading>
          <FormBox>
            <h2>Your cart is empty!</h2>
            <p>Please add items to your order before proceeding to checkout.</p>
          </FormBox>
        </Container>
      </Section>
    );
  }

  return (
    <Section>
      <Container>
        <Heading>🛒 Checkout</Heading>
        {success && <SuccessMessage>✓ Order placed successfully! Redirecting...</SuccessMessage>}
        <CheckoutWrapper>
          <OrderSummaryBox>
            <SummaryTitle>Order Summary</SummaryTitle>
            {order.items.map((item) => (
              <ItemRow key={item.id}>
                <ItemName>{item.name} x {item.quantity}</ItemName>
                <ItemPrice>₹{item.price * item.quantity}</ItemPrice>
              </ItemRow>
            ))}
            
            <DiscountSection>
              <DiscountRow>
                <DiscountInput
                  type="text"
                  placeholder="Enter discount code"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                />
                <ApplyButton onClick={applyDiscount}>Apply</ApplyButton>
              </DiscountRow>
              {discountMessage && (
                <DiscountMessage success={discountMessage.includes("✓")}>
                  {discountMessage}
                </DiscountMessage>
              )}
            </DiscountSection>

            <TotalBox>
              <DiscountRow2>
                <span>Subtotal</span>
                <span>₹{total}</span>
              </DiscountRow2>
              {appliedDiscount > 0 && (
                <DiscountRow2 highlight>
                  <span>Discount</span>
                  <span>−₹{appliedDiscount.toFixed(2)}</span>
                </DiscountRow2>
              )}
              <div style={{ paddingTop: "12px", textAlign: "right" }}>
                <TotalLabel>Grand Total</TotalLabel>
                <TotalAmount>₹{(total - appliedDiscount).toFixed(2)}</TotalAmount>
              </div>
            </TotalBox>
          </OrderSummaryBox>

          <FormBox>
            <FormTitle>Complete Your Order</FormTitle>
            <form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>Full Name *</Label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
              </FormGroup>

              <FormGroup>
                <Label>Email Address *</Label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                />
              </FormGroup>

              <FormGroup>
                <Label>Phone Number *</Label>
                <Input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="9876543210"
                />
              </FormGroup>

              <FormGroup>
                <Label>Address *</Label>
                <TextArea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  rows="3"
                />
              </FormGroup>

              <Row>
                <FormGroup>
                  <Label>Reservation Date *</Label>
                  <Input
                    type="date"
                    name="reservationDate"
                    value={formData.reservationDate}
                    onChange={handleChange}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Reservation Time *</Label>
                  <Input
                    type="time"
                    name="reservationTime"
                    value={formData.reservationTime}
                    onChange={handleChange}
                  />
                </FormGroup>
              </Row>

              <FormGroup>
                <Label>Special Requests</Label>
                <TextArea
                  name="specialRequests"
                  value={formData.specialRequests}
                  onChange={handleChange}
                  placeholder="Any special requests or dietary preferences?"
                  rows="3"
                />
              </FormGroup>

              {error && <ErrorMessage>{error}</ErrorMessage>}

              <SubmitButton type="submit">Place Order & Reserve Table</SubmitButton>
            </form>
          </FormBox>
        </CheckoutWrapper>
      </Container>
    </Section>
  );
};

export default Checkout;
