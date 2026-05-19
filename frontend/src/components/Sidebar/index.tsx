'use client';

import { useState, useEffect } from 'react';
import { Layout, Menu, Button, Input } from 'antd';
import { useTranslation } from 'react-i18next';
import {
    Compass,
    FolderClosed,
    MessageSquare,
    Palette,
    BookOpen,
    Settings,
    Plus,
    Trash2,
    Edit2,
    Check,
    X,
    MessageCircle,
} from 'lucide-react';
import styled from 'styled-components';
import { useAppStore } from '@/store/useAppStore';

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
  display: flex !important;
  flex-direction: column !important;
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

const SessionSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  border-top: 1px solid #303030;
  overflow: hidden;
  min-height: 0;
`;

const SessionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px 8px;

  .title {
    color: #8c8c8c;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const NewSessionButton = styled(Button)`
  border: none !important;
  background: transparent !important;
  color: #8c8c8c !important;
  padding: 4px 8px !important;
  height: 24px !important;
  min-height: 24px !important;
  display: flex !important;
  align-items: center !important;
  gap: 4px;
  font-size: 12px;

  &:hover {
    color: #ffffff !important;
    background: #262626 !important;
  }
`;

const SessionList = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0 8px 12px;
  display: flex;
  flex-direction: column;
  gap: 2px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: #303030;
    border-radius: 2px;
  }
`;

const SessionItem = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  background: ${(props) => (props.$active ? '#262626' : 'transparent')};
  color: ${(props) => (props.$active ? '#ffffff' : '#8c8c8c')};
  transition: background 0.15s;

  &:hover {
    background: #262626;
    color: #ffffff;
  }

  .session-icon {
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    color: inherit;
  }

  .session-title {
    flex: 1;
    font-size: 13px;
    font-weight: 400;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .session-actions {
    display: none;
    gap: 4px;
    flex-shrink: 0;
  }

  &:hover .session-actions {
    display: flex;
  }
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 4px;
  background: transparent;
  border: none;
  color: #8c8c8c;
  cursor: pointer;
  padding: 0;

  &:hover {
    background: #303030;
    color: #ffffff;
  }
`;

const RenameInput = styled(Input)`
  flex: 1;
  background: #262626 !important;
  border: 1px solid #1668dc !important;
  border-radius: 4px !important;
  color: #ffffff !important;
  font-size: 13px !important;
  padding: 2px 8px !important;
  height: 26px !important;

  &:focus {
    box-shadow: none !important;
  }
`;

const BottomSection = styled.div`
  flex-shrink: 0;
  border-top: 1px solid #303030;
`;

export default function Sidebar() {
    const { t } = useTranslation();
    const {
        activeMenuItem,
        setActiveMenuItem,
        sessions,
        activeSessionId,
        createSession,
        switchSession,
        deleteSession,
        renameSession,
        setActiveSessionId,
        fetchSessions,
    } = useAppStore();

    const [editingId, setEditingId] = useState<string | null>(null);
    const [editingTitle, setEditingTitle] = useState('');

    useEffect(() => {
        fetchSessions();
    }, []);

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

    const handleNewSession = () => {
        createSession();
    };

    const handleDeleteSession = (e: React.MouseEvent, sessionId: string) => {
        e.stopPropagation();
        deleteSession(sessionId);
    };

    const handleStartRename = (e: React.MouseEvent, sessionId: string, currentTitle: string) => {
        e.stopPropagation();
        setEditingId(sessionId);
        setEditingTitle(currentTitle);
    };

    const handleConfirmRename = () => {
        if (editingId && editingTitle.trim()) {
            renameSession(editingId, editingTitle.trim());
        }
        setEditingId(null);
        setEditingTitle('');
    };

    const handleCancelRename = () => {
        setEditingId(null);
        setEditingTitle('');
    };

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
            <SessionSection>
                <SessionHeader>
                    <span className="title">{t('sidebar.sessions')}</span>
                    <NewSessionButton
                        type="text"
                        icon={<Plus size={14} />}
                        onClick={handleNewSession}
                    >
                        {t('sidebar.newSession')}
                    </NewSessionButton>
                </SessionHeader>
                <SessionList>
                    {sessions.length === 0 && (
                        <div style={{ padding: '16px 12px', color: '#595959', fontSize: 12, textAlign: 'center' }}>
                            {t('sidebar.noSessions')}
                        </div>
                    )}
                    {sessions.map((session) => (
                        <SessionItem
                            key={session.id}
                            $active={activeSessionId === session.id}
                            onClick={() => switchSession(session.id)}
                        >
                            <span className="session-icon">
                                <MessageCircle size={14} />
                            </span>
                            {editingId === session.id ? (
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
                                    <RenameInput
                                        autoFocus
                                        value={editingTitle}
                                        onChange={(e) => setEditingTitle(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') handleConfirmRename();
                                            if (e.key === 'Escape') handleCancelRename();
                                        }}
                                    />
                                    <ActionButton onClick={(e) => { e.stopPropagation(); handleConfirmRename(); }}>
                                        <Check size={14} />
                                    </ActionButton>
                                    <ActionButton onClick={(e) => { e.stopPropagation(); handleCancelRename(); }}>
                                        <X size={14} />
                                    </ActionButton>
                                </div>
                            ) : (
                                <span className="session-title">{session.title}</span>
                            )}
                            {editingId !== session.id && (
                                <div className="session-actions">
                                    <ActionButton onClick={(e) => handleStartRename(e, session.id, session.title)}>
                                        <Edit2 size={14} />
                                    </ActionButton>
                                    <ActionButton onClick={(e) => handleDeleteSession(e, session.id)}>
                                        <Trash2 size={14} />
                                    </ActionButton>
                                </div>
                            )}
                        </SessionItem>
                    ))}
                </SessionList>
            </SessionSection>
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
                    onClick={({ key }) => {
                        if (key === 'settings') {
                            setActiveSessionId(null);
                        }
                    }}
                />
            </BottomSection>
        </StyledSider>
    );
}
