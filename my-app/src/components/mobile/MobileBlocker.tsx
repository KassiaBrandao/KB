// @ts-nocheck
import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { OverlayContainer, OverlayCard, Title, Subtitle } from './MobileBlocker.styles';
import { motion } from 'motion/react';

const MobileBlocker = () => {
  const focusRef = useRef(null);

  useEffect(() => {
    if (focusRef.current) {
      focusRef.current.focus();
    }
  }, []);

  return (
    <OverlayContainer role="dialog" aria-modal="true">
      <OverlayCard
        as={motion.div}
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <Box
          as={motion.div}
          initial={{ scale: 0.9 }}
          animate={{
            scale: [0.9, 1.05, 1],
            rotate: [0, 2, -2, 0],
          }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <Box
            aria-hidden="true"
            as={motion.div}
            initial={{ y: 0 }}
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            style={{ fontSize: 56 }}
          >
            🚧
          </Box>
        </Box>

        <Title
          variant="h4"
          tabIndex={0}
          ref={focusRef}
          aria-label="Ops! Estamos a construir a versão mobile."
        >
          Ops! Estamos a construir a versão mobile
        </Title>

        <Subtitle variant="body1">
          Acesse pelo desktop para uma melhor experiência.
        </Subtitle>
      </OverlayCard>
    </OverlayContainer>
  );
};

export default MobileBlocker; 