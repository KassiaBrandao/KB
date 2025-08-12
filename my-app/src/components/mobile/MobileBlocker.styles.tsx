import { styled } from '@mui/material/styles';
import { Box, Typography, Paper } from '@mui/material';

export const OverlayContainer = styled(Box)(({ theme }) => ({
  position: 'fixed',
  inset: 0,
  zIndex: 9999,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(20,20,20,0.95) 60%, rgba(0,0,0,0.9) 100%)',
  color: '#fff',
  textAlign: 'center',
  padding: '24px',
}));

export const OverlayCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.15)',
  borderRadius: 16,
  padding: '28px 22px',
  maxWidth: 520,
  width: '100%',
  backdropFilter: 'blur(8px)',
}));

export const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  letterSpacing: 0.3,
  marginTop: 12,
  marginBottom: 8,
  background: 'linear-gradient(45deg, #ff8c00, #ff4500)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
}));

export const Subtitle = styled(Typography)(({ theme }) => ({
  color: '#cccccc',
})); 