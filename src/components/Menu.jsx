import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import kunefeImg from "../assets/images/anaMenu/kunefeler.jpg";
import katmerImg from "../assets/images/anaMenu/katmerler.jpg";
import baklavaImg from "../assets/images/anaMenu/baklavalar.jpg";
import icecekImg from "../assets/images/anaMenu/icecekler.jpg";
import dondurmaImg from "../assets/images/anaMenu/dondurmalar.jpg";

const categories = [
    {
        id: "kunefe",
        title: "Künefe",
        image: kunefeImg,
    },
    {
        id: "katmer",
        title: "Katmer",
        image: katmerImg,
    },
    {
        id: "baklava",
        title: "Baklava",
        image: baklavaImg,
    },
    {
        id: "icecekler",
        title: "İçecekler",
        image: icecekImg,
    },
    {
        id: "dondurmalar",
        title: "Dondurmalar",
        image: dondurmaImg,
    },
];
export default function Menu({ onCategorySelect }) {
    return (
        <Page>
            <Overlay />
            <Container>
                <Header
                    as={motion.div}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Eyebrow>MENÜ</Eyebrow>
                    <Title>Lezzet Kategorileri</Title>

                </Header>

                <Grid>
                    {categories.map((category, index) => (
                        <Card
                            key={category.id}
                            as={motion.button}
                            type="button"
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.08 }}
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => onCategorySelect?.(category)}
                        >
                            <CardImageWrap>
                                <CardImage src={category.image} alt={category.title} />
                                <ImageShade />
                            </CardImageWrap>

                            <CardContent>
                                <CardTitle>{category.title}</CardTitle>
                                <CardText>{category.description}</CardText>
                                <CardAction>İncele</CardAction>
                            </CardContent>
                        </Card>
                    ))}
                </Grid>
            </Container>
        </Page>
    );
}

const Page = styled.section`
  min-height: 100vh;
  position: relative;
  background:
    radial-gradient(circle at top, rgba(212, 175, 55, 0.06), transparent 24%),
    linear-gradient(180deg, #15100c 0%, #0b0907 100%);
  padding: 110px 20px 48px;
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.02) 0%,
      rgba(0, 0, 0, 0.08) 100%
    );
`;

const Container = styled.div`
  position: relative;
  z-index: 2;
  max-width: 1240px;
  margin: 0 auto;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 34px;
`;

const Eyebrow = styled.span`
  display: inline-block;
  margin-bottom: 12px;
  padding: 8px 14px;
  border-radius: 999px;
  border: 1px solid rgba(212, 175, 55, 0.22);
  background: rgba(255, 255, 255, 0.03);
  color: #d8b45c;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.18em;
`;

const Title = styled.h1`
  margin: 0;
  font-family: "Playfair Display", serif;
  font-size: clamp(34px, 6vw, 56px);
  line-height: 1;
  color: #f6efe4;
`;

const Description = styled.p`
  max-width: 700px;
  margin: 16px auto 0;
  color: rgba(246, 239, 228, 0.78);
  font-size: 15px;
  line-height: 1.8;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: 992px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`;

const Card = styled.button`
  border: none;
  padding: 0;
  text-align: left;
  cursor: pointer;
  overflow: hidden;
  border-radius: 26px;
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(10px);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.2);
  transition: box-shadow 0.25s ease, transform 0.25s ease;

  &:hover {
    box-shadow: 0 20px 48px rgba(0, 0, 0, 0.28);
  }
`;

const CardImageWrap = styled.div`
  position: relative;
  height: 250px;

  @media (max-width: 640px) {
    height: 220px;
  }
`;

const CardImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;

  ${Card}:hover & {
    transform: scale(1.08);
  }
`;
const ImageShade = styled.div`
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.05) 0%,
      rgba(0, 0, 0, 0.14) 35%,
      rgba(0, 0, 0, 0.38) 100%
    );
`;

const CardContent = styled.div`
  padding: 18px 18px 20px;
`;

const CardTitle = styled.h2`
  margin: 0 0 8px;
  font-family: "Playfair Display", serif;
  font-size: 28px;
  line-height: 1.05;
  color: #f3ebde;
`;

const CardText = styled.p`
  margin: 0 0 16px;
  color: rgba(243, 235, 222, 0.74);
  font-size: 14px;
  line-height: 1.7;
`;

const CardAction = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 110px;
  padding: 11px 16px;
  border-radius: 999px;
  background: linear-gradient(
    135deg,
    rgba(232, 195, 104, 0.98) 0%,
    rgba(211, 166, 66, 0.98) 48%,
    rgba(165, 121, 34, 0.98) 100%
  );
  color: #1c150d;
  font-size: 14px;
  font-weight: 700;
`;