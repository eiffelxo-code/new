
import React from 'react';
import { Compass, Briefcase, Users, Landmark, ChevronDown, Database, Cpu, Globe, Zap } from 'lucide-react';

const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto py-12">
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>

      <div className="flex flex-col items-center space-y-16">
        
        {/* TOP LAYER: THE BRAIN */}
        <div className="w-full flex justify-center">
          <div className="relative group perspective-1000">
            <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-700"></div>
            <div className="relative bg-white border border-emerald-100 p-8 rounded-3xl shadow-2xl flex flex-col items-center text-center w-80 md:w-[450px] transform transition-transform group-hover:scale-[1.02]">
              <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200 mb-4 text-white">
                <Compass size={36} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">1. 总调度智能体</h3>
              <p className="text-emerald-700 font-medium mb-4">全域感知 · 智慧大脑</p>
              <div className="flex flex-wrap justify-center gap-2">
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-semibold">智慧调度</span>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-semibold">全流程服务</span>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-semibold">行程规划</span>
              </div>
            </div>
          </div>
        </div>

        {/* CONNECTION LINES (Vertical) */}
        <div className="h-16 w-px bg-gradient-to-b from-emerald-500 to-gray-200"></div>

        {/* MIDDLE LAYER: THE VERTICAL AGENTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Enterprise */}
          <div className="bg-white border border-blue-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4">
              <Briefcase size={24} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">2. 企业级智能体</h4>
            <p className="text-sm text-gray-500 mb-4">赋能景区/酒店/餐饮/旅行社</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-blue-700 bg-blue-50 px-2 py-1.5 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> 游客/员工/管理三端服务
              </div>
              <div className="flex items-center gap-2 text-xs text-blue-700 bg-blue-50 px-2 py-1.5 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div> 经营管理提效助手
              </div>
            </div>
          </div>

          {/* Individual */}
          <div className="bg-white border border-amber-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mb-4">
              <Users size={24} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">3. 个人级智能体</h4>
            <p className="text-sm text-gray-500 mb-4">导游/从业者个人助理</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 px-2 py-1.5 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div> 24h全天候数字化客服
              </div>
              <div className="flex items-center gap-2 text-xs text-amber-700 bg-amber-50 px-2 py-1.5 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div> AI智能营销/获客脚本
              </div>
            </div>
          </div>

          {/* Government */}
          <div className="bg-white border border-purple-100 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
              <Landmark size={24} />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">4. 政府端智能体</h4>
            <p className="text-sm text-gray-500 mb-4">文旅监管与大数据决策分析</p>
            <div className="space-y-2">
              {/* Fix: Changed incorrectly closed </li> to </div> to correctly match the opening <div> tag. */}
              <div className="flex items-center gap-2 text-xs text-purple-700 bg-purple-50 px-2 py-1.5 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div> 全域客流/消费数据可视化
              </div>
              <div className="flex items-center gap-2 text-xs text-purple-700 bg-purple-50 px-2 py-1.5 rounded-lg">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-400"></div> 政策匹配与报告自动生成
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM LAYER: DATA BASE */}
        <div className="w-full">
           <div className="bg-gray-900 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-3 max-w-md">
                   <div className="flex items-center gap-3">
                    <Database className="text-emerald-400" />
                    <h4 className="text-xl font-bold tracking-tight">贵州文旅统一数据底座</h4>
                   </div>
                   <p className="text-sm text-gray-400 leading-relaxed">
                     持续汇聚吃、住、行、游、购、娱全链条海量动态数据，为上层智能体提供精准实时的数据支撑。
                   </p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full md:w-auto">
                   {['LBS地理空间', '行业百科知识库', '实时物联网络', '全网舆情引擎'].map((item, idx) => (
                     <div key={idx} className="bg-gray-800/50 border border-gray-700 p-3 rounded-xl flex items-center gap-3 text-xs">
                        <Zap size={14} className="text-emerald-400" />
                        <span>{item}</span>
                     </div>
                   ))}
                </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ArchitectureDiagram;
