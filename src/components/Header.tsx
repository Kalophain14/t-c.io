'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from '@/components/Providers'
import {
  ChevronDownIcon,
  MoonIcon,
  SunIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'

import { Container } from '@/components/Container'
import { Halo } from '@/components/Halo'
import { DialogOverlay } from '@/components/Dialog'
import avatarImage from '@/images/brian-avatar'
import {
  bouncy,
  bouncySpring,
  contentFade,
  motionTransition,
} from '@/lib/transitions'

type TrayBounds = {
  top: number
  left: number
  width: number
  height: number
}

function MobileNavItem({
  href,
  children,
  onNavigate,
}: {
  href: string
  children: React.ReactNode
  onNavigate: () => void
}) {
  return (
    <li>
      <Link href={href} className="block py-2" onClick={onNavigate}>
        {children}
      </Link>
    </li>
  )
}

function isTabbable(el: Element): el is HTMLElement {
  if (!(el instanceof HTMLElement)) return false
  if (el.hasAttribute('disabled')) return false
  if (el.getAttribute('aria-hidden') === 'true') return false
  if (el.getAttribute('tabindex') === '-1') return false
  const tag = el.tagName.toLowerCase()
  if (tag === 'a' && el.hasAttribute('href')) return true
  if (
    tag === 'button' ||
    tag === 'input' ||
    tag === 'select' ||
    tag === 'textarea'
  ) {
    return true
  }
  if (el.hasAttribute('tabindex') && el.getAttribute('tabindex') !== '-1') {
    return true
  }
  return false
}

function MobileNavigation({ className }: { className?: string }) {
  let [open, setOpen] = useState(false)
  let [trayMounted, setTrayMounted] = useState(false)
  let [suppressTriggerChrome, setSuppressTriggerChrome] = useState(false)
  let pathname = usePathname()
  let [pathnameWhenOpen, setPathnameWhenOpen] = useState(pathname)
  let reduceMotion = useReducedMotion()
  let titleId = useId()
  let triggerRef = useRef<HTMLButtonElement>(null)
  let contentRef = useRef<HTMLDivElement>(null)
  let [origin, setOrigin] = useState<TrayBounds | null>(null)
  let [target, setTarget] = useState<TrayBounds | null>(null)
  let lastFocusedRef = useRef<HTMLElement | null>(null)
  let closeBtnRef = useRef<HTMLButtonElement>(null)

  if (pathnameWhenOpen !== pathname) {
    setPathnameWhenOpen(pathname)
    setOpen(false)
  }

  function openMenu() {
    let rect = triggerRef.current?.getBoundingClientRect()
    if (!rect) {
      return
    }

    let margin = 16
    setOrigin({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    })
    setTarget({
      top: 32,
      left: margin,
      width: window.innerWidth - margin * 2,
      height: rect.height,
    })
    setTrayMounted(true)
    setOpen(true)
    lastFocusedRef.current = document.activeElement as HTMLElement | null
    triggerRef.current?.blur()
  }

  function closeMenu() {
    setOpen(false)
  }

  function measureTargetHeight() {
    if (!contentRef.current) {
      return
    }

    let height = contentRef.current.scrollHeight
    setTarget((current) =>
      current && current.height !== height ? { ...current, height } : current,
    )
  }

  useLayoutEffect(() => {
    if (!open) {
      return
    }

    measureTargetHeight()
  }, [open])

  useEffect(() => {
    if (!open) {
      return
    }

    const raf = window.requestAnimationFrame(() => {
      const toFocus =
        closeBtnRef.current ||
        contentRef.current?.querySelector<HTMLElement>('a, button, [tabindex]')
      toFocus?.focus()
    })

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeMenu()
        return
      }
      if (event.key !== 'Tab' || !contentRef.current) return

      const tabbables = Array.from(contentRef.current.querySelectorAll('*')).filter(isTabbable)
      if (tabbables.length === 0) return

      const first = tabbables[0]
      const last = tabbables[tabbables.length - 1]
      const active = document.activeElement as HTMLElement | null

      if (event.shiftKey) {
        if (active === first || !contentRef.current.contains(active)) {
          event.preventDefault()
          last.focus()
        }
      } else {
        if (active === last || !contentRef.current.contains(active)) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    function onResize() {
      let margin = 16
      setTarget((current) =>
        current
          ? {
              ...current,
              left: margin,
              width: window.innerWidth - margin * 2,
            }
          : current,
      )
      requestAnimationFrame(measureTargetHeight)
    }

    let previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      window.cancelAnimationFrame(raf)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      if (lastFocusedRef.current && typeof lastFocusedRef.current.focus === 'function') {
        try {
          lastFocusedRef.current.focus()
        } catch {
          /* ignore */
        }
      }
      lastFocusedRef.current = null
    }
  }, [open])

  let transition = motionTransition(bouncySpring, reduceMotion)
  let pillRadius = origin ? origin.height / 2 : 20
  let cardRadius = 24
  let labelFade = motionTransition(contentFade, reduceMotion)

  return (
    <div className={cn('relative', className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        className={cn(
          'pointer-events-auto flex items-center rounded-full bg-card px-4 py-2 text-sm font-medium text-foreground shadow-lg ring-1 shadow-foreground/5 ring-border transition dark:bg-muted',
          !suppressTriggerChrome && 'dark:hover:ring-foreground/20',
          trayMounted && 'invisible',
        )}
        onClick={openMenu}
        onPointerMove={() => {
          if (suppressTriggerChrome) {
            setSuppressTriggerChrome(false)
          }
        }}
        onBlur={() => {
          if (suppressTriggerChrome) {
            setSuppressTriggerChrome(false)
          }
        }}
      >
        Menu
        <ChevronDownIcon className="ml-3 size-3 text-muted-foreground" />
      </button>

      <AnimatePresence
        onExitComplete={() => {
          setTrayMounted(false)
          setSuppressTriggerChrome(true)
          triggerRef.current?.blur()
        }}
      >
        {open && origin && target && (
          <>
            <DialogOverlay
              key="backdrop"
              aria-label="Close menu"
              onClose={closeMenu}
            />

            <motion.div
              key="tray"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="pointer-events-auto fixed z-50 overflow-hidden bg-card shadow-lg ring-1 shadow-foreground/5 ring-border dark:bg-muted"
              initial={{
                top: origin.top,
                left: origin.left,
                width: origin.width,
                height: origin.height,
                borderRadius: pillRadius,
              }}
              animate={{
                top: target.top,
                left: target.left,
                width: target.width,
                height: target.height,
                borderRadius: cardRadius,
              }}
              exit={{
                top: origin.top,
                left: origin.left,
                width: origin.width,
                height: origin.height,
                borderRadius: pillRadius,
              }}
              transition={transition}
            >
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-medium text-foreground"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 1 }}
                transition={labelFade}
              >
                <span className="flex items-center">
                  Menu
                  <ChevronDownIcon className="ml-3 size-3 text-muted-foreground" />
                </span>
              </motion.div>

              <div
                ref={contentRef}
                className="p-8"
                style={{ width: target.width }}
              >
                <motion.div
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0 }}
                  transition={{
                    ...labelFade,
                    delay: reduceMotion ? 0 : 0.06,
                  }}
                >
                  <div className="flex flex-row-reverse items-center justify-between">
                    <button
                      ref={closeBtnRef}
                      type="button"
                      aria-label="Close menu"
                      className="-m-1 p-1"
                      onClick={closeMenu}
                    >
                      <XMarkIcon className="size-6 text-muted-foreground" />
                    </button>
                    <h2
                      id={titleId}
                      className="text-sm font-medium text-muted-foreground"
                    >
                      Navigation
                    </h2>
                  </div>
                  <nav className="mt-6">
                    <ul className="-my-2 divide-y divide-border text-base text-foreground">
                      <MobileNavItem href="/about" onNavigate={closeMenu}>
                        About
                      </MobileNavItem>
                      <MobileNavItem href="/posts" onNavigate={closeMenu}>
                        Posts
                      </MobileNavItem>
                      <MobileNavItem href="/projects" onNavigate={closeMenu}>
                        Projects
                      </MobileNavItem>
                      <MobileNavItem href="/uses" onNavigate={closeMenu}>
                        Uses
                      </MobileNavItem>
                      <MobileNavItem href="/contact" onNavigate={closeMenu}>
                        Contact
                      </MobileNavItem>
                    </ul>
                  </nav>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function NavItem({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  let pathname = usePathname()
  let isActive =
    pathname === href || (href === '/posts' && pathname.startsWith('/posts/'))

  return (
    <li>
      <Link
        href={href}
        className={cn(
          'relative block px-3 py-2 transition',
          isActive ? 'text-ring' : 'hover:text-ring',
        )}
      >
        {children}
        {isActive && (
          <span className="absolute inset-x-1 -bottom-px h-px bg-linear-to-r from-accent/0 via-accent/50 to-accent/0" />
        )}
      </Link>
    </li>
  )
}

function DesktopNavigation({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'nav'>) {
  return (
    <nav {...props} className={cn('group', className)}>
      <div className="relative rounded-full bg-card/90 shadow-lg ring-1 shadow-foreground/5 ring-border backdrop-blur-sm dark:bg-muted/90">
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          <Halo />
        </div>
        <ul className="relative z-10 flex px-3 text-sm font-medium text-foreground">
          <NavItem href="/about">About</NavItem>
          <NavItem href="/posts">Posts</NavItem>
          <NavItem href="/projects">Projects</NavItem>
          <NavItem href="/uses">Uses</NavItem>
          <NavItem href="/contact">Contact</NavItem>
        </ul>
      </div>
    </nav>
  )
}

function ThemeToggle() {
  let { resolvedTheme, setTheme } = useTheme()
  let otherTheme = resolvedTheme === 'dark' ? 'light' : 'dark'
  let [mounted, setMounted] = useState(false)
  let reduceMotion = useReducedMotion()

  useEffect(() => {
    setMounted(true)
  }, [])

  let isDark = mounted && resolvedTheme === 'dark'
  let transition = motionTransition(bouncy(), reduceMotion)

  return (
    <button
      type="button"
      aria-label={mounted ? `Switch to ${otherTheme} theme` : 'Toggle theme'}
      className="group relative overflow-hidden rounded-full bg-card/90 px-3 py-2 shadow-lg ring-1 shadow-foreground/5 ring-border backdrop-blur-sm transition dark:bg-muted/90 dark:hover:ring-foreground/20"
      onClick={() => setTheme(otherTheme)}
    >
      <div className="absolute inset-0 max-md:hidden">
        <Halo />
      </div>
      <span className="relative z-10 block size-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isDark ? 'dark' : 'light'}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.4 }}
            transition={transition}
            className="absolute inset-0 flex items-center justify-center"
          >
            {isDark ? (
              <MoonIcon className="size-6 text-ring" />
            ) : (
              <SunIcon className="size-6 text-muted-foreground group-hover:text-foreground" />
            )}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  )
}

function clamp(number: number, a: number, b: number) {
  let min = Math.min(a, b)
  let max = Math.max(a, b)
  return Math.min(Math.max(number, min), max)
}

function AvatarContainer({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn(
        className,
        'h-10 w-10 rounded-full bg-card/90 p-0.5 shadow-lg ring-1 shadow-foreground/5 ring-border backdrop-blur-sm dark:bg-muted/90',
      )}
      {...props}
    />
  )
}

function Avatar({
  large = false,
  className,
  ...props
}: Omit<React.ComponentPropsWithoutRef<typeof Link>, 'href'> & {
  large?: boolean
}) {
  return (
    <Link
      href="/"
      aria-label="Home"
      className={cn(className, 'pointer-events-auto')}
      {...props}
    >
      <Image
        src={avatarImage}
        alt="Temoso Chueu"
        width={large ? 64 : 36}
        height={large ? 64 : 36}
        sizes={large ? '4rem' : '2.25rem'}
        className={cn(
          'rounded-full bg-muted object-cover',
          large ? 'h-16 w-16' : 'h-9 w-9',
        )}
        priority
      />
    </Link>
  )
}

export function Header() {
  let isHomePage = usePathname() === '/'

  let headerRef = useRef<React.ElementRef<'div'>>(null)

  useEffect(() => {
    function setProperty(property: string, value: string) {
      document.documentElement.style.setProperty(property, value)
    }

    function updateHeaderStyles() {
      if (!headerRef.current) {
        return
      }

      setProperty('--header-position', 'sticky')
      setProperty('--header-height', '4rem')
      setProperty('--header-mb', '0px')
      setProperty('--header-top', '0px')
    }

    updateHeaderStyles()
  }, [])

  return (
    <>
      <header
        className="pointer-events-none relative z-50 flex flex-none flex-col"
        style={{
          height: 'var(--header-height)',
          marginBottom: 'var(--header-mb)',
        }}
      >
        <div
          ref={headerRef}
          className="top-0 z-10 h-16 pt-6"
          style={{
            position:
              'var(--header-position)' as React.CSSProperties['position'],
          }}
        >
          <Container
            className="top-(--header-top,--spacing(6)) w-full"
            style={{
              position:
                'var(--header-inner-position)' as React.CSSProperties['position'],
            }}
          >
            <div className="relative flex gap-4">
              <div className="flex flex-1">
                <AvatarContainer>
                  <Avatar />
                </AvatarContainer>
              </div>
              <div className="flex flex-1 justify-end md:justify-center">
                <MobileNavigation className="pointer-events-auto md:hidden" />
                <DesktopNavigation className="pointer-events-auto hidden md:block" />
              </div>
              <div className="flex justify-end md:flex-1">
                <div className="pointer-events-auto">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </Container>
        </div>
      </header>
    </>
  )
}
