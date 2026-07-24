import React, { useState } from 'react';
import { Box, Typography, Container, IconButton, Badge, Button } from '@mui/material';
import Link from 'next/link';
import Image from 'next/image';
import SearchIcon from '@mui/icons-material/Search';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import MenuIcon from '@mui/icons-material/Menu';
import MegaMenu from './MegaMenu';

const MainHeader = ({ menu, megaMenuData, itemCount, session, handleOpenCart, onOpenMobileMenu }) => {
  const [showMegaMenu, setShowMegaMenu] = useState(false);
  const logo = "/header/company_logo.png";

  return (
    <Box sx={{ bgcolor: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #eee', position: 'relative' }}>
      <Container maxWidth="xl">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 80 }}>
          
          {/* Mobile Menu Icon */}
          <IconButton onClick={onOpenMobileMenu} sx={{ display: { xs: 'flex', lg: 'none' } }}>
            <MenuIcon />
          </IconButton>

          {/* Logo */}
          <Link href="/" passHref style={{ display: 'flex', alignItems: 'center' }}>
            <Image src={logo} alt="ARD Eco Organics" width={120} height={60} style={{ objectFit: 'contain' }} />
          </Link>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 4, height: '100%', alignItems: 'center' }}>
            {menu?.map((item, idx) => (
              item.title === 'Shop' ? (
                <Box 
                  key={idx} 
                  onMouseEnter={() => setShowMegaMenu(true)}
                  sx={{ height: '100%', display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                >
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#1a1a1a', '&:hover': { color: '#fab700' } }}>
                    {item.title} ▾
                  </Typography>
                </Box>
              ) : (
                <Link href={item.link || '#'} key={idx} passHref style={{ textDecoration: 'none' }}>
                  <Typography variant="body1" sx={{ fontWeight: 600, color: '#1a1a1a', '&:hover': { color: '#fab700' } }}>
                    {item.title}
                  </Typography>
                </Link>
              )
            ))}
          </Box>

          {/* Right Icons */}
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <IconButton sx={{ color: '#1a1a1a' }}>
              <SearchIcon />
            </IconButton>
            
            <IconButton component={Link} href={session ? "/profile" : "/login"} sx={{ color: '#1a1a1a' }}>
              <PersonOutlineIcon />
            </IconButton>

            <IconButton onClick={handleOpenCart} sx={{ color: '#1a1a1a' }}>
              <Badge badgeContent={itemCount} sx={{ '& .MuiBadge-badge': { bgcolor: '#fab700', color: '#1a1a1a', fontWeight: 800 } }}>
                <ShoppingBagOutlinedIcon />
              </Badge>
            </IconButton>
          </Box>
        </Box>
      </Container>

      {/* Mega Menu Overlay */}
      {showMegaMenu && (
        <Box 
          onMouseLeave={() => setShowMegaMenu(false)}
          sx={{ display: { xs: 'none', lg: 'block' } }}
        >
          <MegaMenu categories={megaMenuData} onClose={() => setShowMegaMenu(false)} />
        </Box>
      )}
    </Box>
  );
};

export default MainHeader;
