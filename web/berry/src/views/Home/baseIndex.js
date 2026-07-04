import { Box, Typography, Button, Container, Stack } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import { Link } from 'react-router-dom';

const BaseIndex = () => (
  <Box
    sx={{
      minHeight: 'calc(100vh - 136px)',
      position: 'relative',
      overflow: 'hidden',
      color: 'white',
      p: 4,
      '&::before': {
        content: '""',
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse 80% 50% at 20% -10%, rgba(124, 77, 255, 0.2) 0%, transparent 55%),
          radial-gradient(ellipse 60% 40% at 85% 10%, rgba(0, 229, 255, 0.15) 0%, transparent 50%),
          #06080f
        `,
        zIndex: 0,
      },
      '&::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
        `,
        backgroundSize: '64px 64px',
        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 20%, transparent 70%)',
        zIndex: 0,
      },
    }}
  >
    <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
      <Grid container columns={12} wrap="nowrap" alignItems="center" sx={{ minHeight: 'calc(100vh - 230px)' }}>
        <Grid md={8} lg={7}>
          <Stack spacing={3}>
            <Typography
              variant="h1"
              sx={{
                fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                background: 'linear-gradient(135deg, #00E5FF 0%, #7C4DFF 50%, #00FFA3 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              madeAPI
            </Typography>
            <Typography variant="h4" sx={{ fontSize: '1.35rem', color: '#8b95a8', lineHeight: 1.7, fontWeight: 400 }}>
              下一代 AI 接口编排与分发平台
              <br />
              统一接入 · 智能路由 · 极致体验
            </Typography>
            <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                sx={{
                  background: 'linear-gradient(135deg, #00E5FF, #7C4DFF)',
                  color: '#06080f',
                  fontWeight: 700,
                  px: 4,
                  borderRadius: '12px',
                  boxShadow: '0 8px 32px rgba(0, 229, 255, 0.25)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #00E5FF, #7C4DFF)',
                    boxShadow: '0 12px 40px rgba(124, 77, 255, 0.35)',
                  },
                }}
              >
                开始使用
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'rgba(255,255,255,0.15)',
                  color: '#e8ecf4',
                  borderRadius: '12px',
                  '&:hover': { borderColor: '#00E5FF', background: 'rgba(0,229,255,0.05)' },
                }}
              >
                注册账户
              </Button>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

export default BaseIndex;
