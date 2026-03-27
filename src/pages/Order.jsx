
import styled from "styled-components";
import { useOrder } from "../context/OrderContext.jsx";
import { Link } from "react-router-dom";

const Section = styled.section`
  padding: 60px 20px;
  background: linear-gradient(135deg, #f4a261 0%, #e9c46a 100%);
  min-height: 80vh;
  color: #264653;
`;

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
`;

const Heading = styled.h1`
  text-align: center;
  font-size: 42px;
  margin-bottom: 40px;
  color: #264653;
`;

const List = styled.div`
  list-style: none;
  padding: 0;
  margin-bottom: 30px;
`;

const Item = styled.div`
  display: grid;
  grid-template-columns: 1fr auto auto auto;
  gap: 15px;
  align-items: center;
  background: white;
  padding: 18px 20px;
  margin-bottom: 15px;
  border-radius: 12px;
  border-left: 5px solid #e76f51;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
`;

const ItemName = styled.span`
  font-weight: 600;
  color: #264653;
`;

const ItemPrice = styled.span`
  font-weight: 700;
  color: #e76f51;
  font-size: 18px;
`;

const RemoveButton = styled.button`
  background: #d4504f;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 14px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: background 0.3s ease;
  &:hover {
    background: #c13e3d;
  }
`;

const TotalSection = styled.div`
  background: white;
  padding: 25px 20px;
  border-radius: 12px;
  margin-bottom: 25px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
`;

const TotalLabel = styled.h2`
  font-size: 24px;
  color: #264653;
  margin: 0 0 15px 0;
`;

const TotalAmount = styled.p`
  font-size: 32px;
  font-weight: 700;
  color: #e76f51;
  margin: 0;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
`;

const ClearButton = styled.button`
  background: #e76f51;
  border: none;
  color: white;
  padding: 14px 28px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 600;
  transition: background 0.3s ease, transform 0.2s ease;
  &:hover {
    background: #d4504f;
    transform: translateY(-2px);
  }
`;

const CheckoutButton = styled(Link)`
  background: #264653;
  color: white;
  padding: 14px 28px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  transition: background 0.3s ease, transform 0.2s ease;
  display: inline-block;
  &:hover {
    background: #2a9d8f;
    transform: translateY(-2px);
  }
`;

const EmptyMessage = styled.div`
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
`;

const ContinueShoppingLink = styled(Link)`
  display: inline-block;
  margin-top: 20px;
  background: #264653;
  color: white;
  padding: 12px 26px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: background 0.3s ease;
  &:hover {
    background: #2a9d8f;
  }
`;

const Order = () => {
  const { order, removeItem, clearOrder } = useOrder();

  const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <Section>
      <Container>
        <Heading>🛒 Your Order</Heading>
        {order.items.length === 0 ? (
          <EmptyMessage>
            <h2>No items in your order yet</h2>
            <p>Visit the Menu to add delicious items to your order.</p>
            <ContinueShoppingLink to="/menu">Browse Menu</ContinueShoppingLink>
          </EmptyMessage>
        ) : (
          <>
            <List>
              {order.items.map((item) => (
                <Item key={item.id}>
                  <ItemName>{item.name} x {item.quantity}</ItemName>
                  <ItemPrice>₹{item.price * item.quantity}</ItemPrice>
                  <RemoveButton onClick={() => removeItem(item.id)}>Remove</RemoveButton>
                </Item>
              ))}
            </List>
            <TotalSection>
              <TotalLabel>Order Summary</TotalLabel>
              <TotalAmount>Total: ₹{total}</TotalAmount>
            </TotalSection>
            <ButtonGroup>
              <CheckoutButton to="/checkout">Proceed to Checkout</CheckoutButton>
              <ClearButton onClick={clearOrder}>Clear Order</ClearButton>
            </ButtonGroup>
          </>
        )}
      </Container>
    </Section>
  );
};

export default Order;                                   







