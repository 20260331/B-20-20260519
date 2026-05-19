'use client';

import { Layout, Menu, Button, Input, Popconfirm } from 'antd';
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
    Pencil,
} from 'lucide-react';
import styled from 'styled-components';
import { useAppStore } from '@/store/useAppStore';
import { useState } from 'react';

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
  flex-direction: column;
`;

const Logo = styled.div`
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  border-bottom: 1px solid #303030;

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
  overflow-y: auto;
  padding: 8px;
  border-top: 1px solid #303030;

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    color: #8c8c8c;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const NewChatBtn = styled(Button)`
  width: 100%;
  height: 40px !important;
  border-radius: 8px !important;
  background: transparent !important;
  border: 1px dashed #303030 !important;
  color: #8c8c8c !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 6px;
  margin-bottom: 4px;

  &:hover {
    border-color: #1668dc !important;
    color: #1668dc !important;
    background: rgba(22, 104, 220, 0.08) !important;
  }
`;

const SessionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const SessionItem = styled.div<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  background: ${props => props.$active ? '#262626' : 'transparent'};
  color: ${props => props.$active ? '#ffffff' : '#8c8c8c'};
  transition: all 0.2s;
  position: relative;

  &:hover {
    background: #262626;
    color: #ffffff;

    .session-actions {
      opacity: 1;
    }
  }

  .session-title {
    flex: 1;
    font-size: 13px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 22px;
  }

  .session-actions {
    display: flex;
    gap: 2px;
    opacity: 0;
    transition: opacity 0.2s;
    flex-shrink: 0;
  }

  .session-action-btn {
    width: 22px;
    height: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 4px;
    color: #8c8c8c;
    cursor: pointer;
    border: none;
    background: none;
    padding: 0;

    &:hover {
      background: #303030;
      color: #ffffff;
    }
  }
`;

const RenameInput = styled(Input)`
  background: #262626 !important;
  border: 1px solid #1668dc !important;
  border-radius: 6px !important;
  color: #ffffff !important;
  font-size: 13px;
  padding: 2px 8px !important;
  height: 22px !important;

  .ant-input {
    color: #ffffff !important;
    font-size: 13px;
  }
`;

const BottomSection = styled.div`
  padding: 12px 8px;
  border-top: 1px solid #303030;
  flex-shrink: 0;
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
    } = useAppStore();

    const [renamingId, setRenamingId] = useState<string | null>(null);
    const [renameValue, setRenameValue] = useState('');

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

    const handleCreateSession = () => {
        createSession();
    };

    const handleStartRename = (id: string, currentTitle: string) => {
        setRenamingId(id);
        setRenameValue(currentTitle);
    };

    const handleFinishRename = () => {
        if (renamingId && renameValue.trim()) {
            renameSession(renamingId, renameValue.trim());
        }
        setRenamingId(null);
        setRenameValue('');
    };

    const handleRenameKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleFinishRename();
        } else if (e.key === 'Escape') {
            setRenamingId(null);
            setRenameValue('');
        }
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
                <div className="section-header">
                    <span>{t('session.title')}</span>
                </div>
                <NewChatBtn onClick={handleCreateSession}>
                    <Plus size={14} />
                    {t('session.newChat')}
                </NewChatBtn>
                <SessionList>
                    {sessions.map((session) => (
                        <SessionItem
                            key={session.id}
                            $active={session.id === activeSessionId}
                            onClick={() => switchSession(session.id)}
                        >
                            <MessageSquare size={14} style={{ flexShrink: 0 }} />
                            {renamingId === session.id ? (
                                <RenameInput
                                    value={renameValue}
                                    onChange={(e) => setRenameValue(e.target.value)}
                                    onBlur={handleFinishRename}
                                    onKeyDown={handleRenameKeyDown}
                                    onClick={(e) => e.stopPropagation()}
                                    autoFocus
                                    size="small"
                                />
                            ) : (
                                <span className="session-title">{session.title}</span>
                            )}
                            <div className="session-actions">
                                <button
                                    className="session-action-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleStartRename(session.id, session.title);
                                    }}
                                >
                                    <Pencil size={12} />
                                </button>
                                <Popconfirm
                                    title={t('session.deleteConfirm')}
                                    onConfirm={(e) => {
                                        e?.stopPropagation();
                                        deleteSession(session.id);
                                    }}
                                    onCancel={(e) => e?.stopPropagation()}
                                    okText={t('session.confirm')}
                                    cancelText={t('session.cancel')}
                                >
                                    <button
                                        className="session-action-btn"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </Popconfirm>
                            </div>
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
                />
            </BottomSection>
        </StyledSider>
    );
}
