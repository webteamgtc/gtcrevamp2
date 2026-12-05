'use client';

import dynamic from 'next/dynamic';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import Toaster from '@/components/shared/Toaster';
import { HeadingStyle } from '@/components/shared/blocks';
import { ScrollProgress } from '@/components/motion';
import { Hero } from './Hero';
import { Features } from './Features';

const Markets = dynamic(() => import('./Markets').then((m) => ({ default: m.Markets })));
const Platforms = dynamic(() => import('./Platforms').then((m) => ({ default: m.Platforms })));
const Accounts = dynamic(() => import('./Accounts').then((m) => ({ default: m.Accounts })));
const Leaders = dynamic(() => import('./Leaders').then((m) => ({ default: m.Leaders })));
const Faq = dynamic(() => import('./Faq').then((m) => ({ default: m.Faq })));
const Register = dynamic(() => import('./Register').then((m) => ({ default: m.Register })));

export default function HomePage() {
  return (
    <div className="dark overflow-x-clip bg-ink text-white">
      <ScrollProgress />
      <HeadingStyle.Provider value="index">
        <Header theme="dark" />
        <main>
          <Hero />
          <Features />
          <Markets />
          {/* <Stats /> */}
          <Platforms />
          <Accounts />
          <Leaders />
          <Faq />
          <Register />
        </main>
        <Footer theme="dark" />
        <Toaster />
      </HeadingStyle.Provider>
    </div>
  );
}