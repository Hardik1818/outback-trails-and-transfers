import { useEffect, useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { ArrowUpRight, Menu, X, MoveUpRight, MapPin } from 'lucide-react';
import { business, navigation } from '@/config/business';

export function Brand({ light = false }: { light?: boolean }) {
  return <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="Horizon Tours & Removals home"><span className="brand-mark"><MoveUpRight aria-hidden="true" /></span><span><strong>HORIZON<span className="brand-dot">.</span></strong><small>TOURS & REMOVALS</small></span></Link>;
}
export function Header() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { setOpen(false); }, [path]);
  return <><a href="#main" className="skip-link">Skip to content</a><div className="topbar"><div className="container"><span><MapPin size={13} aria-hidden="true" /> Two services. One new horizon.</span><span>Australian tours & removals</span></div></div><header className="site-header"><div className="container header-inner"><Brand /><nav aria-label="Main navigation" className="desktop-nav">{navigation.map(n => <Link key={n.to} to={n.to} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>{n.label}</Link>)}</nav><Link to="/request-a-quote" className="button button-primary header-quote">Request a quote <ArrowUpRight size={17} aria-hidden="true" /></Link><button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>{ready && <span data-testid="site-ready" className="sr-only">Website ready</span>}</div>{open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}<Link to="/request-a-quote">Request a quote <ArrowUpRight size={16} /></Link></nav>}</header></>;
}
export function Footer() {
  return <footer className="site-footer"><div className="container footer-grid"><div><Brand light /><p>For the next move.<br />For the next adventure.</p><span className="footer-note">A frontend demonstration website.</span></div><div><h3>Explore</h3>{navigation.filter(n => n.to !== '/').map(n => <Link key={n.to} to={n.to}>{n.label}</Link>)}</div><div><h3>Get in touch</h3><p>{business.phone}</p><p>{business.email}</p><p>{business.address}</p><Link to="/request-a-quote" className="footer-cta">Start your enquiry <ArrowUpRight size={16} /></Link></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {business.name}</span><div><Link to="/privacy-policy">Privacy Policy</Link><Link to="/terms-and-conditions">Terms & Conditions</Link></div></div></footer>;
}
