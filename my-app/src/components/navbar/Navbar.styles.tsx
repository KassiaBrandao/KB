import { styled } from '@mui/material/styles';
import { Box, Button, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';

export const NavbarContainer = styled('nav')(({ theme }) => ({
  position: 'fixed',
  top: '20px',
  left: '50%',
  transform: 'translateX(-50%)',
  width: '100%',
  maxWidth: '800px',
  height: '60px',
  background: 'rgba(0, 0, 0, 0.3)',
  backdropFilter: 'blur(15px)',
  WebkitBackdropFilter: 'blur(15px)',
  border: '2px dashed white',
  borderRadius: '30px',
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 255, 255, 0.1)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(255, 255, 255, 0.2)',
  },
}));

export const NavbarWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  height: '100%',
  width: '100%',
  maxWidth: '760px',
  margin: '0 auto',
  padding: '0 20px',
}));

export const MenuSection = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '25px',
  flex: 1,
}));

export const MenuLeft = styled(MenuSection)({
  justifyContent: 'flex-start',
});

export const MenuRight = styled(MenuSection)({
  justifyContent: 'flex-end',
});

export const NavLink = styled('a')(({ theme }) => ({
  color: 'white',
  textDecoration: 'none',
  fontWeight: 600,
  fontSize: '13px',
  letterSpacing: '0.8px',
  transition: 'color 0.3s ease',
  cursor: 'pointer',
  '&:hover': {
    color: '#ff8c00',
  },
}));

export const LogoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flex: '0 0 auto',
}));

export const LogoCircle = styled(Box)(({ theme }) => ({
  width: '70px',
  height: '70px',
  border: '2px dashed white',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(0, 0, 0, 0.6)',
  backdropFilter: 'blur(15px)',
  WebkitBackdropFilter: 'blur(15px)',
  padding: '8px',
  position: 'relative',
  overflow: 'hidden',
  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
}));

export const LogoImage = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'contain',
  filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))',
  borderRadius: '50%',
});

export const MobileMenuButton = styled(IconButton)(({ theme }) => ({
  display: 'none',
  color: 'white',
  [theme.breakpoints.down('md')]: {
    display: 'flex',
  },
}));

export const MobileDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    background: 'rgba(0, 0, 0, 0.4)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    width: '100%',
    top: '80px',
    height: 'calc(100% - 80px)',
    border: '2px dashed white',
    borderRadius: '20px',
    margin: '0 20px',
    maxWidth: '800px',
    left: '50%',
    transform: 'translateX(-50%)',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), 0 0 20px rgba(255, 255, 255, 0.1)',
  },
}));

export const MobileMenuList = styled(List)({
  padding: '20px',
});

export const MobileMenuItem = styled(ListItem)({
  padding: '10px 0',
  borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
});

export const MobileMenuText = styled(ListItemText)({
  '& .MuiListItemText-primary': {
    color: 'white',
    fontWeight: 600,
    fontSize: '16px',
    '&:hover': {
      color: '#ff8c00',
    },
  },
});

export const MobileMintButton = styled(Button)(({ theme }) => ({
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