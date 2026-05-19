'use client';

import { Layout, Menu } from 'antd';
import { useTranslation } from 'react-i18next';
import {
    Compass,
    FolderClosed,
    MessageSquare,
    Palette,
    BookOpen,
    Settings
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

const BottomSection = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 12px 8px;
  border-top: 1px solid #303030;
`;

export default function Sidebar() {
    const { t } = useTranslation();
    const { activeMenuItem, setActiveMenuItem } = useAppStore();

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
