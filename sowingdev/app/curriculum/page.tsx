'use client';

import React, { useState } from 'react';
import { signOut } from 'next-auth/react';
import { navigationitems, advancedNavigationItems } from '@/lib/constants';

import {
  Box,
  CssBaseline,
  Drawer,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme';
import Content from './Content';

export default function Curriculum() {
  const [pageState, setPageState] = useState<string>('Overview');
  const drawerWidth: number = 240;
  const handleNavChange = (e: any) => {
    setPageState(e.target.innerText);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ display: { md: 'flex' }, minHeight: 'calc(100vh - 82px)' }}>
        <CssBaseline />
        <Drawer
          sx={{
            width: { md: drawerWidth },
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: { md: drawerWidth },
              boxSizing: 'border-box',
              position: 'static',
              height: 'auto',
              border: 0,
              backgroundColor: 'transparent',
            },
          }}
          variant="permanent"
          anchor="left"
        >
          <Divider />
          <List sx={{ padding: '8px 20px 8px 20px' }}>
            {navigationitems.map(({ text, icon }, index) => (
              <ListItem key={text} disablePadding onClick={handleNavChange}>
                <ListItemButton>
                  <ListItemIcon style={{ minWidth: '30px' }}>
                    {icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={text}
                    primaryTypographyProps={listItemFont}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <div style={LogoutContainer}>
            <ListItemButton style={ListeItemStyle} onClick={() => signOut()}>
              <ListItemText
                primary="Logout"
                primaryTypographyProps={listItemFont}
              />
            </ListItemButton>
          </div>
        </Drawer>
        <Box sx={MainStyle}>
          <Content pageState={pageState} />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

const ListeItemStyle: React.CSSProperties = {
  margin: '8px 20px',
  borderRadius: '10px',
  backgroundColor: '#1e3226',
  color: '#ffffff',
};

const listItemFont = { fontSize: '16px' };

const LogoutContainer = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const MainStyle = {
  flexGrow: 1,
  bgcolor: 'background.default',
  p: 3,
};
