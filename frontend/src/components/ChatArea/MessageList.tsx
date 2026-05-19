'use client';

import styled from 'styled-components';
import { useAppStore, Message } from '@/store/useAppStore';
import { User, Bot } from 'lucide-react';
import { useEffect, useRef } from 'react';

const Container = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const MessageItem = styled.div<{ $role: 'user' | 'assistant' }>`
  display: flex;
  gap: 12px;
  align-items: flex-start;
  ${props => props.$role === 'user' ? 'flex-direction: row-reverse;' : ''}
`;

const Avatar = styled.div<{ $role: 'user' | 'assistant' }>`
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: ${props => props.$role === 'user'
        ? 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)'
        : 'linear-gradient(135deg, #1668dc 0%, #722ed1 100%)'};
`;

const MessageBubble = styled.div<{ $role: 'user' | 'assistant' }>`
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  background: ${props => props.$role === 'user' ? '#262626' : '#1a1a1a'};
  border: 1px solid #303030;

  p {
    margin: 0;
    color: #ffffff;
    font-size: 14px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
  }

  .timestamp {
    font-size: 12px;
    color: #595959;
    margin-top: 8px;
  }
`;

export default function MessageList() {
    const { activeSessionId, messagesMap } = useAppStore();
    const messages = activeSessionId ? messagesMap[activeSessionId] || [] : [];
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [messages]);

    return (
        <Container ref={containerRef}>
            {messages.map((message: Message) => (
                <MessageItem key={message.id} $role={message.role}>
                    <Avatar $role={message.role}>
                        {message.role === 'user' ? (
                            <User size={18} color="#ffffff" />
                        ) : (
                            <Bot size={18} color="#ffffff" />
                        )}
                    </Avatar>
                    <MessageBubble $role={message.role}>
                        <p>{message.content}</p>
                        <div className="timestamp">
                            {message.timestamp.toLocaleTimeString()}
                        </div>
                    </MessageBubble>
                </MessageItem>
            ))}
        </Container>
    );
}
