'use client';

import { useState } from 'react';
import { Input, Button } from 'antd';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/store/useAppStore';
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
    const { addMessage, isLoading, setLoading, activeSessionId } = useAppStore();

    const handleSend = async () => {
        if (!input.trim() || isLoading || !activeSessionId) return;

        const userMessage = input.trim();
        setInput('');

        // Lock response to the session it was initiated in
        const originatingSessionId = activeSessionId;

        // Add user message (bound to originating session)
        addMessage({
            role: 'user',
            content: userMessage,
            sessionId: originatingSessionId,
        });

        setLoading(true);

        // Simulate AI response with delay
        setTimeout(() => {
            addMessage({
                role: 'assistant',
                content: t('chat.aiResponse'),
                sessionId: originatingSessionId,
            });
            setLoading(false);
        }, 1000);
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
