// material-ui
import { Link, Container, Box } from '@mui/material';
import React from 'react';
import { useSelector } from 'react-redux';

const Footer = () => {
  const siteInfo = useSelector((state) => state.siteInfo);

  return (
    <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '64px' }}>
      <Box sx={{ textAlign: 'center', color: '#8b95a8', fontSize: '0.95rem' }}>
        {siteInfo.footer_html ? (
          <div className="custom-footer" dangerouslySetInnerHTML={{ __html: siteInfo.footer_html }}></div>
        ) : (
          <>
            <span>{siteInfo.system_name || 'madeAPI'} {process.env.REACT_APP_VERSION}</span>
            {' · '}
            <span>Powered by madeAPI</span>
          </>
        )}
      </Box>
    </Container>
  );
};

export default Footer;
