// app/providers.tsx
'use client'
import {HeroUIProvider} from '@heroui/react'
import {ToastProvider} from "@heroui/toast";
import { JSX } from 'react';

export function ToastMessageProviders({children}:{children: React.ReactNode}):JSX.Element {
  return (
    <HeroUIProvider>
      <ToastProvider />
      {children}
    </HeroUIProvider>
  )
}