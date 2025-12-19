import localFont from 'next/font/local'

export const determinationFont = localFont({
  src: [
    {
      path: '../public/fonts/determination-regular-webfont.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/determination-regular-webfont.woff', 
      weight: '400',
      style: 'normal',
    },
  ],
  variable: '--font-undertale',
  display: 'swap',
})