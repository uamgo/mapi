import React, { useEffect, useState } from 'react';
import { Card } from '@douyinfe/semi-ui';
import { API, showError } from '../../helpers';
import { marked } from 'marked';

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
      setAbout('加载失败');
    }
    setAboutLoaded(true);
  };

  useEffect(() => {
    displayAbout().then();
  }, []);

  return (
    <>
      {aboutLoaded && about === '' ? (
        <div>
          <div className='made-hero-air'>
            <h1>关于 madeAPI</h1>
            <p>下一代 AI 接口编排与智能分发平台，为开发者和企业提供统一接入、智能路由与极致体验。</p>
          </div>
          <Card>
            <p>madeAPI — 面向未来的 LLM 接口编排与分发平台。</p>
          </Card>
        </div>
      ) : (
        <>
          {about.startsWith('https://') ? (
            <iframe src={about} style={{ width: '100%', height: '100vh', border: 'none' }} title='about' />
          ) : (
            <Card>
              <div style={{ fontSize: 'larger' }} dangerouslySetInnerHTML={{ __html: about }}></div>
            </Card>
          )}
        </>
      )}
    </>
  );
};

export default About;
