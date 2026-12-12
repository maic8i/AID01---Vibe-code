import React from 'react';
import { createRoot } from 'react-dom/client';
import { ConfigProvider, App as AntApp } from 'antd';
import viVN from 'antd/locale/vi_VN';
import App from './App.jsx';
import './mobbin.css';

// Bản tham khảo Mobbin: nền xám nhạt + thẻ trắng bo 24 (Rocket Money), nút chính đen dạng pill (Rocket Money add-budget:3),
// số lớn ở giữa (Copilot category-detail:2). Font Inter thay Roboto.
const theme = {
  token: {
    colorPrimary: '#111111', colorError: '#D4380D', colorSuccess: '#389E0D', colorWarning: '#D46B08',
    colorText: '#111111', colorTextSecondary: '#6B7280', colorBorder: '#E5E7EB', colorBgLayout: '#F2F2F2',
    fontFamily: 'Inter, system-ui, sans-serif', fontSize: 15, borderRadius: 14,
  },
  components: {
    Button: { controlHeightLG: 52, fontWeight: 600, primaryShadow: 'none', defaultShadow: 'none' },
    Input: { controlHeight: 48, paddingInline: 16 },
    Segmented: { itemSelectedBg: '#fff', trackBg: '#ECECEC', controlHeight: 36 },
  },
};

createRoot(document.getElementById('root')).render(
  <ConfigProvider theme={theme} locale={viVN}>
    <AntApp message={{ top: 64, getContainer: () => document.querySelector('.phone') || document.body }}><App /></AntApp>
  </ConfigProvider>,
);
