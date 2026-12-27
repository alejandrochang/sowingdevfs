'use client';
import * as React from 'react';
import {
  Button,
  CssBaseline,
  TextField,
  Box,
  Typography,
  Card,
  CardContent,
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme';
import Copyright from '../components/Copyright';

export default function PasswordReset() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Do something with data
  };

  const CardStyle: React.CSSProperties = {
    maxWidth: '600px',
    margin: '0 auto',
    borderRadius: '16px',
    display: 'flex',
    justifyContent: 'center',
    boxShadow: 'none',
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="auth-page">
        <Card sx={CardStyle}>
          <CardContent>
            <CssBaseline />
            <Box
              sx={{
                marginTop: 8,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <Typography component="h1" variant="h5" gutterBottom>
                Reset password
              </Typography>
              <Typography variant="body2">
                Please Enter your SowingDev associated Email:
              </Typography>
              <Box
                component="form"
                onSubmit={handleSubmit}
                noValidate
                sx={{ mt: 1 }}
              >
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="email"
                  label="Email Address"
                  name="email"
                  autoComplete="email"
                  autoFocus
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{ mt: 3, mb: 2 }}
                >
                  Reset Password
                </Button>
              </Box>
            </Box>
            <Copyright sx={{ mt: 8, mb: 4 }} />
          </CardContent>
        </Card>
      </div>
    </ThemeProvider>
  );
}
