import { styled } from '@mui/material/styles';
import { motion } from 'motion/react';

export const CursorDot = styled(motion.div)(({ theme }) => ({
  position: 'fixed',
  borderRadius: 9999,
  border: '2px solid rgba(255, 140, 0, 0.85)',
  background: 'rgba(255, 140, 0, 0.12)',
  backdropFilter: 'blur(2px)',
  pointerEvents: 'none',
  zIndex: 9999,
  boxShadow: '0 0 20px rgba(255, 140, 0, 0.35)',
  willChange: 'transform, width, height',
})); 