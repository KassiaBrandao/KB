import React from 'react';
import { styled } from '@mui/material/styles';
import { Box, Button, Typography, Container, Grid, Card, CardContent, Paper } from '@mui/material';
import Navbar from '../../components/navbar';

// Styled Components
const HomeContainer = styled(Box)({
  minHeight: '100vh',
});

const HeroSection = styled(Box)(({ theme }) => ({
  height: '100vh',
  background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  color: 'white',
  paddingTop: '80px', // Espaço para a navbar fixa
}));

const HeroContent = styled(Box)(({ theme }) => ({
  maxWidth: '800px',
  padding: '0 20px',
}));

const HeroTitle = styled(Typography)(({ theme }) => ({
  fontSize: '4rem',
  fontWeight: 'bold',
  marginBottom: '20px',
  background: 'linear-gradient(45deg, #ff8c00, #ff4500)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  [theme.breakpoints.down('md')]: {
    fontSize: '2.5rem',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '2rem',
  },
}));

const HeroSubtitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.5rem',
  marginBottom: '30px',
  color: '#cccccc',
  [theme.breakpoints.down('md')]: {
    fontSize: '1.2rem',
  },
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem',
  },
}));

const HeroButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #ff8c00, #ff4500)',
  color: 'white',
  border: 'none',
  padding: '15px 40px',
  borderRadius: '30px',
  fontSize: '1.2rem',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: '0 4px 15px rgba(255, 140, 0, 0.3)',
  textTransform: 'none',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 6px 20px rgba(255, 140, 0, 0.4)',
  },
}));

const ContentSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: '#f8f9fa',
  color: '#333',
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: '3rem',
  textAlign: 'center',
  marginBottom: '30px',
  color: '#2d2d2d',
  [theme.breakpoints.down('md')]: {
    fontSize: '2rem',
  },
}));

const SectionDescription = styled(Typography)(({ theme }) => ({
  fontSize: '1.2rem',
  textAlign: 'center',
  maxWidth: '800px',
  margin: '0 auto 50px',
  lineHeight: 1.6,
}));

const FeatureCard = styled(Card)(({ theme }) => ({
  background: 'white',
  padding: '40px 30px',
  borderRadius: '15px',
  textAlign: 'center',
  boxShadow: '0 5px 20px rgba(0, 0, 0, 0.1)',
  transition: 'transform 0.3s ease',
  height: '100%',
  '&:hover': {
    transform: 'translateY(-5px)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '30px 20px',
  },
}));

const FeatureCardTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.5rem',
  marginBottom: '15px',
  color: '#ff8c00',
}));

const FeatureCardText = styled(Typography)(({ theme }) => ({
  color: '#666',
  lineHeight: 1.6,
}));

const RoadmapSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: '#2d2d2d',
  color: 'white',
}));

const TimelineContainer = styled(Box)(({ theme }) => ({
  maxWidth: '800px',
  margin: '0 auto',
}));

const TimelineItem = styled(Paper)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: '40px',
  padding: '20px',
  background: 'rgba(255, 255, 255, 0.1)',
  borderRadius: '10px',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    textAlign: 'center',
  },
}));

const TimelineDate = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(45deg, #ff8c00, #ff4500)',
  color: 'white',
  padding: '10px 20px',
  borderRadius: '20px',
  fontWeight: 'bold',
  marginRight: '30px',
  minWidth: '100px',
  textAlign: 'center',
  [theme.breakpoints.down('md')]: {
    marginRight: 0,
    marginBottom: '15px',
  },
}));

const TimelineContent = styled(Box)({
  flex: 1,
});

const TimelineTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.3rem',
  marginBottom: '10px',
  color: '#ff8c00',
}));

const TimelineText = styled(Typography)(({ theme }) => ({
  color: '#cccccc',
}));

const CommunitySection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: '#f8f9fa',
  color: '#333',
  textAlign: 'center',
}));

const CommunityDescription = styled(Typography)(({ theme }) => ({
  fontSize: '1.2rem',
  maxWidth: '600px',
  margin: '0 auto 40px',
  lineHeight: 1.6,
}));

const SocialLinksContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  gap: '30px',
  flexWrap: 'wrap',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    alignItems: 'center',
  },
}));

const SocialLink = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #ff8c00, #ff4500)',
  color: 'white',
  textDecoration: 'none',
  padding: '15px 30px',
  borderRadius: '25px',
  fontWeight: 'bold',
  transition: 'all 0.3s ease',
  boxShadow: '0 4px 15px rgba(255, 140, 0, 0.3)',
  textTransform: 'none',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(255, 140, 0, 0.4)',
  },
}));

const FaqSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: 'white',
  color: '#333',
}));

const FaqList = styled(Box)(({ theme }) => ({
  maxWidth: '800px',
  margin: '0 auto',
}));

const FaqItem = styled(Paper)(({ theme }) => ({
  background: '#f8f9fa',
  padding: '30px',
  marginBottom: '20px',
  borderRadius: '10px',
  borderLeft: '4px solid #ff8c00',
}));

const FaqTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.3rem',
  marginBottom: '15px',
  color: '#2d2d2d',
}));

const FaqText = styled(Typography)(({ theme }) => ({
  color: '#666',
  lineHeight: 1.6,
}));

const BenefitsSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
  color: 'white',
}));

const BenefitCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.1)',
  padding: '40px 30px',
  borderRadius: '15px',
  textAlign: 'center',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)',
  transition: 'transform 0.3s ease',
  height: '100%',
  '&:hover': {
    transform: 'translateY(-5px)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: '30px 20px',
  },
}));

const BenefitCardTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.5rem',
  marginBottom: '15px',
  color: '#ff8c00',
}));

const BenefitCardText = styled(Typography)(({ theme }) => ({
  color: '#cccccc',
  lineHeight: 1.6,
}));

const Footer = styled(Box)(({ theme }) => ({
  background: '#1a1a1a',
  color: 'white',
  textAlign: 'center',
  padding: '40px 0',
}));

const FooterText = styled(Typography)(({ theme }) => ({
  fontSize: '1rem',
  color: '#cccccc',
}));

const Home = () => {
  const features = [
    {
      title: 'Exclusividade',
      description: 'Cada projeto é único e desenvolvido com qualidade'
    },
    {
      title: 'Comunidade',
      description: 'Faça parte de uma comunidade ativa e engajada'
    },
    {
      title: 'Benefícios',
      description: 'Acesse benefícios exclusivos e utilitários especiais'
    }
  ];

  const roadmapItems = [
    {
      date: 'Q1 2024',
      title: 'Lançamento do Portfólio',
      description: 'Primeiros projetos desenvolvidos'
    },
    {
      date: 'Q2 2024',
      title: 'Plataforma Web',
      description: 'Desenvolvimento de aplicações web'
    },
    {
      date: 'Q3 2024',
      title: 'Inovação',
      description: 'Projetos com tecnologias avançadas'
    }
  ];

  const benefits = [
    {
      title: 'Qualidade Garantida',
      description: 'Projetos desenvolvidos com as melhores práticas'
    },
    {
      title: 'Suporte Completo',
      description: 'Acompanhamento durante todo o desenvolvimento'
    },
    {
      title: 'Eventos Exclusivos',
      description: 'Acesso a eventos e meetups exclusivos'
    },
    {
      title: 'Inovação',
      description: 'Tecnologias modernas e soluções inovadoras'
    }
  ];

  const faqItems = [
    {
      question: 'Como posso contratar os serviços do KB?',
      answer: 'Você pode entrar em contato através dos nossos canais de comunicação.'
    },
    {
      question: 'Quantos projetos o KB já desenvolveu?',
      answer: 'Já desenvolvemos diversos projetos únicos e inovadores.'
    },
    {
      question: 'Quais são os benefícios de trabalhar com o KB?',
      answer: 'Você terá acesso a projetos exclusivos, qualidade garantida e muito mais.'
    }
  ];

  return (
    <HomeContainer>
      <Navbar />
      
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <HeroTitle variant="h1">Bem-vindo ao Portfólio KB</HeroTitle>
          <HeroSubtitle variant="h2">Descubra o mundo do desenvolvimento web</HeroSubtitle>
          <HeroButton>Começar Agora</HeroButton>
        </HeroContent>
      </HeroSection>

      {/* Seção de Conteúdo */}
      <ContentSection>
        <Container>
          <SectionTitle variant="h2">O que é o Portfólio KB?</SectionTitle>
          <SectionDescription variant="body1">
            O Portfólio KB é uma plataforma única que combina criatividade, 
            tecnologia web e desenvolvimento front-end. Cada projeto é único 
            e possui características especiais que o tornam verdadeiramente especial.
          </SectionDescription>
          
          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <FeatureCard>
                  <CardContent>
                    <FeatureCardTitle variant="h3">{feature.title}</FeatureCardTitle>
                    <FeatureCardText variant="body1">{feature.description}</FeatureCardText>
                  </CardContent>
                </FeatureCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </ContentSection>

      {/* Seção de Roadmap */}
      <RoadmapSection>
        <Container>
          <SectionTitle variant="h2">Roadmap</SectionTitle>
          <TimelineContainer>
            {roadmapItems.map((item, index) => (
              <TimelineItem key={index} elevation={0}>
                <TimelineDate>{item.date}</TimelineDate>
                <TimelineContent>
                  <TimelineTitle variant="h3">{item.title}</TimelineTitle>
                  <TimelineText variant="body1">{item.description}</TimelineText>
                </TimelineContent>
              </TimelineItem>
            ))}
          </TimelineContainer>
        </Container>
      </RoadmapSection>

      {/* Seção de Comunidade */}
      <CommunitySection>
        <Container>
          <SectionTitle variant="h2">Nossa Comunidade</SectionTitle>
          <CommunityDescription variant="body1">
            Junte-se a milhares de desenvolvedores e faça parte de uma 
            comunidade que está moldando o futuro do desenvolvimento web.
          </CommunityDescription>
          <SocialLinksContainer>
            <SocialLink>Discord</SocialLink>
            <SocialLink>Twitter</SocialLink>
            <SocialLink>Telegram</SocialLink>
          </SocialLinksContainer>
        </Container>
      </CommunitySection>

      {/* Seção FAQ */}
      <FaqSection>
        <Container>
          <SectionTitle variant="h2">Perguntas Frequentes</SectionTitle>
          <FaqList>
            {faqItems.map((item, index) => (
              <FaqItem key={index} elevation={0}>
                <FaqTitle variant="h3">{item.question}</FaqTitle>
                <FaqText variant="body1">{item.answer}</FaqText>
              </FaqItem>
            ))}
          </FaqList>
        </Container>
      </FaqSection>

      {/* Seção de Benefícios */}
      <BenefitsSection>
        <Container>
          <SectionTitle variant="h2">Benefícios & Utilitários</SectionTitle>
          <Grid container spacing={3}>
            {benefits.map((benefit, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <BenefitCard elevation={0}>
                  <CardContent>
                    <BenefitCardTitle variant="h3">{benefit.title}</BenefitCardTitle>
                    <BenefitCardText variant="body1">{benefit.description}</BenefitCardText>
                  </CardContent>
                </BenefitCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </BenefitsSection>

      {/* Footer */}
      <Footer>
        <Container>
          <FooterText variant="body1">&copy; 2024 Portfólio KB. Todos os direitos reservados.</FooterText>
        </Container>
      </Footer>
    </HomeContainer>
  );
};

export default Home; 