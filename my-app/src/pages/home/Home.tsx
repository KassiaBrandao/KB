// @ts-nocheck
import React, { useState } from 'react';
import { Typography, Container, Grid, CardContent } from '@mui/material';
import Navbar from '../../components/navbar';
import { motion } from 'motion/react';
import { HomeContainer, HeroSection, HeroContent, HeroTitle, HeroSubtitle, HeroButton, ContentSection, SectionTitle, SectionDescription, FeatureCard, FeatureCardTitle, FeatureCardText, RoadmapSection, TimelineContainer, TimelineWrapper, TimelineLine, EventContainer, Connector, EventDot, DotHitArea, EventCard, TimelineText, CommunitySection, CommunityDescription, SocialLinksContainer, SocialLink, FaqSection, FaqList, FaqItem, FaqTitle, FaqText, BenefitsSection, BenefitCard, BenefitCardTitle, BenefitCardText, Footer, FooterText } from './Home.styles';
import Start from './initial/Start';

const Home = () => {
  const features = [
    { title: 'Exclusividade', description: 'Cada projeto é único e desenvolvido com qualidade' },
    { title: 'Comunidade', description: 'Faça parte de uma comunidade ativa e engajada' },
    { title: 'Benefícios', description: 'Acesse benefícios exclusivos e utilitários especiais' },
  ];

  const CARD_OFFSET_PX = 120;
  const DOT_DIAMETER = 16;
  const CONNECTOR_GAP = 8;

  const [hoveredTimelineIndex, setHoveredTimelineIndex] = useState<number | null>(null);
  const handleDotMouseEnter = (index: number) => setHoveredTimelineIndex(index);
  const handleDotMouseLeave = () => setHoveredTimelineIndex(null);
  const handleDotClick = (index: number) => setHoveredTimelineIndex((prev) => (prev === index ? null : index));
  const handleDotKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setHoveredTimelineIndex((prev) => (prev === index ? null : index));
    }
  };

  const careerEvents = [
    { title: 'QA Tester', company: 'Testing Company · Tempo integral', period: 'set de 2021 - mar de 2022', location: 'Novo Hamburgo, Brasil' },
    { title: 'QA Tester', company: 'M3Corp · Tempo integral', period: 'mar de 2022 - jun de 2022 · 4 meses', location: 'São Paulo, Brasil · Remota' },
    { title: 'Fullstack Developer', company: 'BigDataCorp', period: 'jun de 2022 - out de 2023 · 1 ano 5 meses', location: 'Remota' },
    { title: 'Frontend Engineer', company: 'Privacy Tools · Tempo integral', period: 'out de 2023 - out de 2024 · 1 ano 1 mês', location: 'Porto Alegre, RS, Brasil · Híbrida' },
    { title: 'Frontend Engineer', company: '360Solved · Tempo integral', period: 'out de 2024 - o momento · 11 meses', location: 'Lisbon, Portugal · Presencial' },
  ];

  const benefits = [
    { title: 'Qualidade Garantida', description: 'Projetos desenvolvidos com as melhores práticas' },
    { title: 'Suporte Completo', description: 'Acompanhamento durante todo o desenvolvimento' },
    { title: 'Eventos Exclusivos', description: 'Acesso a eventos e meetups exclusivos' },
    { title: 'Inovação', description: 'Tecnologias modernas e soluções inovadoras' },
  ];

  const faqItems = [
    { question: 'Como posso contratar os serviços do KB?', answer: 'Você pode entrar em contato através dos nossos canais de comunicação.' },
    { question: 'Quantos projetos o KB já desenvolveu?', answer: 'Já desenvolvemos diversos projetos únicos e inovadores.' },
    { question: 'Quais são os benefícios de trabalhar com o KB?', answer: 'Você terá acesso a projetos exclusivos, qualidade garantida e muito mais.' },
  ];

  return (
    <HomeContainer>
      <Navbar />

      <HeroSection id="home">
        <HeroContent as={motion.div} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
         <Start/>
        </HeroContent>
      </HeroSection>

      <ContentSection id="what-is">
        <Container>
          <SectionTitle as={motion.h2} variant="h2" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
            O que é o Portfólio KB?
          </SectionTitle>
          <SectionDescription as={motion.p} variant="body1" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.1 }}>
            O Portfólio KB é uma plataforma única que combina criatividade, tecnologia web e desenvolvimento front-end. Cada projeto é único e possui características especiais que o tornam verdadeiramente especial.
          </SectionDescription>

          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <FeatureCard>
                    <CardContent>
                      <FeatureCardTitle variant="h3">{feature.title}</FeatureCardTitle>
                      <FeatureCardText variant="body1">{feature.description}</FeatureCardText>
                    </CardContent>
                  </FeatureCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </ContentSection>

      <RoadmapSection id="roadmap">
        <Container>
          <SectionTitle as={motion.h2} variant="h2" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
            Linha do Tempo
          </SectionTitle>
          <TimelineContainer>
            <TimelineWrapper>
              <TimelineLine as={motion.div} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: 'easeOut' }} />
              {careerEvents.map((ev, index) => {
                const leftPct = (index / (careerEvents.length - 1)) * 100;
                const placeAbove = index % 2 !== 0;
                const connectorHeight = CARD_OFFSET_PX - DOT_DIAMETER / 2 - CONNECTOR_GAP;
                const isActive = hoveredTimelineIndex === index;

                return (
                  <EventContainer key={`${ev.title}-${index}`} style={{ left: `${leftPct}%` }}>
                    <motion.div initial={{ scale: 0, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                      <EventDot />
                      <DotHitArea
                        aria-label={`Mostrar detalhes: ${ev.title}`}
                        aria-expanded={isActive}
                        onMouseEnter={() => handleDotMouseEnter(index)}
                        onMouseLeave={handleDotMouseLeave}
                        onFocus={() => handleDotMouseEnter(index)}
                        onBlur={handleDotMouseLeave}
                        onClick={() => handleDotClick(index)}
                        onKeyDown={(e) => handleDotKeyDown(e, index)}
                        tabIndex={0}
                      />
                    </motion.div>

                    <Connector
                      as={motion.div}
                      initial={false}
                      animate={{ height: isActive ? connectorHeight : 0, opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ top: placeAbove ? 'auto' : '50%', bottom: placeAbove ? '50%' : 'auto' }}
                    />

                    <motion.div
                      initial={false}
                      animate={{ y: isActive ? 0 : placeAbove ? 10 : -10, opacity: isActive ? 1 : 0 }}
                      transition={{ duration: 0.25 }}
                      style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', bottom: placeAbove ? `calc(50% + ${CONNECTOR_GAP}px)` : 'auto', top: placeAbove ? 'auto' : `calc(50% + ${CONNECTOR_GAP}px)`, pointerEvents: isActive ? 'auto' : 'none' }}
                    >
                      <EventCard elevation={0} role="group" aria-label={`${ev.title} em ${ev.company}`}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#fff' }}>{ev.title}</Typography>
                        <TimelineText variant="body2">{ev.company}</TimelineText>
                        <TimelineText variant="body2">{ev.period}</TimelineText>
                        <TimelineText variant="body2">{ev.location}</TimelineText>
                      </EventCard>
                    </motion.div>
                  </EventContainer>
                );
              })}
            </TimelineWrapper>
          </TimelineContainer>
        </Container>
      </RoadmapSection>

      <CommunitySection id="community">
        <Container>
          <SectionTitle as={motion.h2} variant="h2" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
            Nossa Comunidade
          </SectionTitle>
          <CommunityDescription as={motion.p} variant="body1" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay: 0.1 }}>
            Junte-se a milhares de desenvolvedores e faça parte de uma comunidade que está moldando o futuro do desenvolvimento web.
          </CommunityDescription>
          <SocialLinksContainer>
            <SocialLink as={motion.button} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>Discord</SocialLink>
            <SocialLink as={motion.button} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>Twitter</SocialLink>
            <SocialLink as={motion.button} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>Telegram</SocialLink>
          </SocialLinksContainer>
        </Container>
      </CommunitySection>

      <FaqSection id="faqs">
        <Container>
          <SectionTitle as={motion.h2} variant="h2" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
            Perguntas Frequentes
          </SectionTitle>
          <FaqList>
            {faqItems.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.08 }}>
                <FaqItem elevation={0}>
                  <FaqTitle variant="h3">{item.question}</FaqTitle>
                  <FaqText variant="body1">{item.answer}</FaqText>
                </FaqItem>
              </motion.div>
            ))}
          </FaqList>
        </Container>
      </FaqSection>

      <BenefitsSection id="benefits">
        <Container>
          <SectionTitle as={motion.h2} variant="h2" initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5 }}>
            Benefícios & Utilitários
          </SectionTitle>
          <Grid container spacing={3}>
            {benefits.map((benefit, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <BenefitCard elevation={0}>
                    <CardContent>
                      <BenefitCardTitle variant="h3">{benefit.title}</BenefitCardTitle>
                      <BenefitCardText variant="body1">{benefit.description}</BenefitCardText>
                    </CardContent>
                  </BenefitCard>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </BenefitsSection>

      <Footer>
        <Container>
          <FooterText variant="body1">&copy; 2024 Portfólio KB. Todos os direitos reservados.</FooterText>
        </Container>
      </Footer>
    </HomeContainer>
  );
};

export default Home; 