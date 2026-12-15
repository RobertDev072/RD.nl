import { AppWindow, Bot, Layers, Lightbulb, Monitor, Search, Server, ShoppingBag, Smartphone, Sparkles, Users, UtensilsCrossed, Workflow, type LucideProps } from 'lucide-react';
import type { IconName } from '@/lib/content';

const map = {
  monitor: Monitor, app: AppWindow, layers: Layers, phone: Smartphone, sparkles: Sparkles, search: Search, server: Server, bot: Bot, bulb: Lightbulb,
  bag: ShoppingBag, utensils: UtensilsCrossed, users: Users, workflow: Workflow
};

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const I = map[name];
  return <I strokeWidth={1.7} aria-hidden {...props} />;
}
