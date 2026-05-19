'use client';

import { Layout } from 'antd';
import Sidebar from '@/components/Sidebar';
import ChatArea from '@/components/ChatArea';
import styled from 'styled-components';

const StyledLayout = styled(Layout)`
  min-height: 100vh;
  background: #0f0f0f;
`;

const MainContent = styled(Layout)`
  background: #0f0f0f;
  margin-left: 260px;
`;

export default function Home() {
    return (
        <StyledLayout>
            <Sidebar />
            <MainContent>
                <ChatArea />
            </MainContent>
        </StyledLayout>
    );
}
