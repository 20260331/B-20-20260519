'use client';

import { useState } from 'react';
import { Input, Button } from 'antd';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/store/useAppStore';
import { API_BASE_URL } from '@/lib/api';
import { Send, Loader2 } from 'lucide-react';

const Container = styled.div`
  padding: 16px 24px 24px;
  border-top: 1px solid #303030;
  background: #1a1a1a;
`;

const InputWrapper = styled.div`
  display: flex;
  gap: 12px;
  align-items: flex-end;
`;

const StyledTextArea = styled(Input.TextArea)`
  flex: 1;
  background: #262626 !important;
  border: 1px solid #303030 !important;
  border-radius: 12px !important;
  color: #ffffff !important;
  font-size: 14px;
  resize: none !important;

  &::placeholder {
    color: #595959 !important;
  }

  &:hover, &:focus {
    border-color: #1668dc !important;
    box-shadow: none !important;
  }
`;

const SendButton = styled(Button)`
  height: 44px !important;
  width: 44px !important;
  min-width: 44px !important;
  border-radius: 12px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  background: linear-gradient(135deg, #1668dc 0%, #722ed1 100%) !important;
  border: none !important;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export default function InputArea() {
    const { t } = useTranslation();
    const [input, setInput] = useState('');
    const { addMessage, isLoading, setLoading, activeSessionId, language, addSession, setActiveSessionId, updateSession } = useAppStore();

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        const requestSessionId = activeSessionId;
        setInput('');

        addMessage({
            role: 'user',
            content: userMessage,
        });

        setLoading(true);

        try {
            const response = await fetch(`${API_BASE_URL}/api/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: userMessage,
                    language,
                    sessionId: requestSessionId,
                }),
            });

            const data = await response.json();

            if (!requestSessionId && data.sessionId) {
                const newSession = {
                    id: data.sessionId,
                    title: userMessage.substring(0, 20) || t('common.newChat'),
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                };
                addSession(newSession);
                if (activeSessionId === requestSessionId) {
                    setActiveSessionId(data.sessionId);
                }
            } else if (data.sessionId) {
                updateSession(data.sessionId, { updatedAt: new Date().toISOString() });
            }

            if (activeSessionId === (requestSessionId || data.sessionId)) {
                addMessage({
                    role: 'assistant',
                    content: data.content,
                });
            }
        } catch (error) {
            console.error('Failed to send message:', error);
            if (activeSessionId === requestSessionId) {
                addMessage({
                    role: 'assistant',
                    content: t('chat.aiResponse'),
                });
            }
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <Container>
            <InputWrapper>
                <StyledTextArea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder={t('common.typing')}
                    autoSize={{ minRows: 1, maxRows: 4 }}
                    disabled={isLoading}
                />
                <SendButton
                    type="primary"
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                >
                    {isLoading ? (
                        <Loader2 size={20} className="animate-spin" />
                    ) : (
                        <Send size={20} />
                    )}
                </SendButton>
            </InputWrapper>
        </Container>
    );
}
