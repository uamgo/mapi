import React, { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, Grid, Header, Button } from 'semantic-ui-react';
import { API, showError, showNotice, timestamp2string } from '../../helpers';
import { StatusContext } from '../../context/Status';
import { marked } from 'marked';
import { UserContext } from '../../context/User';
import { Link } from 'react-router-dom';

const Home = () => {
  const { t } = useTranslation();
  const [statusState] = useContext(StatusContext);
  const [homePageContentLoaded, setHomePageContentLoaded] = useState(false);
  const [homePageContent, setHomePageContent] = useState('');
  const [userState] = useContext(UserContext);

  const displayNotice = async () => {
    const res = await API.get('/api/notice');
    const { success, message, data } = res.data;
    if (success) {
      let oldNotice = localStorage.getItem('notice');
      if (data !== oldNotice && data !== '') {
        const htmlNotice = marked(data);
        showNotice(htmlNotice, true);
        localStorage.setItem('notice', data);
      }
    } else {
      showError(message);
    }
  };

  const displayHomePageContent = async () => {
    setHomePageContent(localStorage.getItem('home_page_content') || '');
    const res = await API.get('/api/home_page_content');
    const { success, message, data } = res.data;
    if (success) {
      let content = data;
      if (!data.startsWith('https://')) {
        content = marked.parse(data);
      }
      setHomePageContent(content);
      localStorage.setItem('home_page_content', content);
    } else {
      showError(message);
      setHomePageContent(t('home.loading_failed'));
    }
    setHomePageContentLoaded(true);
  };

  const getStartTimeString = () => {
    const timestamp = statusState?.status?.start_time;
    return timestamp2string(timestamp);
  };

  useEffect(() => {
    displayNotice().then();
    displayHomePageContent().then();
  }, []);

  return (
    <>
      {homePageContentLoaded && homePageContent === '' ? (
        <div className='dashboard-container'>
          <div className='made-hero'>
            <h1 className='made-hero-title'>{t('home.welcome.title')}</h1>
            <p className='made-hero-subtitle'>{t('home.welcome.description')}</p>
            {!userState.user && (
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Button as={Link} to='/login' className='made-btn-primary' size='large'>
                  {t('header.login')}
                </Button>
                <Button as={Link} to='/register' size='large'>
                  {t('header.register')}
                </Button>
              </div>
            )}
          </div>

          <Card fluid className='chart-card'>
            <Card.Content>
              <Card.Header className='header'>
                {t('home.system_status.title')}
              </Card.Header>
              <Grid columns={2} stackable>
                <Grid.Column>
                  <Card fluid className='chart-card'>
                    <Card.Content>
                      <Card.Header>
                        <Header as='h3'>
                          {t('home.system_status.info.title')}
                        </Header>
                      </Card.Header>
                      <div className='made-stat-grid' style={{ gridTemplateColumns: '1fr' }}>
                        <div className='made-stat-item'>
                          <i className='info circle icon'></i>
                          <span className='label'>{t('home.system_status.info.name')}</span>
                          <span>{statusState?.status?.system_name}</span>
                        </div>
                        <div className='made-stat-item'>
                          <i className='code branch icon'></i>
                          <span className='label'>{t('home.system_status.info.version')}</span>
                          <span>{statusState?.status?.version || 'unknown'}</span>
                        </div>
                        <div className='made-stat-item'>
                          <i className='clock outline icon'></i>
                          <span className='label'>{t('home.system_status.info.start_time')}</span>
                          <span>{getStartTimeString()}</span>
                        </div>
                      </div>
                    </Card.Content>
                  </Card>
                </Grid.Column>

                <Grid.Column>
                  <Card fluid className='chart-card'>
                    <Card.Content>
                      <Card.Header>
                        <Header as='h3'>
                          {t('home.system_status.config.title')}
                        </Header>
                      </Card.Header>
                      <div className='made-stat-grid' style={{ gridTemplateColumns: '1fr' }}>
                        <div className='made-stat-item'>
                          <i className='envelope icon'></i>
                          <span className='label'>{t('home.system_status.config.email_verify')}</span>
                          <span className={statusState?.status?.email_verification ? 'made-status-enabled' : 'made-status-disabled'}>
                            {statusState?.status?.email_verification
                              ? t('home.system_status.config.enabled')
                              : t('home.system_status.config.disabled')}
                          </span>
                        </div>
                        <div className='made-stat-item'>
                          <i className='github icon'></i>
                          <span className='label'>{t('home.system_status.config.github_oauth')}</span>
                          <span className={statusState?.status?.github_oauth ? 'made-status-enabled' : 'made-status-disabled'}>
                            {statusState?.status?.github_oauth
                              ? t('home.system_status.config.enabled')
                              : t('home.system_status.config.disabled')}
                          </span>
                        </div>
                        <div className='made-stat-item'>
                          <i className='wechat icon'></i>
                          <span className='label'>{t('home.system_status.config.wechat_login')}</span>
                          <span className={statusState?.status?.wechat_login ? 'made-status-enabled' : 'made-status-disabled'}>
                            {statusState?.status?.wechat_login
                              ? t('home.system_status.config.enabled')
                              : t('home.system_status.config.disabled')}
                          </span>
                        </div>
                        <div className='made-stat-item'>
                          <i className='shield alternate icon'></i>
                          <span className='label'>{t('home.system_status.config.turnstile')}</span>
                          <span className={statusState?.status?.turnstile_check ? 'made-status-enabled' : 'made-status-disabled'}>
                            {statusState?.status?.turnstile_check
                              ? t('home.system_status.config.enabled')
                              : t('home.system_status.config.disabled')}
                          </span>
                        </div>
                      </div>
                    </Card.Content>
                  </Card>
                </Grid.Column>
              </Grid>
            </Card.Content>
          </Card>
        </div>
      ) : (
        <>
          {homePageContent.startsWith('https://') ? (
            <iframe
              src={homePageContent}
              style={{ width: '100%', height: '100vh', border: 'none' }}
              title='home'
            />
          ) : (
            <div
              style={{ fontSize: 'larger' }}
              dangerouslySetInnerHTML={{ __html: homePageContent }}
            ></div>
          )}
        </>
      )}
    </>
  );
};

export default Home;
