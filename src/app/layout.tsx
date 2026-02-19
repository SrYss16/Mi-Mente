import type { Metadata } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import { GameProvider } from '@/context/GameContext';

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800', '900'],
  variable: '--font-nunito',
});

export const metadata: Metadata = {
  title: 'MindBridge AI | Tu viaje de bienestar',
  description: 'La inteligencia que te siente, al estilo Duolingo.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${nunito.variable} font-sans bg-white text-menta-text selection:bg-menta-blueLight`}>
        <GameProvider>
          {children}
        </GameProvider>
      </body>
    </html>
  );
}
