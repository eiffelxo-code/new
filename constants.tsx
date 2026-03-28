
import { LayoutGrid, Users, Briefcase, Landmark, Compass, Hotel, Coffee, MapPin, BarChart3, MessageSquare, Megaphone, ClipboardList, Zap, ShieldCheck, Database, Search } from 'lucide-react';
import { AgentDetail, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: '核心架构', href: '#architecture' },
  { label: '智能体矩阵', href: '#agents' },
  { label: '政府端服务', href: '#government' },
  { label: '关于我们', href: '#about' },
];

export const AGENT_MATRIX: AgentDetail[] = [
  {
    id: 1,
    title: '总调度智能体 (IP: 黄小西)',
    description: '整个生态的“智慧大脑”，实时感知全省文旅资源。',
    features: ['智能行程动态规划', '跨领域资源自动调度', '全天候多模态交互', '突发事件协同响应'],
    icon: 'Compass',
    color: 'emerald'
  },
  {
    id: 2,
    title: '企业级智能体 (B-End)',
    description: '赋能景区、酒店等实体，提升游客体验与经营效率。',
    features: ['景区/酒店数字孪生管理', '智能分流与预警系统', 'AI员工办公助手', '智能营销转化引擎'],
    icon: 'Briefcase',
    color: 'blue'
  },
  {
    id: 3,
    title: '个人级智能体 (C-End)',
    description: '为导游和从业者打造24小时数字化客服与营销助手。',
    features: ['导游个人品牌数字化', '24h自动获客助手', '多语种实时导游翻译', '文案/视频智能创作'],
    icon: 'Users',
    color: 'amber'
  },
  {
    id: 4,
    title: '政府端智能体 (G-End)',
    description: '深度分析文旅大数据，辅助科学决策与政策下发。',
    features: ['实时全域客流监控', '消费习惯画像建模', '政策智能研判与下发', '政务报告一键生成'],
    icon: 'Landmark',
    color: 'purple'
  }
];
