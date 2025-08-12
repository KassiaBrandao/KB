import { styled } from '@mui/material/styles';
import { Box, Button, Typography, Card, Paper } from '@mui/material';

export const HomeContainer = styled(Box)({
  minHeight: '100vh',
});

export const HeroSection = styled(Box)(({ theme }) => ({
  height: '100vh',
  background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  color: 'white',
  paddingTop: '100px',
}));

export const HeroContent = styled(Box)(({ theme }) => ({
  maxWidth: '800px',
  padding: '0 20px',
}));

export const HeroTitle = styled(Typography)(({ theme }) => ({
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

export const HeroSubtitle = styled(Typography)(({ theme }) => ({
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

export const HeroButton = styled(Button)(({ theme }) => ({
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

export const ContentSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: '#f8f9fa',
  color: '#333',
}));

export const SectionTitle = styled(Typography)(({ theme }) => ({
  fontSize: '3rem',
  textAlign: 'center',
  marginBottom: '30px',
  color: '#2d2d2d',
  [theme.breakpoints.down('md')]: {
    fontSize: '2rem',
  },
}));

export const SectionDescription = styled(Typography)(({ theme }) => ({
  fontSize: '1.2rem',
  textAlign: 'center',
  maxWidth: '800px',
  margin: '0 auto 50px',
  lineHeight: 1.6,
}));

export const FeatureCard = styled(Card)(({ theme }) => ({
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

export const FeatureCardTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.5rem',
  marginBottom: '15px',
  color: '#ff8c00',
}));

export const FeatureCardText = styled(Typography)(({ theme }) => ({
  color: '#666',
  lineHeight: 1.6,
}));

export const RoadmapSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: '#2d2d2d',
  color: 'white',
}));

export const TimelineContainer = styled(Box)(({ theme }) => ({
  maxWidth: '1000px',
  margin: '0 auto',
  overflow: 'visible',
}));

export const TimelineWrapper = styled(Box)(({ theme }) => ({
  position: 'relative',
  height: 420,
  marginTop: 40,
  overflow: 'visible',
  [theme.breakpoints.down('md')]: {
    height: 520,
  },
}));

export const TimelineLine = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: 0,
  right: 0,
  height: 4,
  transform: 'translateY(-50%)',
  background: 'linear-gradient(90deg, #ff8c00, #ff4500)',
  borderRadius: 9999,
  boxShadow: '0 0 20px rgba(255, 140, 0, 0.35)'
}));

export const EventContainer = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 0,
  height: '100%',
  transform: 'translateX(-50%)',
  width: 260,
  pointerEvents: 'auto',
  overflow: 'visible',
  [theme.breakpoints.down('sm')]: {
    width: 220,
  },
}));

export const Connector = styled('div')(({ theme }) => ({
  position: 'absolute',
  left: '50%',
  width: 2,
  transform: 'translateX(-50%)',
  background: 'rgba(255, 140, 0, 0.6)',
  boxShadow: '0 0 10px rgba(255, 140, 0, 0.4)'
}));

export const EventDot = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 16,
  height: 16,
  borderRadius: '9999px',
  background: '#ff8c00',
  border: '3px solid #fff',
  boxShadow: '0 0 0 4px rgba(255, 140, 0, 0.25), 0 0 12px rgba(255, 140, 0, 0.45)'
}));

export const DotHitArea = styled('button')(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 40,
  height: 40,
  borderRadius: '9999px',
  background: 'transparent',
  border: 'none',
  padding: 0,
  cursor: 'pointer',
  outline: 'none',
}));

export const EventCard = styled(Paper)(({ theme }) => ({
  padding: '12px 14px',
  borderRadius: 10,
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid rgba(255,255,255,0.15)',
  color: '#fff',
  backdropFilter: 'blur(6px)',
  textAlign: 'left',
  width: '300px'
}));

export const TimelineTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.3rem',
  marginBottom: '10px',
  color: '#ff8c00',
}));

export const TimelineText = styled(Typography)(({ theme }) => ({
  color: '#cccccc',
}));

export const CommunitySection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: '#f8f9fa',
  color: '#333',
  textAlign: 'center',
}));

export const CommunityDescription = styled(Typography)(({ theme }) => ({
  fontSize: '1.2rem',
  maxWidth: '600px',
  margin: '0 auto 40px',
  lineHeight: 1.6,
}));

export const SocialLinksContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  gap: '30px',
  flexWrap: 'wrap',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    alignItems: 'center',
  },
}));

export const SocialLink = styled(Button)(({ theme }) => ({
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

export const FaqSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: 'white',
  color: '#333',
}));

export const FaqList = styled(Box)(({ theme }) => ({
  maxWidth: '800px',
  margin: '0 auto',
}));

export const FaqItem = styled(Paper)(({ theme }) => ({
  background: '#f8f9fa',
  padding: '30px',
  marginBottom: '20px',
  borderRadius: '10px',
  borderLeft: '4px solid #ff8c00',
}));

export const FaqTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.3rem',
  marginBottom: '15px',
  color: '#2d2d2d',
}));

export const FaqText = styled(Typography)(({ theme }) => ({
  color: '#666',
  lineHeight: 1.6,
}));

export const BenefitsSection = styled(Box)(({ theme }) => ({
  padding: '100px 0',
  background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
  color: 'white',
}));

export const BenefitCard = styled(Card)(({ theme }) => ({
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

export const BenefitCardTitle = styled(Typography)(({ theme }) => ({
  fontSize: '1.5rem',
  marginBottom: '15px',
  color: '#ff8c00',
}));

export const BenefitCardText = styled(Typography)(({ theme }) => ({
  color: '#cccccc',
  lineHeight: 1.6,
}));

export const Footer = styled(Box)(({ theme }) => ({
  background: '#1a1a1a',
  color: 'white',
  textAlign: 'center',
  padding: '40px 0',
}));

export const FooterText = styled(Typography)(({ theme }) => ({
  fontSize: '1rem',
  color: '#cccccc',
})); 