import styled from "styled-components";
import { useOrder } from "../context/OrderContext.jsx";

// Image imports
import blueberryImg from "../assets/blueberry chessecake.webp";
import chocolateImg from "../assets/chocolate-strawberries.jpg";
import appleImg from "../assets/apple pie.jpg";
import caramelImg from "../assets/caramel crunch cookies.jpeg";
import muffinImg from "../assets/chocolate muffins.jpeg";
import chickenBreadImg from "../assets/smoked-chicken-garlic-bread-.jpeg";
import sandwichImg from "../assets/tandoori chicken sandwich.jpeg";
import croissantImg from "../assets/croissant.jpeg";
import cappuccinoImg from "../assets/cappuccino coffee.jpg";
import irishImg from "../assets/irish chocalate.jpeg";
import lassiImg from "../assets/Mango-Lassi-2-3.jpg";
import cocktailImg from "../assets/Seabreeze-Cocktail-blog-2.jpg";

const Section = styled.section`
  padding: 60px 20px;
  background: #f9f5f0;
`;

const Heading = styled.h2`
  text-align: center;
  color: #264653;
  font-size: 36px;
  margin-bottom: 50px;
`;

const Grid = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
`;

const Card = styled.div`
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  position: relative;
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }
`;

const QuantityBadge = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background: #e76f51;
  color: white;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  box-shadow: 0 4px 12px rgba(231, 111, 81, 0.4);
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const Content = styled.div`
  padding: 20px;
`;

const Name = styled.h3`
  margin: 0 0 10px 0;
  color: #264653;
  font-size: 18px;
  text-transform: uppercase;
`;

const Description = styled.p`
  margin: 0 0 12px 0;
  color: #666;
  font-size: 14px;
  line-height: 1.5;
`;

const Price = styled.p`
  margin: 12px 0 16px 0;
  font-weight: 700;
  color: #e76f51;
  font-size: 18px;
`;

const AddButton = styled.button`
  background: #264653;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 16px;
  cursor: pointer;
  width: 100%;
  font-weight: 600;
  transition: background 0.3s ease;
  &:hover {
    background: #2a9d8f;
  }
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background: #f0f0f0;
  border-radius: 8px;
  padding: 8px;
`;

const QtyButton = styled.button`
  background: #e76f51;
  color: white;
  border: none;
  border-radius: 4px;
  width: 36px;
  height: 36px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
  &:hover {
    background: #d4504f;
  }
`;

const QuantityDisplay = styled.span`
  flex: 1;
  text-align: center;
  font-weight: 700;
  color: #264653;
  font-size: 16px;
`;

const menuItems = [
  {
    id: "blueberry",
    name: "Blueberry Cheesecake",
    price: 475,
    image: blueberryImg,
    description: "Soft fresh cheese, eggs and sugar with juicy blueberries topped with blueberry sauce."
  },
  {
    id: "chocolate",
    name: "Chocolate Strawberry",
    price: 800,
    image: chocolateImg,
    description: "Ripe strawberries dipped in melted chocolate with a sweet tangy flavour."
  },
  {
    id: "applepie",
    name: "Apple Pie",
    price: 110,
    image: appleImg,
    description: "Fruit pie with apples, served with whipped cream, ice cream or custard."
  },
  {
    id: "caramel",
    name: "Caramel Crunch Cookies",
    price: 220,
    image: caramelImg,
    description: "Perfect combo of chewy and crunchy with delicious caramel flavour."
  },
  {
    id: "muffin",
    name: "Chocolate Muffins",
    price: 210,
    image: muffinImg,
    description: "Small bread-like baked food similar to cupcakes with sweet chocolate flavour."
  },
  {
    id: "chickenbread",
    name: "Smoked Chicken Garlic Bread",
    price: 460,
    image: chickenBreadImg,
    description: "Bread filled with chicken, garlic, olive oil and herbs, grilled until toasted."
  },
  {
    id: "sandwich",
    name: "Tandoori Chicken Sandwich",
    price: 165,
    image: sandwichImg,
    description: "Roasted chicken marinated in yoghurt and spiced, cooked in tandoor."
  },
  {
    id: "croissant",
    name: "Croissant",
    price: 200,
    image: croissantImg,
    description: "French pastry made from puff pastry with unique flaky texture and buttery dough."
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    price: 350,
    image: cappuccinoImg,
    description: "Espresso based coffee drink with steamed milk and layer of milk foam."
  },
  {
    id: "irish",
    name: "Chocolate Irish Coffee",
    price: 225,
    image: irishImg,
    description: "Made with hot coffee, irish whiskey, sugar and whipped cream."
  },
  {
    id: "lassi",
    name: "Mango Lassi",
    price: 110,
    image: lassiImg,
    description: "Yogurt-based drink with mango, originated from Indian subcontinent."
  },
  {
    id: "cocktail",
    name: "Cocktail",
    price: 560,
    image: cocktailImg,
    description: "Non-alcoholic mixed drink with combination of juices and flavoured syrups."
  }
];

const Menu = () => {
  const { order, addItem, decrementItem } = useOrder();

  const getItemQuantity = (itemId) => {
    const item = order.items.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  };

  return (
    <Section id="food-menu">
      <Heading>Cafē Menu</Heading>
      <Grid>
        {menuItems.map((item) => {
          const quantity = getItemQuantity(item.id);
          return (
            <Card key={item.id}>
              {quantity > 0 && <QuantityBadge>{quantity}</QuantityBadge>}
              <ImageWrapper>
                <img src={item.image} alt={item.name} />
              </ImageWrapper>
              <Content>
                <Name>{item.name}</Name>
                <Description>{item.description}</Description>
                <Price>₹{item.price}</Price>
                {quantity === 0 ? (
                  <AddButton onClick={() => addItem(item)}>+ Add to Order</AddButton>
                ) : (
                  <QuantityControls>
                    <QtyButton onClick={() => decrementItem(item.id)}>−</QtyButton>
                    <QuantityDisplay>{quantity}</QuantityDisplay>
                    <QtyButton onClick={() => addItem(item)}>+</QtyButton>
                  </QuantityControls>
                )}
              </Content>
            </Card>
          );
        })}
      </Grid>
    </Section>
  );
};

export default Menu;