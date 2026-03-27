import styled from "styled-components";

// images
import choco from "../assets/images choco.jpeg";
import mango from "../assets/mango shake.jpeg";
import iceberg from "../assets/tropical iceberg.jpeg";
import coffee from "../assets/signature cold coffee.jpeg";

const Section = styled.section`
  padding: 50px;
  background: #f4a261;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 30px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
`;

const Card = styled.div`
  overflow: hidden;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  background: white;
`;

const Image = styled.img`
  width: 100%;
  height: 220px;           /* ✅ fixed height */
  object-fit: cover;       /* ✅ keeps image ratio perfect */
  transition: 0.4s;

  &:hover {
    transform: scale(1.1);
  }
`;

const Caption = styled.h4`
  text-align: center;
  padding: 10px;
`;

const Gallery = () => {
  return (
    <Section>
      <Title>Our Gallery</Title>

      <Grid>
        <Card>
          <Image src={choco} alt="Choco" />
          <Caption>Choco Fantasy</Caption>
        </Card>

        <Card>
          <Image src={mango} alt="Mango" />
          <Caption>Mango Frappe</Caption>
        </Card>

        <Card>
          <Image src={iceberg} alt="Iceberg" />
          <Caption>Tropical Iceberg</Caption>
        </Card>

        <Card>
          <Image src={coffee} alt="Cold Coffee" />
          <Caption>Cold Coffee</Caption>
        </Card>
      </Grid>
    </Section>
  );
};

export default Gallery;