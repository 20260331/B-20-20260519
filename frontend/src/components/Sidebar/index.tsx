'use client';

import { Layout, Menu, Button, Popconfirm } from 'antd';
import { useTranslation } from 'react-i18next';
import {
    Compass,
    FolderClosed,
    MessageSquare,
    Palette,
    BookOpen,
    Settings,
    Plus,
    Trash2
} from 'lucide-react';
import styled from 'styled-components';
import { useAppStore, Session } from '@/store/useAppStore';
import { API_BASE_URL } from '@/lib/api';
import { useEffect, useState } from 'react';

const { Sider } = Layout;

const StyledSider = styled(Sider)`
  position: fixed !important;
  left: 0;
  top: 0;
  bottom: 0;
  height: 100vh;
  background: #1a1a1a !important;
  border-right: 1px solid #303030;
  z-index: 100;
  display: flex;
  flex-direction: column;
`;

const Logo = styled.div`
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-bottom: 1px solid #303030;
  flex-shrink: 0;

  h1 {
    color: #ffffff;
    font-size: 18px;
    font-weight: 600;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const StyledMenu = styled(Menu)`
  border: none !important;
  padding: 12px 8px;
  flex-shrink: 0;

  .ant-menu-item {
    height: 44px !important;
    line-height: 44px !important;
    margin: 4px 0 !important;
    padding: 0 16px !important;
    border-radius: 8px !important;
    display: flex;
    align-items: center;
    gap: 12px;
    color: #8c8c8c !important;

    &:hover {
      background: #262626 !important;
      color: #ffffff !important;
    }

    &.ant-menu-item-selected {
      background: #262626 !important;
      color: #ffffff !important;
    }
  }
`;

const IconWrapper = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
`;

const SessionsSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-top: 1px solid #303030;
  padding: 12px 8px;
`;

const SessionsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px 8px;

  h3 {
    color: #8c8c8c;
    font-size: 12px;
    font-weight: 500;
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const NewChatButton = styled(Button)`
  width: 100%;
  margin-bottom: 8px;
  height: 36px;
  border-radius: 8px;
  background: linear-gradient(135deg, #1668dc 0%, #722ed1 100%);
  border: none;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover {
    opacity: 0.9;
    background: linear-gradient(135deg, #1668dc 0%, #722ed1 100%) !important;
    color: #ffffff !important;
  }
`;

const SessionsList = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const SessionItem = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  background: ${props => props.$active ? '#262626' : 'transparent'};

  &:hover {
    background: #262626;
  }

  .session-title {
    flex: 1;
    color: ${props => props.$active ? '#ffffff' : '#bfbfbf'};
    font-size: 13px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-right: 8px;
  }

  .delete-btn {
    opacity: 0;
    transition: opacity 0.2s;
    color: #8c8c8c;
    padding: 4px;
    border-radius: 4px;

    &:hover {
      background: #303030;
      color: #ff4d4f;
    }
  }

  &:hover .delete-btn {
    opacity: 1;
  }
`;

const EmptySessions = styled.div`
  padding: 16px 8px;
  text-align: center;
  color: #595959;
  font-size: 12px;
`;

const BottomSection = styled.div`
  flex-shrink: 0;
  padding: 12px 8px;
  border-top: 1px solid #303030;
`;

export default function Sidebar() {
    const { t } = useTranslation();
    const {
        activeMenuItem,
        setActiveMenuItem,
        sessions,
        activeSessionId,
        setActiveSessionId,
        setSessions,
        deleteSession,
        addSession,
        setMessages,
        setSessionsLoading,
        isSessionsLoading,
        clearMessages
    } = useAppStore();

    const [hoveredSessionId, setHoveredSessionId] = useState<string | null>(null);

    useEffect(() => {
        fetchSessions();
    }, []);

    const fetchSessions = async () => {
        setSessionsLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/chat/sessions`);
            const data = await response.json();
            setSessions(data);
        } catch (error) {
            console.error('Failed to fetch sessions:', error);
        } finally {
            setSessionsLoading(false);
        }
    };

    const handleNewChat = async () => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/chat/sessions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title: t('common.newChat') }),
            });
            const newSession = await response.json();
            addSession(newSession);
            setActiveSessionId(newSession.id);
            setMessages([]);
            setActiveMenuItem('chat');
        } catch (error) {
            console.error('Failed to create session:', error);
        }
    };

    const handleSelectSession = async (session: Session) => {
        setActiveSessionId(session.id);
        setActiveMenuItem('chat');
        try {
            const response = await fetch(`${API_BASE_URL}/api/chat/sessions/${session.id}/messages`);
            const data = await response.json();
            const formattedMessages = data.messages.map((msg: any) => ({
                ...msg,
                timestamp: new Date(msg.timestamp),
            }));
            setMessages(formattedMessages);
        } catch (error) {
            console.error('Failed to fetch messages:', error);
            setMessages([]);
        }
    };

    const handleDeleteSession = async (sessionId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await fetch(`${API_BASE_URL}/api/chat/sessions/${sessionId}`, {
                method: 'DELETE',
            });
            deleteSession(sessionId);
            if (activeSessionId === sessionId) {
                clearMessages();
            }
        } catch (error) {
            console.error('Failed to delete session:', error);
        }
    };

    const menuItems = [
        {
            key: 'explore',
            icon: <IconWrapper><Compass size={18} /></IconWrapper>,
            label: t('sidebar.explore'),
        },
        {
            key: 'files',
            icon: <IconWrapper><FolderClosed size={18} /></IconWrapper>,
            label: t('sidebar.files'),
        },
        {
            key: 'chat',
            icon: <IconWrapper><MessageSquare size={18} /></IconWrapper>,
            label: t('sidebar.chat'),
        },
        {
            key: 'theme',
            icon: <IconWrapper><Palette size={18} /></IconWrapper>,
            label: t('sidebar.theme'),
        },
        {
            key: 'docs',
            icon: <IconWrapper><BookOpen size={18} /></IconWrapper>,
            label: t('sidebar.docs'),
        },
    ];

    return (
        <StyledSider width={260} theme="dark">
            <Logo>
                <h1>{t('common.appName')}</h1>
            </Logo>
            <StyledMenu
                mode="inline"
                selectedKeys={[activeMenuItem]}
                items={menuItems}
                onClick={({ key }) => setActiveMenuItem(key)}
            />
            <SessionsSection>
                <SessionsHeader>
                    <h3>{t('sidebar.sessions')}</h3>
                </SessionsHeader>
                <NewChatButton onClick={handleNewChat} loading={isSessionsLoading}>
                    <Plus size={16} />
                    {t('common.newChat')}
                </NewChatButton>
                <SessionsList>
                    {sessions.length === 0 ? (
                        <EmptySessions>
                            {t('sidebar.noSessions')}
                        </EmptySessions>
                    ) : (
                        sessions.map((session) => (
                            <SessionItem
                                key={session.id}
                                $active={activeSessionId === session.id}
                                onClick={() => handleSelectSession(session)}
                                onMouseEnter={() => setHoveredSessionId(session.id)}
                                onMouseLeave={() => setHoveredSessionId(null)}
                            >
                                <span className="session-title">
                                    {session.title}
                                </span>
                                {hoveredSessionId === session.id && (
                                    <Popconfirm
                                        title={t('common.confirmDelete')}
                                        description={t('common.deleteConfirmMsg')}
                                        okText={t('common.ok')}
                                        cancelText={t('common.cancel')}
                                        onConfirm={(e) => handleDeleteSession(session.id, e as React.MouseEvent)}
                                    >
                                        <span className="delete-btn" onClick={(e) => e.stopPropagation()}>
                                            <Trash2 size={14} />
                                        </span>
                                    </Popconfirm>
                                )}
                            </SessionItem>
                        ))
                    )}
                </SessionsList>
            </SessionsSection>
            <BottomSection>
                <StyledMenu
                    mode="inline"
                    selectable={false}
                    items={[
                        {
                            key: 'settings',
                            icon: <IconWrapper><Settings size={18} /></IconWrapper>,
                            label: '设置',
                        },
                    ]}
                />
            </BottomSection>
        </StyledSider>
    );
}
