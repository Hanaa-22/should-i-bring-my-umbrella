'use client';
import { useRouter } from 'next/navigation';
import UndertaleButton from '@/components/ui/UndertaleButton';

export default function NotFound() {
  const router = useRouter();

  return (
    <div 
      className="min-h-screen bg-no-repeat flex flex-col items-center justify-center p-4"
      style={{ 
        backgroundImage: "url('/images/backgrounds/404.jpg')",
        backgroundPosition: 'center',
        backgroundSize: 'contain'
      }}
    >
      <div 
        className="absolute inset-0"
        style={{ 
          backgroundImage: "url('/images/backgrounds/menu.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.5
        }}
      />
      
      <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 z-10">
        <UndertaleButton 
          variant="blue" 
          onClick={() => router.push('/')}
          style={{ padding: '1rem 3rem', fontSize: '1.5rem' }}
        >
          -HOME-
        </UndertaleButton>
      </div>
    </div>
  );
}