import './globals.css';

export const metadata = {
  title: 'bob-mcp.ntsa.uk — Bob MCP',
  description: 'Bob worker skill catalog and the FR, MRB, FIX, and UAT job wire.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
