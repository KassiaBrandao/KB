import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import { Box, Button, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

// Styled Components
const NavbarContainer = styled('nav')(({ theme }) => ({
  position: 'fixed',
  top: 0,
  width: '100%',
  height: '80px',
  background: 'linear-gradient(135deg, #ff0000 0%, #8b0000 50%, #000000 100%)',
  zIndex: 1000,
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
}));

const NavbarWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: '100%',
  maxWidth: '1200px',
  margin: '0 auto',
  padding: '0 20px',
}));

const MenuSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '30px',
  flex: 1,
}));

const MenuLeft = styled(MenuSection)({
  justifyContent: 'flex-start',
});

const MenuRight = styled(MenuSection)({
  justifyContent: 'flex-end',
});

const NavLink = styled('a')(({ theme }) => ({
  color: 'white',
  textDecoration: 'none',
  fontWeight: 600,
  fontSize: '14px',
  letterSpacing: '1px',
  transition: 'color 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    color: '#ff8c00',
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: '0 0 auto',
}));

const LogoCircle = styled(Box)(({ theme }) => ({
  width: '80px',
  height: '80px',
  border: '2px dashed white',
  borderRadius: '50%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  padding: '5px',
}));

const LogoLetters = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '2px',
});

const LogoText = styled('span')({
  color: 'white',
  fontWeight: 'bold',
  fontSize: '16px',
  letterSpacing: '1px',
  marginRight: '1px',
});

const LogoTextMirrored = styled('span')({
  color: 'white',
  fontWeight: 'bold',
  fontSize: '16px',
  letterSpacing: '1px',
  transform: 'scaleX(-1)',
  marginLeft: '1px',
});

const LogoSubtitle = styled('div')({
  color: 'white',
  fontWeight: 'bold',
  fontSize: '6px',
  letterSpacing: '0.5px',
  textAlign: 'center',
  lineHeight: 1,
});

const MintButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #ff8c00, #ff4500)',
  color: 'white',
  border: 'none',
  padding: '12px 24px',
  borderRadius: '25px',
  fontWeight: 'bold',
  fontSize: '14px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  boxShadow: '0 4px 15px rgba(255, 140, 0, 0.3)',
  letterSpacing: '1px',
  textTransform: 'none',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(255, 140, 0, 0.4)',
    background: 'linear-gradient(45deg, #ff4500, #ff8c00)',
  },
}));

const MobileMenuButton = styled(IconButton)(({ theme }) => ({
  display: 'none',
  color: 'white',
  [theme.breakpoints.down('md')]: {
    display: 'flex',
  },
}));

const MobileDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    background: 'linear-gradient(135deg, #ff0000 0%, #8b0000 50%, #000000 100%)',
    width: '100%',
    top: '80px',
    height: 'calc(100% - 80px)',
  },
}));

const MobileMenuList = styled(List)({
  padding: '20px',
});

const MobileMenuItem = styled(ListItem)({
  padding: '10px 0',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
});

const MobileMenuText = styled(ListItemText)({
  '& .MuiListItemText-primary': {
    color: 'white',
    fontWeight: 600,
    fontSize: '16px',
    '&:hover': {
      color: '#ff8c00',
    },
  },
});

const MobileMintButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #ff8c00, #ff4500)',
  color: 'white',
  border: 'none',
  padding: '15px 30px',
  borderRadius: '25px',
  fontWeight: 'bold',
  fontSize: '16px',
  cursor: 'pointer',
  marginTop: '10px',
  transition: 'all 0.3s ease',
  boxShadow: '0 4px 15px rgba(255, 140, 0, 0.3)',
  letterSpacing: '1px',
  textTransform: 'none',
  width: '100%',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 20px rgba(255, 140, 0, 0.4)',
    background: 'linear-gradient(45deg, #ff4500, #ff8c00)',
  },
}));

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
    { text: 'FAQ\'S', href: '#faqs' },
  ];

  return (
    <NavbarContainer>
      <NavbarWrapper>
        {/* Menu Esquerdo */}
        <MenuLeft>
          {menuItems.map((item) => (
            <NavLink key={item.text} href={item.href}>
              {item.text}
            </NavLink>
          ))}
        </MenuLeft>

        {/* Logo Central */}
        <LogoContainer>
          <LogoCircle>
            <LogoLetters>
              <LogoText>K</LogoText>
              <LogoTextMirrored>K</LogoTextMirrored>
            </LogoLetters>
            <LogoSubtitle>PORTFÓLIO</LogoSubtitle>
          </LogoCircle>
        </LogoContainer>

        {/* Menu Direito */}
        <MenuRight>
          {rightMenuItems.map((item) => (
            <NavLink key={item.text} href={item.href}>
              {item.text}
            </NavLink>
          ))}
          <MintButton>Mint is Live</MintButton>
        </MenuRight>

        {/* Botão Mobile */}
        <MobileMenuButton
          onClick={handleMobileMenuToggle}
          aria-label="Toggle mobile menu"
        >
          <MenuIcon />
        </MobileMenuButton>
      </NavbarWrapper>

      {/* Menu Mobile */}
      <MobileDrawer
        anchor="top"
        open={isMobileMenuOpen}
        onClose={handleMobileMenuClose}
        ModalProps={{
          keepMounted: true,
        }}
      >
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
            <MobileMintButton fullWidth>Mint is Live</MobileMintButton>
          </MobileMenuItem>
        </MobileMenuList>
      </MobileDrawer>
    </NavbarContainer>
  );
};

export default Navbar; 