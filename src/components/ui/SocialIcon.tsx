import type { SocialPlatform } from '../../data/types';
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon } from './icons';

const ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  email: MailIcon,
} satisfies Record<SocialPlatform, unknown>;

export function SocialIcon({
  platform,
  className,
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const Icon = ICONS[platform];
  return <Icon className={className} />;
}
