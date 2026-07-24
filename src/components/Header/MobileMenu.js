import React from 'react';
import { Box, Typography, IconButton, Drawer, List, ListItem, ListItemText, Divider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import Link from 'next/link';

const MobileMenu = ({ open, onClose, menu, megaMenuData }) => {
  return (
    <Drawer anchor="left" open={open} onClose={onClose} PaperProps={{ sx: { width: '85%', maxWidth: '400px' } }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, fontFamily: '"Outfit", sans-serif' }}>Menu</Typography>
        <IconButton onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <List sx={{ pt: 0 }}>
        {menu?.map((item, idx) => (
          <React.Fragment key={idx}>
            <ListItem button component={Link} href={item.link || '#'} onClick={onClose} sx={{ py: 2 }}>
              <ListItemText primary={<Typography sx={{ fontWeight: 600, fontSize: '1.1rem' }}>{item.title}</Typography>} />
            </ListItem>
            <Divider />
            {item.title === 'Shop' && megaMenuData?.map((cat, cIdx) => (
              <ListItem button component={Link} href={cat.link || '#'} onClick={onClose} key={`cat-${cIdx}`} sx={{ pl: 4, py: 1.5, bgcolor: '#fbfbfb' }}>
                <ListItemText primary={<Typography sx={{ fontWeight: 500, color: 'text.secondary' }}>{cat.title}</Typography>} />
              </ListItem>
            ))}
          </React.Fragment>
        ))}
      </List>
    </Drawer>
  );
};

export default MobileMenu;
