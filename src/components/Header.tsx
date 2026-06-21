'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FacebookIcon, YouTubeIcon } from './SocialIcons';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Mass Times', href: '/mass-times' },
  { name: 'Events', href: '/events' },
  { name: 'Newsletter', href: '/newsletter' },
  { name: 'Videos', href: '/videos' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className='sticky top-0 z-50 bg-(--white) shadow-sm'>
      <nav className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
        <div className='flex h-16 items-center justify-between'>
          <Link href='/' className='flex items-center gap-3 group'>
            <Image
              src='/beatitudes.png'
              alt='Catholic Church of the Beatitudes'
              width={48}
              height={48}
              className='h-10 w-10 object-contain'
              priority
            />
            <div className='hidden sm:block'>
              <span className='font-display text-base font-bold text-primary-dark leading-tight tracking-tight'>
                Catholic Church of the Beatitudes
              </span>
              <span className='block text-[10px] font-sans text-accent-dark tracking-[0.2em] uppercase'>
                Zwavelpoort
              </span>
            </div>
          </Link>

          <div className='hidden lg:flex items-center gap-0.5'>
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className='relative px-3 py-2 text-sm font-medium text-text-main hover:text-primary-dark transition-colors after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:bg-accent after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left'
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className='hidden lg:flex items-center gap-4'>
            <a
              href='https://www.facebook.com/beatitudesZWP/'
              target='_blank'
              rel='noopener noreferrer'
              className='text-text-light hover:text-primary transition-colors'
              aria-label='Facebook'
            >
              <FacebookIcon className='h-5 w-5' />
            </a>
            <a
              href='https://www.youtube.com/@catholicchurchofthebeatitu3407'
              target='_blank'
              rel='noopener noreferrer'
              className='text-text-light hover:text-primary transition-colors'
              aria-label='YouTube'
            >
              <YouTubeIcon className='h-5 w-5' />
            </a>
          </div>

          <button
            type='button'
            className='lg:hidden relative z-10 text-text-main p-2 -mr-2'
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label='Toggle navigation menu'
          >
            {mobileMenuOpen ? (
              <X className='h-6 w-6' />
            ) : (
              <Menu className='h-6 w-6' />
            )}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <>
          <div
            className='fixed inset-0 top-16 bg-black/20 lg:hidden'
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden='true'
          />
          <div className='absolute left-0 right-0 top-16 lg:hidden bg-(--white) border-t border-border shadow-lg'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 py-3'>
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className='block px-3 py-2.5 text-base font-medium text-text-main hover:text-primary-dark hover:bg-warm rounded-md transition-colors'
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className='flex gap-5 px-3 pt-4 mt-3 border-t border-border'>
                <a
                  href='https://www.facebook.com/beatitudesZWP/'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-text-light hover:text-primary transition-colors'
                  aria-label='Facebook'
                >
                  <FacebookIcon className='h-5 w-5' />
                </a>
                <a
                  href='https://www.youtube.com/@catholicchurchofthebeatitu3407'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='text-text-light hover:text-primary transition-colors'
                  aria-label='YouTube'
                >
                  <YouTubeIcon className='h-5 w-5' />
                </a>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
