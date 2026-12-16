// 语言感知的站内链接：写页面相对路径（如 '/products'），自动补当前语言前缀
// 目的: 页面组件里不再手写 /en/ /zh/，避免出现漏前缀导致 404 或串语言。
import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  type LinkProps,
  type NavLinkProps,
} from 'react-router-dom';
import { useLanguageSafe } from '@/lib/i18n';
import { localizedPath } from '@/lib/routes';

function localize(to: LinkProps['to'], lang: string): LinkProps['to'] {
  if (typeof to !== 'string') return to;
  if (/^(https?:|mailto:|tel:|#)/.test(to)) return to;
  return localizedPath(to, lang as 'en' | 'zh');
}

export default function Link({ to, ...rest }: LinkProps) {
  const { lang } = useLanguageSafe();
  return <RouterLink to={localize(to, lang)} {...rest} />;
}

export function NavLink({ to, ...rest }: NavLinkProps) {
  const { lang } = useLanguageSafe();
  return <RouterNavLink to={localize(to, lang)} {...rest} />;
}
