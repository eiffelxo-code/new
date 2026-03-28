
import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowRight, CheckCircle2, MapPin, Sparkles, 
  Database, ShieldCheck, Zap, Compass, Briefcase, 
  Users, Landmark, BarChart3, ChevronDown, Globe, 
  Search, PlayCircle, Smartphone, Monitor, Layout, 
  Layers, AppWindow, Cpu, Network, Laptop, Tablet,
  Waves, Building2, Utensils, PlaneTakeoff, ExternalLink,
  Shield, Server, Workflow, Bot, Share2, Activity,
  DatabaseZap, LineChart, Coins, Code2, BrainCircuit, LibraryBig,
  Copy, Lock, User, Check, Settings, ShieldAlert, Key, ClipboardList,
  MessageSquare, UserPlus, Radar, RefreshCw, Rocket, ArrowLeftRight, ArrowUpDown
} from 'lucide-react';

const asset = (p: string) => `${import.meta.env.BASE_URL}${p.replace(/^\/+/, '')}`;

// --- 通用复制函数 ---
const copyToClipboard = (text: string, callback?: () => void) => {
  navigator.clipboard.writeText(text).then(() => {
    if (callback) callback();
  });
};

// --- 复制反馈组件 ---
const CopyableField: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    copyToClipboard(value, () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div 
      onClick={handleCopy}
      className="flex flex-col flex-1 bg-gray-50 hover:bg-blue-50 border border-gray-100 px-2 py-1.5 rounded-lg cursor-pointer transition-colors relative group"
    >
      <div className="text-[7px] text-gray-400 font-black uppercase tracking-widest leading-none mb-1">{label}</div>
      <div className="text-[10px] font-bold text-gray-700 truncate flex justify-between items-center">
        {value}
        {copied ? <Check size={10} className="text-green-500" /> : <Copy size={10} className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity" />}
      </div>
      {copied && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[8px] px-1.5 py-0.5 rounded opacity-100 animate-bounce">已复制</span>
      )}
    </div>
  );
};

// --- 微型组件：统计卡片 ---
const StatCard: React.FC<{ label: string; value: string; unit?: string; color: string }> = ({ label, value, unit, color }) => (
  <div className="bg-white/50 backdrop-blur-sm border border-gray-100 p-3 rounded-xl shadow-sm flex flex-col items-center">
    <div className={`text-xl font-black ${color} tracking-tighter`}>{value}<span className="text-[10px] ml-0.5">{unit}</span></div>
    <div className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{label}</div>
  </div>
);

// --- 微型高保真手机模型 ---
const MiniPhone: React.FC<{ label: string; color: string; highlight?: boolean; imageSrc?: string }> = ({ label, color, highlight, imageSrc }) => (
  <div className="flex flex-col items-center gap-2 group cursor-pointer">
    <div className={`relative w-[95px] h-[190px] bg-white rounded-[1.4rem] border-[3px] border-gray-100 shadow-md overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:shadow-blue-200 ${highlight ? 'ring-4 ring-blue-500/20' : 'ring-1 ring-black/5'}`}>
      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-2 bg-gray-800 rounded-full z-20"></div>
      {imageSrc ? (
        <img src={imageSrc} alt={label} className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-[0.06] flex items-center justify-center`}>
          <Smartphone size={24} className="text-blue-600/20" />
        </div>
      )}
    </div>
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter text-center leading-none group-hover:text-blue-600 transition-colors">{label}</span>
  </div>
);

// --- 微型高保真PC模型 ---
const MiniMonitor: React.FC<{ label: string; color: string; imageSrc?: string }> = ({ label, color, imageSrc }) => (
  <div className="flex flex-col items-center gap-2 group cursor-pointer">
    <div className="relative w-[120px] h-[75px] bg-white rounded-xl border-[4px] border-gray-100 shadow-sm overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:shadow-blue-200 ring-1 ring-black/5">
      {imageSrc ? (
        <img src={imageSrc} alt={label} className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-[0.06] flex items-center justify-center`}>
          <Monitor size={24} className="text-blue-600/10" />
        </div>
      )}
    </div>
    <div className="w-6 h-1 bg-gray-200 rounded-b-sm mx-auto"></div>
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter text-center leading-none group-hover:text-blue-600 transition-colors">{label}</span>
  </div>
);

// --- 核心架构：3个1+N ---
const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-2 space-y-3">
        {/* 顶部两列布局：产业赋能 & 监管赋能 */}
        <div className="flex flex-col md:flex-row gap-4">
            {/* 左侧 2/3：产业赋能 */}
            <div className="flex-[1.4] bg-blue-50/20 border border-blue-100/50 rounded-[2rem] p-5 relative overflow-hidden group">
                 <div className="absolute top-3 left-6 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                    <span className="text-base font-black text-gray-900">产业赋能：智能体组网架构<span className="text-blue-600">（一个入口，调度多类智能体，覆盖文旅服务全链条）</span></span>
                 </div>
                 
                 <div className="mt-8 flex flex-col items-center space-y-2">
                    {/* 上层：总调度智能体 */}
                    <div className="bg-white border border-blue-100 px-6 py-3 rounded-2xl shadow-sm flex items-center gap-4 w-full transition-transform group-hover:scale-[1.01]">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shrink-0 shadow-md">
                           <Compass size={20} />
                        </div>
                        <div className="flex-1 text-left">
                            <h4 className="text-base font-black text-gray-900 leading-none mb-1">总调度智能体</h4>
                            <p className="text-xs text-gray-700 font-medium leading-relaxed">
                            在多智能体调度这一前沿方向上，我们不是停留在概念验证，而是已经在真实文旅场景中完成了体系化落地，整体进度在国内处于第一梯队，在文旅行业Ai应用层面具有绝对的先发优势。
                            </p>
                        </div>
                    </div>

                    <div className="relative w-full flex justify-center h-2 shrink-0">
                        <div className="w-px h-full bg-gradient-to-b from-blue-200 to-transparent"></div>
                    </div>

                    {/* 中层：企业级智能体 */}
                    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 px-6 py-3 rounded-xl shadow-sm flex items-center gap-4 w-full">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                             <Briefcase size={20} />
                        </div>
                        <div className="flex-1 text-left">
                            <h5 className="text-sm font-black text-gray-900">企业级智能体</h5>
                            <p className="text-xs text-gray-700 mt-0.5">面向酒店、景区、餐饮等涉旅企业，赋能具体业务与服务场景。</p>
                        </div>
                    </div>

                    <div className="relative w-full flex justify-center h-2 shrink-0">
                        <div className="w-px h-full bg-gradient-to-b from-blue-200 to-transparent"></div>
                    </div>

                    {/* 下层：个人级智能体 */}
                    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 px-6 py-3 rounded-xl shadow-sm flex items-center gap-4 w-full">
                        <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-lg flex items-center justify-center shrink-0">
                             <Users size={20} />
                        </div>
                        <div className="flex-1 text-left">
                            <h5 className="text-sm font-black text-gray-900">个人级智能体</h5>
                            <p className="text-xs text-gray-700 mt-0.5">面向个人用户与从业者，构建数字世界的“第二分身”。</p>
                        </div>
                    </div>
                 </div>
            </div>

            {/* 中间连接器 */}
            <div className="hidden md:flex flex-col justify-center items-center shrink-0 z-10 -mx-6">
                 <div className="bg-transparent py-6 px-1.5 flex flex-col items-center gap-3 h-[80%] max-h-[300px]">
                     <ArrowLeftRight size={14} className="text-indigo-500 shrink-0" />
                     <div className="flex-1 w-px bg-gradient-to-b from-indigo-100 via-indigo-300 to-indigo-100"></div>
                     <span className="text-[10px] font-bold text-indigo-900 [writing-mode:vertical-rl] tracking-widest whitespace-nowrap">
                         服务+交易+治理 · 数据互动
                     </span>
                     <div className="flex-1 w-px bg-gradient-to-b from-indigo-100 via-indigo-300 to-indigo-100"></div>
                     <ArrowLeftRight size={14} className="text-indigo-500 shrink-0" />
                 </div>
            </div>

            {/* 移动端连接器 */}
            <div className="md:hidden flex justify-center -my-2 z-10">
                <div className="bg-white border border-indigo-100 shadow-sm rounded-full px-4 py-1.5 flex items-center gap-2">
                    <ArrowUpDown size={12} className="text-indigo-500" />
                    <span className="text-[9px] font-bold text-indigo-900">突破局限 · 服务+交易+治理数据互动</span>
                </div>
            </div>

            {/* 右侧 1/3：监管赋能 */}
            <div className="flex-1 bg-purple-50/20 border border-purple-100/50 rounded-[2rem] p-5 relative overflow-hidden group flex flex-col">
                <div className="absolute top-3 left-6 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                    <span className="text-base font-black text-gray-900">监管赋能：政府智能体</span>
                 </div>

                 <div className="mt-8 flex flex-col space-y-2 flex-1 pb-1">
                    <div className="bg-white/80 backdrop-blur-sm border border-gray-100 p-4 rounded-xl shadow-sm flex flex-col items-center text-center transition-all hover:-translate-y-1 flex-[2] justify-center">
                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center mb-2">
                             <Activity size={24} />
                        </div>
                        <h5 className="text-sm font-black text-gray-900">文旅智能驾驶舱</h5>
                        <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">全域数据可视化监测</p>
                    </div>
                    
                    <div className="relative w-full flex justify-center h-2 shrink-0">
                         <div className="w-px h-full bg-gradient-to-b from-purple-200 to-transparent"></div>
                    </div>

                    <div className="flex gap-2 flex-1">
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-100 p-3 rounded-xl shadow-sm flex flex-col items-center text-center transition-all hover:-translate-y-1 flex-1 justify-center">
                             <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-1.5">
                                 <Bot size={16} />
                             </div>
                             <h5 className="text-xs font-black text-gray-900">智能问策</h5>
                             <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">政策法规精准匹配</p>
                        </div>
                        <div className="bg-white/80 backdrop-blur-sm border border-gray-100 p-3 rounded-xl shadow-sm flex flex-col items-center text-center transition-all hover:-translate-y-1 flex-1 justify-center">
                             <div className="w-8 h-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-1.5">
                                 <LineChart size={16} />
                             </div>
                             <h5 className="text-xs font-black text-gray-900">智能分析</h5>
                             <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">多源数据深度洞察</p>
                        </div>
                    </div>
                 </div>
            </div>
        </div>

      <div className="bg-gray-900 text-white p-4 rounded-2xl shadow-xl relative overflow-hidden group hover:border-blue-300 transition-colors">
        <div className="relative z-10 flex items-center gap-6">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-md">
              <Cpu size={24} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-sm font-black text-white">1 个旅游大模型平台</h4>
              </div>
              <p className="text-xs text-gray-300 leading-snug">融合符号逻辑求解器解决"幻觉"；适配本土特色文化，实现快速低成本开发。</p>
            </div>
        </div>
      </div>
      <div className="bg-gray-900 text-white p-4 rounded-2xl shadow-xl relative overflow-hidden group hover:border-gray-300 transition-colors">
        <div className="relative z-10 flex items-center gap-6">
            <div className="w-12 h-12 bg-gray-700 rounded-xl flex items-center justify-center text-white shadow-md">
              <Network size={24} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="text-sm font-black text-white">1 个旅游数智互联运营平台</h4>
              </div>
              <p className="text-xs text-gray-300 leading-snug">聚焦区域特色资源挖掘与数字化交易，实现供需高效对接，构建交易闭环。</p>
            </div>
        </div>
      </div>
      <div className="bg-gray-900 text-white p-4 rounded-2xl shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex items-center gap-6">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
            <Database size={24} />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-black text-white">1 个统一数据底座</h4>
            <p className="text-xs text-gray-300 leading-snug">依托可信数据空间与隐私计算技术，实现数据“可用不可见”的可信流通。</p>
          </div>
        </div>
      </div>
      <p className="text-center text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] mt-2">打通从底层数据到上层场景的完整技术闭环</p>
    </div>
  );
};

// --- 全景矩阵显示区 ---
const PanoramicMatrix: React.FC<{ onOpenModal: (type: string) => void }> = ({ onOpenModal }) => {
  return (
    <div className="w-full max-w-[74%] mx-auto bg-white rounded-[1.5rem] border border-gray-100 shadow-[0_10px_20px_-5px_rgba(0,0,0,0.04)] p-4 lg:p-5 space-y-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.01] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      <div 
        className="relative z-10 border border-gray-100 bg-gray-50/30 p-3 rounded-[1.2rem] cursor-pointer hover:border-blue-300 hover:bg-blue-50/20 transition-all group"
        onClick={() => onOpenModal('master')}
      >
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12">
          <div className="flex-shrink-0 space-y-1 text-center md:text-left">
            <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-blue-50 border border-blue-100 rounded-full">
               <Compass size={10} className="text-blue-600" />
               <span className="text-[7px] font-black text-blue-600 tracking-widest uppercase">Dispatcher</span>
            </div>
            <h3 className="text-base font-black text-gray-900 tracking-tight leading-none group-hover:text-blue-600 transition-colors">黄小西总调度智能体</h3>
            <p className="text-gray-400 text-[8px] font-bold">智慧枢纽，全端全场景调度。</p>
          </div>
          <div className="flex-1 flex flex-wrap justify-center md:justify-start gap-3 lg:gap-5">
            {[
              { label: '微信小程序', img: asset('images/黄小西微信小程序.png') },
              { label: '官方App', img: asset('images/黄小西APP.jpg') },
              { label: '各渠道嵌入版', img: asset('images/嵌入版.png') },
              { label: '高德版', img: asset('images/黄小西高德.jpg') }
            ].map(item => (
              <MiniPhone 
                key={item.label} 
                label={item.label} 
                color="from-blue-600 to-cyan-400" 
                highlight 
                imageSrc={item.img}
              />
            ))}
          </div>
          <div 
            className="flex flex-col items-end gap-2 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-3 py-1.5 rounded-full shadow-lg cursor-pointer hover:shadow-blue-300/50 hover:scale-105 transition-all flex items-center gap-1.5 group/btn"
              onClick={(e) => {
                e.stopPropagation();
                onOpenModal('innovative');
              }}
            >
               <Sparkles size={12} className="animate-pulse" />
               <span className="text-[10px] font-bold tracking-wide">创新的运营组织形式</span>
               <ArrowRight size={10} className="group-hover/btn:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-3 relative z-10">
        <div 
            className="lg:col-span-8 border border-gray-100 bg-gray-50/30 p-2 lg:p-3 rounded-[1.2rem] flex flex-col gap-2 transition-all group"
        >
          <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
            <h4 className="text-xs font-black text-gray-900 flex items-center gap-1.5 uppercase transition-colors">
                <Briefcase size={12} className="text-indigo-600" /> 企业级智能体矩阵
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-3">
            <div className="space-y-2">
               {[
                 { 
                   id: 'scenic', 
                   label: '景区智能体', 
                   icon: Waves,
                   visitorImg: asset('images/景区智能体2.0.png'),
                   visitorLabel: '游客端2.0',
                   employeeImg: asset('images/景区游客端1.0.png'),
                   employeeLabel: '游客端1.0'
                 },
                 { 
                   id: 'hotel', 
                   label: '酒店智能体', 
                   icon: Building2,
                   visitorImg: asset('images/酒店游客端.png'),
                   employeeImg: asset('images/酒店员工端.png')
                 }
               ].map(item => (
                 <div 
                    key={item.id} 
                    className="p-3 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex gap-3 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/20"
                    onClick={() => onOpenModal(item.id)}
                 >
                   <div className="flex-shrink-0 flex flex-col items-center justify-center w-8 border-r border-gray-50 pr-2">
                      <div className="bg-indigo-50 p-1.5 rounded-lg mb-2 text-indigo-600">
                         <item.icon size={12} />
                      </div>
                      <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest" style={{ writingMode: 'vertical-rl' }}>
                         {item.label}
                      </div>
                   </div>
                   <div className="flex-1 flex justify-center items-end gap-4">
                      <MiniPhone label={item.visitorLabel || "游客端"} color="from-indigo-600 to-blue-500" imageSrc={item.visitorImg} />
                      <MiniPhone label={item.employeeLabel || "员工端"} color="from-indigo-600 to-blue-500" imageSrc={item.employeeImg} />
                   </div>
                 </div>
               ))}
            </div>
            <div className="space-y-2">
               {[
                 { 
                   id: 'catering', 
                   label: '餐饮智能体', 
                   icon: Utensils,
                   visitorImg: asset('images/餐饮游客端.png'),
                   employeeImg: asset('images/餐饮员工端.png')
                 },
                 { 
                   id: 'travel', 
                   label: '旅行社智能体', 
                   icon: PlaneTakeoff,
                   pcImg: asset('images/旅行社PC端.png'),
                   employeeImg: asset('images/旅行社员工端.png')
                 }
               ].map(item => (
                 <div 
                    key={item.id} 
                    className="p-3 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex gap-3 cursor-pointer hover:border-indigo-300 hover:bg-indigo-50/20"
                    onClick={() => onOpenModal(item.id)}
                 >
                   <div className="flex-shrink-0 flex flex-col items-center justify-center w-8 border-r border-gray-50 pr-2">
                      <div className="bg-indigo-50 p-1.5 rounded-lg mb-2 text-indigo-600">
                         <item.icon size={12} />
                      </div>
                      <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest" style={{ writingMode: 'vertical-rl' }}>
                         {item.label}
                      </div>
                   </div>
                   <div className="flex-1 flex justify-center items-end gap-4">
                      {item.id === 'travel' ? (
                        <MiniMonitor label="管理后台" color="from-indigo-600 to-blue-500" imageSrc={item.pcImg} />
                      ) : (
                        <MiniPhone label="游客端" color="from-indigo-600 to-blue-500" imageSrc={item.visitorImg} />
                      )}
                      <MiniPhone label="员工端" color="from-indigo-600 to-blue-500" imageSrc={item.employeeImg} />
                   </div>
                 </div>
               ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-4 flex flex-col gap-2 lg:gap-3">
           <div 
              className="flex-1 border border-gray-100 bg-gray-50/30 p-2 lg:p-3 rounded-[1.2rem] flex flex-col gap-2 cursor-pointer hover:border-amber-300 hover:bg-amber-50/20 transition-all group"
              onClick={() => onOpenModal('individual')}
           >
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-gray-900 flex items-center gap-1.5 uppercase group-hover:text-amber-600 transition-colors">
                    <Users size={12} className="text-amber-500" /> 个人级智能体
                </h4>
                <ArrowRight size={12} className="text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex justify-center items-end flex-1 pt-1 gap-4">
                 <MiniPhone label="游客端" color="from-amber-400 to-orange-400" imageSrc={asset('images/个人智能体游客端.png')} />
                 <MiniPhone label="服务端" color="from-amber-400 to-orange-400" imageSrc={asset('images/个人智能体服务端.jpg')} />
              </div>
           </div>
           <div 
              className="flex-1 border border-gray-100 bg-gray-50/30 p-2 lg:p-3 rounded-[1.2rem] flex flex-col gap-2 cursor-pointer hover:border-purple-300 hover:bg-purple-50/20 transition-all group"
              onClick={() => onOpenModal('government')}
           >
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-gray-900 flex items-center gap-1.5 uppercase group-hover:text-purple-600 transition-colors">
                    <Landmark size={12} className="text-purple-600" /> 政府端智能体
                </h4>
                <ArrowRight size={12} className="text-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex justify-center items-end flex-1 pt-1 gap-4">
                 <MiniMonitor label="文旅智能驾驶舱" color="from-purple-600 to-indigo-500" imageSrc={asset('images/文旅智能驾驶舱.png')} />
                 <MiniPhone label="管理审批" color="from-purple-600 to-indigo-500" imageSrc={asset('images/政府手机端.png')} />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- 模态框数据定义 ---
interface AgentModalData {
  title: string;
  subtitle: string;
  color: string;
  features: {
    title: string;
    items: string[];
    highlight?: string;
    icon?: React.ElementType;
    image?: string;
  }[];
}

const AGENT_MODAL_DATA: Record<string, AgentModalData> = {
  innovative: {
    title: "创新的运营组织形式",
    subtitle: "生态共建 · 流量反哺 · 持续进化",
    color: "blue",
    features: [
      {
        title: "黄小西x高德地图共建深度合作生态",
        icon: Globe,
        items: [
            "2 月 1 日上线高德APP的贵州文旅专区",
            "构建“内容-规划-导航-服务”的旅程闭环",
            "上线首日带动黄小西日活提升 1500 人次"
        ],
        highlight: "天然流量优势 x 智能服务闭环"
      },
      {
        title: "企业端反哺游客端",
        icon: RefreshCw,
        items: [
            "酒店智能体深度嵌入经营流程",
            "服务中自然引导客人使用“黄小西”",
            "带动游客端日活提升约900人次"
        ]
      },
      {
        title: "深度打通“黄小西”与“来黔啦”平台",
        icon: Rocket,
        items: [
            "会员互通：建立统一积分体系，提升粘性",
            "权益共享：构建公益版与会员版联合运营",
            "双向引流：实现“服务引流—商业转化”闭环"
        ]
      }
    ],
    showMobile: true,
    mobileImage: asset('images/黄小西高德.jpg'),
    mobileLabel: '高德地图贵州文旅专区'
  },
  master: {
    title: "黄小西总调度智能体",
    subtitle: "智慧枢纽 · 全端全场景调度",
    color: "blue",
    features: [
      {
        title: "新首页 = 超级门户",
        icon: Layout,
        items: [
            "多模态方式呈现（图文、形象、状态）——赋予智能体真实的“生命感”",
            "第一眼就让用户“想和它对话、想用它解决问题”——即时交互引导",
            "统一扩展方式——不断接入新的智能体与垂直服务"
        ],
        highlight: "本质：用智能体替代传统功能入口"
      },
      {
        title: "多智能体协同的智能问答服务",
        icon: MessageSquare,
        items: [
            "不再是“一个机器人回答所有问题”",
            "而是：后台自动调度不同职能智能体，用户只需“提问”，系统自动分工"
        ]
      },
      {
        title: "支持快速生成个人专属智能体",
        icon: UserPlus,
        items: [],
        highlight: "“人人可参与、人人可分发”的旅游智能服务生态"
      },
      {
        title: "从“响应需求”转向“预判需求”",
        icon: Radar,
        items: [],
        highlight: "结合“身份 + 状态 + 场景”，实时捕捉游客潜在需求，主动推送服务。"
      }
    ]
  },
  enterprise: {
    title: "企业级智能体矩阵",
    subtitle: "赋能B端 · 降本增效 · 交易闭环",
    color: "indigo",
    features: [
       {
         title: "全业态覆盖",
         icon: Building2,
         items: ["覆盖景区、酒店、餐饮、旅行社等核心涉旅企业。", "提供标准化SaaS服务与定制化API接口。"]
       },
       {
         title: "经营管理数字化",
         icon: BarChart3,
         items: ["打通票务、住宿、餐饮等业务数据。", "提供人财物产供销全链路管理工具。"]
       },
       {
          title: "精准营销触达",
          icon: Share2,
          items: ["基于用户画像的精准投放。", "私域流量沉淀与复购激活。"]
       }
    ]
  },
  scenic: {
    title: "景区智能体",
    subtitle: "2.0 版本全新升级",
    color: "indigo",
    features: [
      {
        title: "景区专属陪伴群",
        items: [
            "逛景区就像带了一群专属搭子，全程无忧！里面全是具有专长且贴心的小伙伴。"
        ]
      },
      {
        title: "智能向导团队",
        icon: Compass,
        items: [
            "游玩引导：实时看客流、舒适度，告诉游客今天适不适合慢慢逛",
            "讲解人：通晓贵州的历史文化和风俗脉络，走到哪讲到哪"
        ]
      },
      {
        title: "贴心服务团队",
        icon: Bot,
        items: [
            "景区百事通：有问必答，随时解决您的游玩疑惑",
            "服务助手：找洗手间、停车场、演出活动一键搞定"
        ]
      },
      {
        title: "游玩进阶团队",
        icon: Sparkles,
        items: [
            "旅拍助手：推荐最佳打卡点，教你轻松拍出大片",
            "周边玩家：带你探索周边地道美食与隐藏玩法"
        ]
      }
    ]
  },
  hotel: {
    title: "酒店智能体",
    subtitle: "新一代酒店智能解决方案",
    color: "indigo",
    features: [
      {
        title: "快速上线，十分钟部署",
        icon: Rocket,
        items: ["对话式入驻助手自动引导，无需复杂流程与技术对接。", "部署本身就是产品能力，极速启动。"],
        image: asset("images/酒店快速上线.png")
      },
      {
        title: "住客全生命周期经营",
        icon: RefreshCw,
        items: ["PMS 深度打通，实时获取订单。", "精准判断预订/入住状态，提供动态服务推荐。"],
        highlight: "闭环经营逻辑",
        image: asset("images/酒店住客全生命周期.png")
      },
      {
        title: "7x24小时“主动式”服务",
        icon: Sparkles,
        items: ["基于场景（如办理入住、早餐时间）主动关怀。", "不再是被动问答，而是贴心的全程陪伴。"],
        image: asset("images/酒店主动式服务.png")
      },
      {
        title: "员工端：从“管控”到“赋能”",
        icon: Users,
        items: ["自动派单与智能协助，提升响应效率。", "让员工工作更轻松，服务更高效。"],
        image: asset("images/酒店员工赋能.jpeg")
      }
    ]
  },
  catering: {
    title: "餐饮智能体",
    subtitle: "智慧餐饮 · 扫码点餐 · 营销引流",
    color: "indigo",
    features: [
      {
        title: "本地美食精准推荐",
        icon: Utensils,
        items: ["基于用户口味与位置，智能推荐地道美食。", "在本地美食精准推荐基础上，新增了订座、菜品介绍、交通指引、智能点餐、在线开票等实用功能"]
      },
      {
        title: "会员营销与管理",
        icon: Users,
        items: ["会员积分与储值管理。", "精准营销活动推送。"]
      }
    ]
  },
  travel: {
    title: "旅行社智能体",
    subtitle: "智慧旅行 · 资源整合 · 团务管理",
    color: "indigo",
    features: [
      {
        title: "线路与团期管理",
        icon: MapPin,
        items: ["灵活配置线路产品与团期。", "实时库存管理与预警。"]
      },
      {
        title: "分销与结算管理",
        icon: Coins,
        items: ["多级分销体系，自动结算佣金。", "财务报表一键生成。"]
      }
    ]
  },
   individual: {
    title: "个人级智能体",
    subtitle: "从业者助手 · 个人品牌 · 获客利器",
    color: "amber",
    features: [
       {
         title: "手艺人数字分身",
         icon: Bot,
         items: ["可以帮助手艺人们把自己的绝活、作品和故事清清楚楚地介绍给游客，搭起手艺人与游客之间的桥梁。"]
       },
       {
         title: "智能获客与服务",
         icon: Sparkles,
         items: ["还能实现24小时智能问答、自动推荐和接单。", "一键分发朋友圈、短视频平台，低成本获客。"]
       }
    ]
  },
   government: {
    title: "政府端智能体",
    subtitle: "全域监管 · 数据决策 · 智能问策",
    color: "purple",
    features: [
       {
         title: "从“看数据”到“能分析、能预警、能调度”",
         icon: LineChart,
         items: [
           "客流、消费、产业数据统一汇聚",
           "自动分析变化、主动预警，支持自然语言追问分析",
           "移动端驾驶舱，实现“掌上决策”"
         ]
       },
       {
         title: "多源数据深度整合",
         icon: Database,
         items: ["地图、运营商、OTA 、公共数据等多源数据交叉验证，确保数据真实准确"]
       },
       {
         title: "可层层穿透，协同推进",
         icon: Network,
         items: [
           "省级 + 市州同步适配，能从省里一路点到市州和具体景区",
           "同步推进应急指挥调度平台"
         ]
       },
       {
         title: "真正给基层减负的“智能问策”",
         icon: Bot,
         highlight: "让AI帮基层查资料、找政策、做整理",
         items: [
           "内部知识库快速应答",
           "自动标注来源、确保权威"
         ]
       }
    ]
  }
};

// --- 全屏模态框组件 ---
const AgentModal: React.FC<{ isOpen: boolean; onClose: () => void; type: string }> = ({ isOpen, onClose, type }) => {
  const [mounted, setMounted] = useState(false);
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number | null>(null);
  const data = AGENT_MODAL_DATA[type] || AGENT_MODAL_DATA['master'];
  
  useEffect(() => {
    if (isOpen) {
        setMounted(true);
        setActiveFeatureIndex(null);
        document.body.style.overflow = 'hidden';
    } else {
        const timer = setTimeout(() => setMounted(false), 300);
        document.body.style.overflow = 'auto';
        return () => clearTimeout(timer);
    }
  }, [isOpen]);

  if (!mounted) return null;

  const getColorClass = (base: string) => {
      const colors: Record<string, string> = {
          blue: 'text-blue-600 bg-blue-50 border-blue-100',
          indigo: 'text-indigo-600 bg-indigo-50 border-indigo-100',
          amber: 'text-amber-600 bg-amber-50 border-amber-100',
          purple: 'text-purple-600 bg-purple-50 border-purple-100',
      };
      return colors[base] || colors.blue;
  };

  const getGradient = (base: string) => {
     const grads: Record<string, string> = {
         blue: 'from-blue-500 to-cyan-500',
         indigo: 'from-indigo-500 to-blue-500',
         amber: 'from-amber-500 to-orange-400',
         purple: 'from-purple-500 to-indigo-500',
     };
     return grads[base] || grads.blue;
  };

  const getIframeUrl = (type: string) => {
    if (type === 'scenic') {
        return 'https://marsnowine-create.github.io/JQ-3.1/';
    }
    return 'https://arifinfirman788-blip.github.io/HuangxiaoxiV4.0/';
  };

  return (
    <div className={`fixed inset-0 z-[100] transition-opacity duration-300 flex items-center justify-center ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-white/95 backdrop-blur-xl" onClick={onClose}></div>
        
        <div className={`relative w-full h-full md:w-[95%] md:h-[95%] bg-white md:rounded-[2rem] shadow-2xl flex flex-col overflow-hidden transition-transform duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-10'}`}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-gray-100 z-10 bg-white min-h-[60px] shrink-0">
                <div>
                    <div className={`text-[8px] font-black uppercase tracking-[0.2em] mb-0.5 ${data.color === 'amber' ? 'text-amber-600' : data.color === 'purple' ? 'text-purple-600' : data.color === 'indigo' ? 'text-indigo-600' : 'text-blue-600'}`}>{data.subtitle}</div>
                    <h2 
                      className="text-lg md:text-xl font-black text-gray-900 tracking-tighter cursor-pointer hover:text-blue-600 transition-colors"
                      onClick={() => setActiveFeatureIndex(null)}
                      title="点击恢复默认展示"
                    >
                      {data.title}
                    </h2>
                </div>
                <button onClick={onClose} className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center hover:bg-gray-100 transition-colors">
                    <X size={16} className="text-gray-500" />
                </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-auto md:overflow-hidden grid grid-cols-1 md:grid-cols-2">
                {/* Left: Features */}
                <div className="p-6 md:p-12 overflow-y-auto space-y-4">
                    {data.features.map((feature, idx) => {
                        const isActive = idx === activeFeatureIndex;
                        const isScenicHeader = type === 'scenic' && idx === 0;
                        
                        if (isScenicHeader) {
                            return (
                                <div key={idx} className="mb-4">
                                    <h3 className="text-xl font-black text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-sm text-gray-500 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-100">
                                        {feature.items[0]}
                                    </p>
                                </div>
                            );
                        }

                        return (
                            <div 
                                key={idx} 
                                className={`flex gap-5 group p-4 rounded-2xl transition-all cursor-pointer border ${isActive ? 'bg-white border-blue-200 shadow-md scale-[1.02]' : 'bg-transparent border-transparent hover:bg-gray-50 hover:border-gray-100'}`}
                                onClick={() => setActiveFeatureIndex(idx)}
                            >
                                <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center transition-colors ${isActive ? getColorClass(data.color) : 'text-gray-400 bg-gray-100'}`}>
                                    {feature.icon ? <feature.icon size={24} /> : <Zap size={24} />}
                                </div>
                                <div className="space-y-2 flex-1">
                                    <h3 className={`text-lg font-black transition-colors ${isActive ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'}`}>{feature.title}</h3>
                                    {feature.items.length > 0 && (
                                        <ul className="space-y-1.5">
                                            {feature.items.map((item, i) => (
                                                <li key={i} className={`text-sm flex items-start gap-2 ${isActive ? 'text-gray-600' : 'text-gray-400'}`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${isActive ? 'bg-gray-400' : 'bg-gray-300'}`} />
                                                    <span className="leading-relaxed">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    {feature.highlight && (
                                        <div className={`text-sm font-bold mt-2 py-2 px-3 rounded-lg inline-block ${isActive ? getColorClass(data.color).replace('border', 'bg-opacity-20') : 'bg-gray-100 text-gray-400'}`}>
                                            {feature.highlight}
                                        </div>
                                    )}
                                </div>
                                {isActive && (
                                    <div className="flex items-center text-blue-500">
                                        <ArrowRight size={16} />
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Right: Phone Demo */}
                <div className="bg-white relative flex items-center justify-center p-8 md:p-0 overflow-hidden bg-slate-50">
                    
                    {/* Mobile Preview Iframe or Image */}
                     <div className={`relative w-full ${type === 'government' ? 'max-w-full h-full bg-transparent shadow-none border-none p-4' : type === 'travel' ? 'max-w-full h-[80%] bg-white rounded-2xl shadow-2xl border border-gray-200' : 'max-w-[420px] h-[92%] bg-white rounded-2xl shadow-2xl border border-gray-200'} overflow-hidden z-10 flex flex-col transition-all duration-300`}>
                         {(() => {
                            // 优先使用当前选中特性的图片
                            const activeImage = activeFeatureIndex !== null ? data.features[activeFeatureIndex]?.image : undefined;
                            if (activeImage) {
                                return (
                                    <img 
                                        src={activeImage} 
                                        alt={activeFeatureIndex !== null ? data.features[activeFeatureIndex].title : ''} 
                                        className="w-full h-full object-contain p-2 animate-fadeIn" 
                                    />
                                );
                            }

                            if (type === 'government') {
                                return (
                                    <div 
                                        className="w-full h-full cursor-pointer relative group"
                                        onClick={() => window.open('https://glsw-provincescreen.aihuangxiaoxi.com/admin/#/index', '_blank')}
                                        title="点击访问贵州旅游数智互联平台"
                                    >
                                        <img 
                                            src={asset('images/文旅智能驾驶舱.png')} 
                                            alt="文旅智能驾驶舱" 
                                            className="w-full h-full object-contain rounded-2xl"
                                        />
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors rounded-2xl">
                                            <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 flex items-center gap-2">
                                                <ExternalLink size={14} className="text-blue-600" />
                                                <span className="text-xs font-bold text-gray-900">点击访问大屏</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            }

                            const imageMap: Record<string, string> = {
                                hotel: asset('images/酒店游客端.png'),
                                catering: asset('images/餐饮员工端.png'),
                                travel: asset('images/旅行社PC端.png'),
                                individual: asset('images/个人智能体游客端.png'),
                                innovative: asset('images/黄小西高德.jpg')
                            };

                            if (imageMap[type]) {
                                return (
                                    <img 
                                        src={imageMap[type]} 
                                        alt={type} 
                                        className="w-full h-full object-contain p-2" 
                                    />
                                );
                            }

                            return (
                                <iframe 
                                    src={getIframeUrl(type)}
                                    className="w-full h-full bg-white border-0"
                                    title="Mobile Preview"
                                />
                            );
                         })()}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const sections = {
    hero: useRef<HTMLElement>(null),
    architecture: useRef<HTMLElement>(null),
    matrix: useRef<HTMLElement>(null),
    modelPlatform: useRef<HTMLElement>(null),
    operation: useRef<HTMLElement>(null),
    dataBase: useRef<HTMLElement>(null),
    footer: useRef<HTMLElement>(null),
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    (sections as any)[id]?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'architecture', label: '总体架构' },
    { id: 'matrix', label: '智能体矩阵' },
    { id: 'modelPlatform', label: '开发支撑' },
    { id: 'operation', label: '交易运营' },
    { id: 'dataBase', label: '汇聚数据' },
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 text-gray-900 overflow-x-hidden">
      <AgentModal isOpen={!!activeModal} onClose={() => setActiveModal(null)} type={activeModal || 'master'} />

      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-1.5' : 'bg-transparent py-3'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2.5 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="w-7 h-7 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-lg flex items-center justify-center text-white font-black text-sm shadow-md">G</div>
            <div className="flex flex-col">
              <span className="text-sm font-black tracking-tighter text-gray-900 leading-none">贵旅数网 <span className="text-blue-600 uppercase text-[8px]">AI</span></span>
              <span className="text-[7px] text-gray-400 font-bold tracking-[0.1em] uppercase mt-0.5 leading-none">Guilvshuwang</span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-5 lg:gap-7">
            {navLinks.map(link => (
              <button key={link.id} onClick={() => scrollTo(link.id)} className="text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-blue-600 transition-colors">
                {link.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={sections.hero} className="relative min-h-[85vh] flex items-center pt-24 pb-12 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow-sm border border-gray-100">
              <Sparkles className="text-blue-500" size={12} />
              <span className="text-[8px] font-black tracking-widest text-gray-500 uppercase">省级旅游数智互联平台运营主体</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight tracking-tighter">
              贵州贵旅数网<br /><span className="text-blue-600">科技有限公司</span>
            </h1>
            <div className="text-sm text-gray-600 leading-relaxed space-y-4">
                <p>
                    2024年11月，为破解贵州省旅游发展困境、抢占智慧旅游先机，贵州省委、省政府高位推动，部署建设省级旅游数智互联平台暨旅游行业大模型，着力打造全国文旅数字化改革的省级标杆。
                </p>
                <p>
                    贵州旅游产业发展集团有限公司（占股51%）与华创云信数字技术股份有限公司（占股49%）发起成立“贵州贵旅数网科技有限公司”，作为全省旅游数智互联运营平台与旅游行业大模型的建设及运营主体，统筹推进全省旅游行业大模型的研发与落地。
                </p>
            </div>
            <div className="pt-2">
                <button onClick={() => scrollTo('matrix')} className="bg-blue-600 text-white px-6 py-3 rounded-full font-black text-sm hover:bg-blue-700 transition-all shadow-xl flex items-center gap-2">
                    查看全景矩阵 <ArrowRight size={16} />
                </button>
            </div>
          </div>
          
          <div className="relative bg-white rounded-[2rem] p-6 shadow-xl border border-gray-100">
             <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
                荣誉与资质
             </h3>
             <div className="space-y-4 h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                        <CheckCircle2 size={12} /> 国家级赛事
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed pl-5">
                        荣获文化和旅游部“2025年文化和旅游数据创新应用大赛”全国二等奖；“2025年数据要素×大赛”文化旅游赛道全国总决赛“技术创新奖”及贵州赛区一等奖。
                    </p>
                </div>
                <div className="w-full h-px bg-gray-100"></div>
                
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                        <CheckCircle2 size={12} /> 省级示范项目
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed pl-5">
                        获评“2025年贵州省智慧旅游典型案例”及贵州省大数据局“2025年数字民生省级示范项目”。
                    </p>
                </div>
                <div className="w-full h-px bg-gray-100"></div>

                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                        <CheckCircle2 size={12} /> 全国示范场景
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed pl-5">
                        联合申报“数据精准开发推动全域旅游‘淡季不淡’”示范场景，入选国家数据局第四批公共数据“跑起来示范场景清单”，系全省首个文旅领域该类示范案例。
                    </p>
                </div>
                <div className="w-full h-px bg-gray-100"></div>

                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-wider">
                        <CheckCircle2 size={12} /> 核心技术合规
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed pl-5">
                        “黄小西旅游服务合成算法”通过国家网信办等四部委联合备案，同步完成数据知识产权登记及多项软著，构建技术成果保护体系。
                    </p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 核心架构 */}
      <section ref={sections.architecture} className="py-8 bg-white flex flex-col justify-center min-h-[95vh]">
        <div className="max-w-7xl mx-auto px-6 text-center mb-2">
          <div className="text-blue-600 font-black uppercase tracking-[0.2em] text-[8px] mb-2">Technical closed loop</div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tighter leading-none">“3个1+N” 核心架构</h2>
        </div>
        <ArchitectureDiagram />
      </section>

      {/* 智能体矩阵 */}
      <section ref={sections.matrix} className="py-8 bg-gray-50 flex flex-col justify-center min-h-[95vh]">
        <div className="w-full px-4 text-center mb-6 space-y-1">
          <div className="text-blue-600 font-black uppercase tracking-[0.2em] text-[8px]">Panoramic Matrix</div>
          <h2 className="text-xl md:text-3xl font-black text-gray-900 tracking-tighter uppercase leading-none">建设成果全景</h2>
          <p className="text-gray-400 text-[9px] font-bold max-w-xl mx-auto opacity-80 pb-6">基于大模型平台开发，N个应用精准赋能 “政、企、民、客” 最后一公里。</p>
        </div>
        <div className="-mt-4">
          <PanoramicMatrix onOpenModal={setActiveModal} />
        </div>
      </section>

      {/* 3. 旅游大模型平台详情页（开发支撑） */}
      <section ref={sections.modelPlatform} className="py-12 bg-white flex flex-col justify-center min-h-screen">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-full">
               <BrainCircuit size={12} />
               <span className="text-[8px] font-black tracking-widest uppercase">ENGINE 03</span>
            </div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tighter leading-none">旅游大模型平台 (开发支撑)</h2>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              创新融合<span className="text-blue-600 font-bold">符号逻辑求解器</span>与多类推理模型，有效解决“幻觉”问题并显著降低算力成本。深度适配少数民族文化、冷门小众路线，打造<span className="text-blue-600 font-bold">真正懂贵州</span>的 AI 服务。
            </p>
            <div className="flex gap-4">
              <div className="flex-1 bg-blue-50 p-4 rounded-2xl border border-blue-100">
                 <div className="text-blue-600 font-black text-[11px] uppercase tracking-widest mb-1">解决痛点</div>
                 <div className="text-[9px] text-gray-600 font-bold">消除模型幻觉 / 适配本土文化 / 算力提效</div>
              </div>
              <div className="flex-1 bg-gray-900 p-4 rounded-2xl text-white">
                 <div className="text-blue-400 font-black text-[11px] uppercase tracking-widest mb-1">开发者框架</div>
                 <div className="text-[9px] text-gray-400 font-bold">快速构建智能体 / 低成本部署 / 全接口集成</div>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-6 rounded-[2.5rem] shadow-2xl border border-gray-700">
                <div className="flex items-center gap-3 border-b border-gray-700 pb-4 mb-4">
                   <Code2 className="text-blue-400" />
                   <h4 className="text-xs font-black text-white uppercase tracking-widest">AI Agent Development Framework</h4>
                </div>
                <div className="space-y-4">
                   <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white"><Zap size={18}/></div>
                      <div className="flex-1">
                         <div className="text-[11px] font-black text-white">符号逻辑求解融合</div>
                         <div className="text-[9px] text-gray-400">结合确定性计算与生成式 AI，确保行程与价格信息 100% 准确。</div>
                      </div>
                   </div>
                   <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-blue-400"><Workflow size={18}/></div>
                      <div className="flex-1">
                         <div className="text-[11px] font-black text-white">低代码智能体编排</div>
                         <div className="text-[9px] text-gray-400">通过组件化拖拽或极简代码，3天内完成垂直行业智能体上线。</div>
                      </div>
                   </div>
                   <div className="p-3 bg-white/5 rounded-xl border border-white/10 font-mono text-[8px] text-blue-300">
                      {`// Build a Guizhou expert agent\nconst agent = ai.createAgent({\n  knowledge: ["minority_culture", "guizhou_map"],\n  logic_solver: true,\n  mode: "expert"\n});\nagent.deploy("matrix_ecosystem");`}
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 2. 旅游数智互联运营平台详情页（交易运营） */}
      <section ref={sections.operation} className="py-12 bg-slate-50 flex flex-col justify-center min-h-screen">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-600 text-white rounded-full">
               <Network size={12} />
               <span className="text-[8px] font-black tracking-widest uppercase">PLATFORM 02</span>
            </div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tighter leading-none">数智互联运营平台 (交易运营)</h2>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              聚焦区域特色旅游资源挖掘与产商品数字化交易。目前，平台已汇聚旅游单商品<span className="text-indigo-600 font-bold">8.2万余个</span>，贵州<span className="text-indigo-600 font-bold">90%</span>的旅行社，累计实现<span className="text-indigo-600 font-bold">4.2亿</span>交易规模和<span className="text-indigo-600 font-bold">1.84亿</span>金融服务。
            </p>
            
            <div className="grid grid-cols-2 gap-3">
               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                  <div className="text-xl font-black text-gray-900 tracking-tighter">4.2<span className="text-xs font-bold text-gray-400 ml-1">亿</span></div>
                  <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest">交易总规模</div>
               </div>
               <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                  <div className="text-xl font-black text-gray-900 tracking-tighter">1.84<span className="text-xs font-bold text-gray-400 ml-1">亿</span></div>
                  <div className="text-[8px] font-black text-gray-400 uppercase tracking-widest">金融服务规模</div>
               </div>
            </div>

            {/* 各端系统快捷访问 */}
            <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-md space-y-4">
              <h4 className="text-xs font-black text-gray-900 flex items-center gap-2 uppercase border-b border-gray-50 pb-2">
                <Layout size={14} className="text-indigo-600" /> 各端系统快捷访问
              </h4>
              
              <div className="space-y-4">
                {/* 企业端 */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-700 bg-gray-100 px-2 py-0.5 rounded">企业端系统</span>
                    <a href="https://www.lbymt.com/config/home/home?sysFlag=sj" target="_blank" className="text-[9px] font-black text-blue-600 hover:underline flex items-center gap-1">点击访问 <ExternalLink size={10}/></a>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-blue-50/50 p-2 rounded-xl border border-blue-100/50">
                      <div className="text-[8px] font-black text-blue-600 mb-1">景区企业端 (贵旅数网)</div>
                      <div className="flex gap-2">
                        <CopyableField label="账号" value="13658545528" />
                        <CopyableField label="密码" value="Ymt@1234" />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-blue-50/50 p-2 rounded-xl border border-blue-100/50">
                      <div className="text-[8px] font-black text-blue-600 mb-1">酒店企业端 (贵旅数网)</div>
                      <div className="flex gap-2">
                        <CopyableField label="账号" value="15286009622" />
                        <CopyableField label="密码" value="Cy123456" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 采购端 */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-700 bg-gray-100 px-2 py-0.5 rounded">采购端系统</span>
                    <a href="https://ly.ymtcloud.com/wap/tradeMall.html" target="_blank" className="text-[9px] font-black text-blue-600 hover:underline flex items-center gap-1">点击访问 <ExternalLink size={10}/></a>
                  </div>
                  <div className="flex gap-2 bg-indigo-50/50 p-2 rounded-xl border border-indigo-100/50">
                    <CopyableField label="账号" value="13885022658" />
                    <CopyableField label="密码" value="Ty123456" />
                  </div>
                </div>

                {/* 金融端 */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black text-gray-700 bg-gray-100 px-2 py-0.5 rounded">供应链金融端</span>
                    <a href="https://ly.ymtcloud.com/wap/financialService.html" target="_blank" className="text-[9px] font-black text-blue-600 hover:underline flex items-center gap-1">点击访问 <ExternalLink size={10}/></a>
                  </div>
                  <div className="flex flex-col bg-amber-50/50 p-2 rounded-xl border border-amber-100/50">
                    <div className="text-[8px] font-black text-amber-700 mb-1">初审 - 荔波全域智慧旅游</div>
                    <div className="flex gap-2">
                      <CopyableField label="账号" value="15286009622" />
                      <CopyableField label="密码" value="Cy123456" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative pt-12">
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10"><Network size={200}/></div>
                <h3 className="text-xl font-black mb-4 flex items-center gap-2"><Briefcase className="text-blue-500" /> 核心业务优势</h3>
                <div className="space-y-4 relative z-10">
                   {[
                     { t: '单商品全链路数字化', d: '覆盖资源挖掘、上架、交易全过程。' },
                     { t: 'B2B/B2C 混合模型', d: '兼顾同行批发与游客直售。' },
                     { t: '实时分账清结算', d: '打通金融链路，秒级响应。' }
                   ].map((item, i) => (
                     <div key={i} className="flex items-start gap-4">
                       <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-black">0{i+1}</div>
                       <div>
                         <div className="text-[12px] font-black">{item.t}</div>
                         <div className="text-[10px] text-gray-400">{item.d}</div>
                       </div>
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. 统一数据底座详情页（汇聚数据） - 增加系统快捷链接 */}
      <section ref={sections.dataBase} className="py-12 bg-white flex flex-col justify-center min-h-screen">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {/* 第一排：介绍与数据池 */}
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-900 text-white rounded-full">
                <DatabaseZap size={12} />
                <span className="text-[8px] font-black tracking-widest uppercase">FOUNDATION 01</span>
              </div>
              <h2 className="text-4xl font-black text-gray-900 tracking-tighter leading-none">统一数据底座 (汇聚数据)</h2>
              <p className="text-sm text-gray-500 leading-relaxed font-medium">
                整合自建的高质量数据集，利用<span className="text-blue-600 font-bold">可信数据空间</span>，打破跨主体壁垒，实现数据 <span className="text-blue-600 font-bold">“可用不可见”</span> 的可信流通，保障隐私安全，充分释放价值。
              </p>
              <div className="grid grid-cols-3 gap-3">
                <StatCard label="A级景区覆盖" value="520" unit="+" color="text-blue-600" />
                <StatCard label="酒店资源" value="3.1" unit="万" color="text-blue-600" />
                <StatCard label="总资源项" value="9.9" unit="万" color="text-blue-600" />
              </div>
            </div>

            <div className="lg:col-span-7 bg-gray-50 border border-gray-100 p-6 rounded-[2.5rem] shadow-sm relative overflow-hidden">
              <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-4 border-b border-gray-200 pb-2 flex items-center gap-2">
                <LibraryBig size={14} className="text-blue-500" /> 五大专业数据资源池
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { label: '景点特征库', desc: '深度刻画全省旅游景点多维属性' },
                  { label: '文化知识库', desc: '收录少数民族文化与历史人文百科' },
                  { label: '用户行为库', desc: '亿级脱敏轨迹与消费偏好分析' },
                  { label: '交易流水库', desc: '全链条文旅产商品交易存证' },
                  { label: '评价反馈库', desc: '全网舆情监控与游客真实心声' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm transition-transform hover:scale-[1.02]">
                    <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center font-black text-xs">{i+1}</div>
                    <div>
                      <div className="text-[11px] font-black text-gray-900">{item.label}</div>
                      <div className="text-[9px] text-gray-400">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 第二排：可信数据空间快捷链接 */}
          <div className="bg-blue-50/30 border border-blue-100 p-6 rounded-[2.5rem] shadow-sm space-y-6">
            <h4 className="text-xs font-black text-blue-900 uppercase tracking-[0.2em] flex items-center gap-3 border-b border-blue-100 pb-3">
              <ShieldCheck size={16} className="text-blue-600" /> 旅游可信数据空间系统快捷链接
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 1. 供数方连接器 */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-black text-gray-700 flex items-center gap-1.5"><Server size={12}/> 供数方连接器</div>
                  <a href="https://trust-connector2.aihuangxiaoxi.com/workbench/home" target="_blank" className="text-blue-600 hover:text-blue-700 transition-colors"><ExternalLink size={12}/></a>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-blue-100 shadow-sm space-y-2">
                  <div className="text-[8px] font-bold text-gray-400 italic">用连接器2登录</div>
                  <div className="flex gap-2">
                    <CopyableField label="账号" value="test002" />
                    <CopyableField label="密码" value="Energy@123" />
                  </div>
                </div>
              </div>

              {/* 2. 用数方业务前台 */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-black text-gray-700 flex items-center gap-1.5"><Monitor size={12}/> 用数方业务前台</div>
                  <a href="https://trust-business-node.aihuangxiaoxi.com/index" target="_blank" className="text-blue-600 hover:text-blue-700 transition-colors"><ExternalLink size={12}/></a>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-blue-100 shadow-sm">
                  <div className="flex gap-2 mt-4">
                    <CopyableField label="账号" value="test001" />
                    <CopyableField label="密码" value="Energy@123" />
                  </div>
                </div>
              </div>

              {/* 3. 数据资源申请审批 - 级联菜单式展示 */}
              <div className="space-y-3 lg:col-span-1">
                <div className="flex items-center gap-1.5 text-[10px] font-black text-gray-700"><ClipboardList size={12}/> 资源申请审批</div>
                <div className="bg-white p-3 rounded-2xl border border-blue-100 shadow-sm space-y-3">
                  {/* 运营方 */}
                  <div className="space-y-1 pb-2 border-b border-gray-50">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-indigo-600">运营方 (业务后台)</span>
                      <a href="https://trust-business-admin.aihuangxiaoxi.com/login" target="_blank"><ExternalLink size={8}/></a>
                    </div>
                    <div className="flex gap-1">
                      <CopyableField label="账号" value="yyf" />
                      <CopyableField label="密码" value="qwer1234" />
                    </div>
                    <div className="text-[7px] text-gray-400 leading-none mt-1">路径: 业务后台-我的审批工单-资源使用审批-审批</div>
                  </div>
                  {/* 管理方 */}
                  <div className="space-y-1 pb-2 border-b border-gray-50">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-purple-600">管理方 (业务后台)</span>
                      <a href="https://trust-business-admin.aihuangxiaoxi.com/login" target="_blank"><ExternalLink size={8}/></a>
                    </div>
                    <div className="flex gap-1">
                      <CopyableField label="账号" value="admin" />
                      <CopyableField label="密码" value="qwer1234" />
                    </div>
                  </div>
                  {/* 供数方审批 */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] font-black text-blue-600">供数方审批</span>
                      <a href="https://trust-business-node.aihuangxiaoxi.com/index" target="_blank"><ExternalLink size={8}/></a>
                    </div>
                    <div className="flex gap-1">
                      <CopyableField label="账号" value="test001" />
                      <CopyableField label="密码" value="Energy@123" />
                    </div>
                  </div>
                </div>
              </div>

              {/* 4. 功能管理后台 */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-black text-gray-700 flex items-center gap-1.5"><Settings size={12}/> 功能管理后台</div>
                  <a href="https://trust-functional-admin.aihuangxiaoxi.com/workbench/workorderMGT/untreated" target="_blank" className="text-blue-600 hover:text-blue-700 transition-colors"><ExternalLink size={12}/></a>
                </div>
                <div className="bg-white p-3 rounded-2xl border border-blue-100 shadow-sm space-y-4">
                  <div className="flex gap-2 mt-4">
                    <CopyableField label="账号" value="admin" />
                    <CopyableField label="密码" value="qwer1234" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer ref={sections.footer} className="bg-gray-900 py-12 text-white border-t-4 border-blue-600">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-6">
           <div className="flex items-center justify-center gap-2.5">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-gray-900 font-black text-lg">G</div>
              <span className="text-2xl font-black tracking-tighter uppercase">贵旅数网 <span className="text-blue-500">黄小西</span></span>
           </div>
           <p className="text-gray-500 max-w-sm mx-auto text-xs font-medium opacity-70 leading-relaxed">赋能每一台终端，智慧连接每一片山水。贵旅数网驱动，打造极致智慧文旅体验。</p>
           <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-500 text-[8px] font-black uppercase tracking-widest opacity-60">© 2024 GUIZHOU TOURISM DATA NETWORK. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6 text-[8px] font-black uppercase tracking-widest text-gray-400">
              <span className="hover:text-white cursor-pointer transition-colors">隐私政策</span>
              <span className="hover:text-white cursor-pointer transition-colors">黔ICP备8888888号</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
