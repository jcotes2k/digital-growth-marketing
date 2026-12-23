import {
  BarChart3, BookOpen, Bot, Briefcase, Code, Crown, Database, DollarSign, Heart, Lightbulb,
  ListChecks, Palette, PenTool, Search, Target, TrendingUp, Users, Video, Zap, type LucideIcon,
} from "lucide-react";

// Only the icons the agents actually use are bundled.
const AGENT_ICONS: Record<string, LucideIcon> = {
  BarChart3, BookOpen, Briefcase, Code, Crown, Database, DollarSign, Heart, Lightbulb,
  ListChecks, Palette, PenTool, Search, Target, TrendingUp, Users, Video, Zap,
};

export const getAgentIcon = (name: string): LucideIcon => AGENT_ICONS[name] ?? Bot;
