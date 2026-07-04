import React, { useEffect, useState } from 'react';
import { Container, Segment } from 'semantic-ui-react';
import { getFooterHTML, getSystemName } from '../helpers';

const Footer = () => {
  const systemName = getSystemName();
  const [footer, setFooter] = useState(getFooterHTML());
  let remainCheckTimes = 5;

  const loadFooter = () => {
    let footer_html = localStorage.getItem('footer_html');
    if (footer_html) {
      setFooter(footer_html);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (remainCheckTimes <= 0) {
        clearInterval(timer);
        return;
      }
      remainCheckTimes--;
      loadFooter();
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Segment vertical style={{ background: 'transparent', border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: 24 }}>
      <Container textAlign='center'>
        {footer ? (
          <div className='custom-footer' dangerouslySetInnerHTML={{ __html: footer }}></div>
        ) : (
          <div className='custom-footer'>
            <span>{systemName} {process.env.REACT_APP_VERSION}</span>
            {' · '}
            <span>Powered by madeAPI</span>
          </div>
        )}
      </Container>
    </Segment>
  );
};

export default Footer;
