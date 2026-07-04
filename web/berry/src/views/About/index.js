import React, { useEffect, useState } from 'react';
import { API } from 'utils/api';
import { showError } from 'utils/common';
import { marked } from 'marked';
import { Box, Container, Typography } from '@mui/material';
import MainCard from 'ui-component/cards/MainCard';

const About = () => {
  const [about, setAbout] = useState('');
  const [aboutLoaded, setAboutLoaded] = useState(false);

  const displayAbout = async () => {
    setAbout(localStorage.getItem('about') || '');
    const res = await API.get('/api/about');
    const { success, message, data } = res.data;
    if (success) {
      let aboutContent = data;
      if (!data.startsWith('https://')) {
        aboutContent = marked.parse(data);
      }
      setAbout(aboutContent);
      localStorage.setItem('about', aboutContent);
    } else {
      showError(message);
      setAbout('加载关于内容失败...');
    }
    setAboutLoaded(true);
  };

  useEffect(() => {
    displayAbout().then();
  }, []);

  return (
    <>
      {aboutLoaded && about === '' ? (
        <Box>
          <Container sx={{ paddingTop: '40px' }}>
            <MainCard title="关于 madeAPI">
              <Typography variant="body1" sx={{ color: '#8b95a8', lineHeight: 1.8 }}>
                madeAPI 是下一代 AI 接口编排与智能分发平台，为开发者和企业提供统一接入、智能路由与极致体验。
                <br /><br />
                可在设置页面自定义关于内容，支持 HTML & Markdown。
              </Typography>
            </MainCard>
          </Container>
        </Box>
      ) : (
        <Box>
          {about.startsWith('https://') ? (
            <iframe title="about" src={about} style={{ width: '100%', height: '100vh', border: 'none' }} />
          ) : (
            <Container>
              <div style={{ fontSize: 'larger' }} dangerouslySetInnerHTML={{ __html: about }}></div>
            </Container>
          )}
        </Box>
      )}
    </>
  );
};

export default About;
