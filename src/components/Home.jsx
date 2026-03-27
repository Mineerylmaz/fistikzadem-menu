import React from "react";
import styled, { keyframes, createGlobalStyle } from "styled-components";
import homeBg from "../assets/images/home.png"; // Kendi görsel yolunuz

export default function Home({ onMenuClick }) {
    return (
        <Page>
            <GlobalStyle />
            <Hero>
                {/* Arka Plan Görseli */}
                <HeroImage src={homeBg} alt="Fıskızadem Özel Tatlı Koleksiyonu" />

                {/* Daha yumuşak karartma */}
                <Overlay />

                <Content>
                    <CenterBlock>
                        <Badge>SEZONUN BAŞYAPITI</Badge>
                        <Title>
                            <TitleLine>Fıstığın</TitleLine>
                            <AccentLine>Koleksiyonu</AccentLine>
                        </Title>

                        <Description>
                            Özenle seçilmiş Antep fıstığı ve altın sarısı şerbetin ağır ateşteki dansı. Her lokmada kusursuz dokuların senfonisi.
                        </Description>
                    </CenterBlock>

                    <BottomArea>
                        <PrimaryButton onClick={onMenuClick}>
                            <span>Menüyü Keşfet</span>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14"></path>
                                <path d="m12 5 7 7-7 7"></path>
                            </svg>
                        </PrimaryButton>
                    </BottomArea>
                </Content>
            </Hero>
        </Page>
    );
}

// --- FONT VE GLOBAL STİLLER ---
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,400;0,700;1,600&display=swap');
`;

// --- ANİMASYONLAR ---
const imagePan = keyframes`
  0% { transform: scale(1.02); }
  100% { transform: scale(1.08); }
`;

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

// --- STYLED COMPONENTS ---

const Page = styled.div`
  background-color: #050505;
`;

const Hero = styled.section`
  position: relative;
  height: 100vh;
  height: 100dvh; 
  width: 100%;
  overflow: hidden;
  display: flex;
`;

const HeroImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  animation: ${imagePan} 30s ease-in-out infinite alternate;
  z-index: 1;

  @media (max-width: 768px) {
    object-position: center 30%;
  }
`;

const Overlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  /* Karartmayı daha homojen dağıttım */
  background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 45%, rgba(0,0,0,0.1) 100%);

  @media (min-width: 992px) {
    background: 
      linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0) 100%),
      linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 30%);
  }
`;

const Content = styled.div`
  position: relative;
  z-index: 4;
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
  /* MOBİLDE İÇERİĞİ YUKARI TAŞIYAN KISIM */
  padding: 0 24px 35vh 24px; 
  display: flex;
  flex-direction: column;
  justify-content: flex-end; /* İçeriği alt kısıma doğru dizer ama padding kadar pay bırakır */
  height: 100%;
  gap: 28px; /* Öğeler arası boşluğu artırarak sıkışıklığı giderdim */

  @media (min-width: 992px) {
    padding: 0 5%;
    justify-content: center;
    gap: 40px;
  }
`;

const CenterBlock = styled.div`
  display: flex;
  flex-direction: column;
  /* MOBİLDE SOLA YASLAMA */
  align-items: flex-start;
  text-align: left;
  animation: ${fadeUp} 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
`;

const Badge = styled.span`
  font-family: 'Inter', sans-serif;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 2px;
  color: #E6C875; 
  text-transform: uppercase;
  margin-bottom: 130px;
  padding: 6px 14px;
  border: 1px solid rgba(230, 200, 117, 0.3);
  border-radius: 4px; 
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
`;

const Title = styled.h1`
  margin: 0 0 20px 0;
  line-height: 0.95;
  text-shadow: 0 4px 16px rgba(0,0,0,0.8);
`;

const TitleLine = styled.span`
  display: block;
  font-family: 'Playfair Display', serif;
  font-size: clamp(3.2rem, 11vw, 6rem);
  font-weight: 400;
  color: #FFFFFF;
  letter-spacing: -1px;
`;

const AccentLine = styled.span`
  display: block;
  font-family: 'Playfair Display', serif;
  font-size: clamp(3.5rem, 12vw, 6.5rem);
  font-weight: 600;
  font-style: italic;
  color: #D4AF37; 
  margin-top: -5px;
  /* ASİMETRİYİ SAĞLAYAN KISIM: İkinci satırı hafif sağa kaydırır */
  margin-left: 24px; 
  padding-right: 10px; 
`;

const Description = styled.p`
  font-family: 'Inter', sans-serif;
  color: rgba(255, 255, 255, 0.85);
  font-size: clamp(0.95rem, 4vw, 1.15rem);
  line-height: 1.6;
  font-weight: 300;
  max-width: 420px;
  margin: 0;
  text-shadow: 0 2px 10px rgba(0,0,0,0.8);
`;

const BottomArea = styled.div`
  animation: ${fadeUp} 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
  animation-delay: 0.2s;
  opacity: 0;
`;

const PrimaryButton = styled.button`
  /* Butonu tam ekran yapmak yerine metne uyumlu inline hale getirdik */
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-family: 'Inter', sans-serif;
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 16px 28px;
  font-size: 1rem;
  font-weight: 500;
  letter-spacing: 0.5px;
  border-radius: 12px; 
  cursor: pointer;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;

  svg {
    transition: transform 0.3s ease;
  }

  &:hover {
    background: #4B7E2A; 
    border-color: #4B7E2A;
    box-shadow: 0 15px 30px rgba(75, 126, 42, 0.3);
    
    svg {
      transform: translateX(4px); 
    }
  }

  &:active {
    transform: scale(0.98);
  }
`;