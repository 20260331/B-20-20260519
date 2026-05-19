'use client';

import { Layout } from 'antd';
import styled from 'styled-components';
import MessageList from './MessageList';
import InputArea from './InputArea';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/store/useAppStore';
import { MessageSquare } from 'lucide-react';

const { Content } = Layout;

const StyledContent = styled(Content)`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #0f0f0f;
  padding: 0;
`;

const Header = styled.div`
  height: 64px;
  display: flex;
  align-items: center;
  padding: 0 24px;
  border-bottom: 1px solid #303030;
  background: #1a1a1a;

  h2 {
    color: #ffffff;
    font-size: 16px;
    font-weight: 500;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }
`;

const ChatContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const WelcomeContainer = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px;
  color: #8c8c8c;

  .welcome-icon {
    width: 64px;
    height: 64px;
    border-radius: 16px;
    background: linear-gradient(135deg, #1668dc 0%, #722ed1 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
  }

  h3 {
    color: #ffffff;
    font-size: 24px;
    font-weight: 600;
    margin: 0 0 8px 0;
  }

  p {
    font-size: 14px;
    margin: 0;
  }
`;

export default function ChatArea() {
    const { t } = useTranslation();
    const { activeMenuItem, activeSessionId, sessions, messagesMap } = useAppStore();

    const activeSession = sessions.find((s) => s.id === activeSessionId);
    const messages = activeSessionId ? messagesMap[activeSessionId] || [] : [];

    const renderContent = () => {
        if (activeMenuItem !== 'chat') {
            return (
                <WelcomeContainer>
                    <div className="welcome-icon">
                        <MessageSquare size={32} color="#ffffff" />
                    </div>
                    <h3>{t('chat.welcome')}</h3>
                    <p>请从左侧菜单选择「对话」开始聊天</p>
                </WelcomeContainer>
            );
        }

        if (!activeSessionId) {
            return (
                <WelcomeContainer>
                    <div className="welcome-icon">
                        <MessageSquare size={32} color="#ffffff" />
                    </div>
                    <h3>{t('chat.welcome')}</h3>
                    <p>{t('session.noSession')}</p>
                </WelcomeContainer>
            );
        }

        if (messages.length === 0) {
            return (
                <WelcomeContainer>
                    <div className="welcome-icon">
                        <MessageSquare size={32} color="#ffffff" />
                    </div>
                    <h3>{t('chat.welcome')}</h3>
                    <p>{t('chat.welcomeDesc')}</p>
                </WelcomeContainer>
            );
        }

        return <MessageList />;
    };

    return (
        <StyledContent>
            <Header>
                <h2>
                    <MessageSquare size={20} />
                    {activeMenuItem === 'chat' && activeSession
                        ? activeSession.title
                        : t('common.appName')}
                </h2>
            </Header>
            <ChatContainer>
                {renderContent()}
                {activeMenuItem === 'chat' && activeSessionId && <InputArea />}
            </ChatContainer>
        </StyledContent>
    );
}
