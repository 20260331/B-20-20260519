'use client';

import { ReactNode } from 'react';
import { ConfigProvider, theme } from 'antd';
import StyledComponentsRegistry from '@/lib/AntdRegistry';
import { I18nProvider } from '@/i18n/provider';
import './globals.css';

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <StyledComponentsRegistry>
                    <ConfigProvider
                        theme={{
                            algorithm: theme.darkAlgorithm,
                            token: {
                                colorPrimary: '#1668dc',
                                colorBgContainer: '#1a1a1a',
                                colorBgElevated: '#262626',
                                colorBorder: '#303030',
                                colorText: '#ffffff',
                                colorTextSecondary: '#8c8c8c',
                                colorTextTertiary: '#595959',
                                borderRadius: 8,
                            },
                        }}
                    >
                        <I18nProvider>
                            {children}
                        </I18nProvider>
                    </ConfigProvider>
                </StyledComponentsRegistry>
            </body>
        </html>
    );
}
