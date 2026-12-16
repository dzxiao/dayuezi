import './globals.css';

export const metadata = {
  title: 'DAYUEZI',
  description: '谁说现在是冬天呢？当你在我身旁时，我感受到百花齐放，鸟唱蝉鸣。/夏洛特·勃朗特《简·爱》',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#232323',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
