// @ts-nocheck
import React, { useState } from 'react';
import { motion } from 'motion/react';
import MenuIcon from '@mui/icons-material/Menu';
import Logo from '../../assets/imgs/logo.png';
import { NavbarContainer, NavbarWrapper, MenuLeft, MenuRight, NavLink, LogoContainer, LogoCircle, LogoImage, MobileMenuButton, MobileDrawer, MobileMenuList, MobileMenuItem, MobileMenuText, MobileMintButton } from './Navbar.styles';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    { text: 'HOME', href: '#home' },
    { text: 'WHAT IS KB', href: '#what-is' },
    { text: 'BENEFITS & UTILITIES', href: '#benefits' },
  ];

  const rightMenuItems = [
    { text: 'ROADMAP', href: '#roadmap' },
    { text: 'COMMUNITY', href: '#community' },
    { text: "FAQ'S", href: '#faqs' },
  ];

  return (
    <NavbarContainer
      as={motion.nav}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <NavbarWrapper>
        <MenuLeft>
          {menuItems.map((item) => (
            <motion.div key={item.text} whileHover={{ y: -2 }}>
              <NavLink href={item.href} aria-label={`Ir para ${item.text}`}>
                {item.text}
              </NavLink>
            </motion.div>
          ))}
        </MenuLeft>

        <LogoContainer>
          <motion.div whileHover={{ rotate: 3, scale: 1.03 }}>
            <LogoCircle>
              <LogoImage src={Logo} alt="KB Logo" />
            </LogoCircle>
          </motion.div>
        </LogoContainer>

        <MenuRight>
          {rightMenuItems.map((item) => (
            <motion.div key={item.text} whileHover={{ y: -2 }}>
              <NavLink href={item.href} aria-label={`Ir para ${item.text}`}>
                {item.text}
              </NavLink>
            </motion.div>
          ))}
        </MenuRight>

        <MobileMenuButton onClick={handleMobileMenuToggle} aria-label="Alternar menu mobile">
          <MenuIcon />
        </MobileMenuButton>
      </NavbarWrapper>

      <MobileDrawer anchor="top" open={isMobileMenuOpen} onClose={handleMobileMenuClose} ModalProps={{ keepMounted: true }}>
        <MobileMenuList>
          {menuItems.map((item) => (
            <MobileMenuItem key={item.text} onClick={handleMobileMenuClose}>
              <MobileMenuText primary={item.text} />
            </MobileMenuItem>
          ))}
          {rightMenuItems.map((item) => (
            <MobileMenuItem key={item.text} onClick={handleMobileMenuClose}>
              <MobileMenuText primary={item.text} />
            </MobileMenuItem>
          ))}
          <MobileMenuItem>
            <MobileMintButton fullWidth as={motion.button} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              Mint is Live
            </MobileMintButton>
          </MobileMenuItem>
        </MobileMenuList>
      </MobileDrawer>
    </NavbarContainer>
  );
};

export default Navbar; 