import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';
import { FacebookIcon, YouTubeIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className='bg-primary-dark text-white/90'>
      <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-12 gap-12'>
          <div className='md:col-span-4'>
            <div className='flex items-center gap-3 mb-5'>
              <Image
                src='/beatitudes.png'
                alt='Catholic Church of the Beatitudes'
                width={44}
                height={44}
                className='h-11 w-11 object-contain brightness-0 invert'
              />
              <div>
                <span className='font-display text-lg font-bold text-white leading-tight'>
                  Catholic Church of the Beatitudes
                </span>
                <span className='block text-xs text-accent-light tracking-widest uppercase'>
                  Zwavelpoort
                </span>
              </div>
            </div>
            <p className='text-white/60 text-sm leading-relaxed max-w-xs'>
              A welcoming community of faith in Zwavelpoort, Pretoria. Come as
              you are — leave transformed.
            </p>
          </div>

          <div className='md:col-span-2'>
            <h3 className='font-display font-semibold text-accent-light mb-5 text-sm tracking-wide uppercase'>
              Explore
            </h3>
            <ul className='space-y-2.5 text-sm'>
              {[
                { name: 'About Us', href: '/about' },
                { name: 'Mass Times', href: '/mass-times' },
                { name: 'Events', href: '/events' },
                { name: 'Newsletter', href: '/newsletter' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className='text-white/60 hover:text-white transition-colors'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className='md:col-span-3'>
            <h3 className='font-display font-semibold text-accent-light mb-5 text-sm tracking-wide uppercase'>
              Find Us
            </h3>
            <ul className='space-y-3.5 text-sm text-white/60'>
              <li className='flex items-start gap-2.5'>
                <MapPin className='h-4 w-4 mt-0.5 shrink-0 text-accent' />
                <span>
                  Zwavelpoort, Pretoria,
                  <br />
                  South Africa
                </span>
              </li>
              <li className='flex items-center gap-2.5'>
                <Phone className='h-4 w-4 shrink-0 text-accent' />
                <span>012 809 1888</span>
              </li>
              <li className='flex items-center gap-2.5'>
                <Mail className='h-4 w-4 shrink-0 text-accent' />
                <span>info@beatitudes.org.za</span>
              </li>
            </ul>
          </div>

          <div className='md:col-span-3'>
            <h3 className='font-display font-semibold text-accent-light mb-5 text-sm tracking-wide uppercase'>
              Connect
            </h3>
            <div className='flex flex-col gap-3'>
              <a
                href='https://www.facebook.com/beatitudesZWP/'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2.5 text-white/60 hover:text-white transition-colors text-sm'
                aria-label='Facebook'
              >
                <FacebookIcon className='h-5 w-5' />
                <span>Facebook</span>
              </a>
              <a
                href='https://www.youtube.com/@catholicchurchofthebeatitu3407'
                target='_blank'
                rel='noopener noreferrer'
                className='inline-flex items-center gap-2.5 text-white/60 hover:text-white transition-colors text-sm'
                aria-label='YouTube'
              >
                <YouTubeIcon className='h-5 w-5' />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>

        <div className='mt-14 pt-6 border-t border-white/10 text-center text-sm text-white/40'>
          <p>
            &copy; {new Date().getFullYear()} Catholic Church of the Beatitudes,
            Zwavelpoort.
          </p>
        </div>
      </div>
    </footer>
  );
}
