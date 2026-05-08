/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, MapPin, Briefcase, ChevronRight, Home, MessageSquare, User, Users, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- 常量与 Mock 数据 ---
const PRIMARY_COLOR = '#4A90E2';

interface Job {
  id: number;
  title: string;
  company: string;
  salary: string;
  match: number;
  tags: string[];
  content: string;
  location: string;
}

const MOCK_JOBS: Job[] = [
  {
    id: 1,
    title: "校园咖啡厅店员",
    company: "瑞幸咖啡 (学子店)",
    salary: "25元/小时",
    match: 98,
    tags: ["校内", "包餐", "长期"],
    location: "校内生活区",
    content: "负责收银、咖啡制作展示及店面基础清洁。环境友好，排班灵活，适合课余时间充足的同学。"
  },
  {
    id: 2,
    title: "小学数学晚托助教",
    company: "学之舟教育",
    salary: "200元/天",
    match: 85,
    tags: ["周结", "线上笔试", "名额有限"],
    location: "海淀区丁香园",
    content: "协助执教老师进行作业批改和薄弱知识点讲解。要求数学基础扎实，有耐心，有教育意向者优先。"
  },
  {
    id: 3,
    title: "博物馆双语解说员",
    company: "省历史博物馆",
    salary: "300元/场",
    match: 92,
    tags: ["提升口语", "实习证明", "短期"],
    location: "中心博物馆B馆",
    content: "为外国游客提供馆藏文物的英文讲解服务。需通过馆方考核，提供专业的业务培训及正式实习证明。"
  },
  {
    id: 4,
    title: "科技博览会志愿者",
    company: "高新科技协会",
    salary: "150元/天",
    match: 78,
    tags: ["包午餐", "名企内推", "快节奏"],
    location: "国际展览中心",
    content: "负责展现场秩序维护、礼仪引导及简单的技术支持。表现优异者可获得合作企业实习推荐机会。"
  },
  {
    id: 5,
    title: "社群运营实习生",
    company: "字节跳动 (远程)",
    salary: "120元/天",
    match: 88,
    tags: ["大厂背景", "远程办公", "弹性制"],
    location: "线上/居家",
    content: "参与社群粉丝维护、活动文案策划及基础数据统计。需具备较强的沟通能力，熟练使用办公软件。"
  }
];

// --- 简单组件 ---

const Toast = ({ message, isVisible }: { message: string, isVisible: boolean }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-black/80 text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-xl whitespace-nowrap"
      >
        <CheckCircle2 size={18} className="text-green-400" />
        <span className="text-sm font-medium">{message}</span>
      </motion.div>
    )}
  </AnimatePresence>
);

export default function App() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleApply = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setSelectedJob(null); // 关闭详情
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-[95vh] my-4 rounded-[40px] border-[8px] border-[#1a1a1a] shadow-2xl relative font-sans text-gray-800 pb-20 overflow-hidden flex flex-col">
      {/* Status Bar Mock */}
      <div className="h-10 w-full flex items-center justify-between px-8 pt-4 shrink-0">
        <div className="text-xs font-bold">9:41</div>
        <div className="flex space-x-1.5">
          <div className="w-4 h-4 rounded-full bg-black/5"></div>
          <div className="w-4 h-4 rounded-full bg-black/5"></div>
          <div className="w-6 h-3 rounded-sm bg-black/10"></div>
        </div>
      </div>

      {/* Header */}
      <header className="px-6 py-4 shrink-0">
        <h1 className="text-2xl font-bold" style={{ color: PRIMARY_COLOR }}>
          青途领航
        </h1>
        <p className="text-[10px] text-gray-400 tracking-wider uppercase font-medium">University Talent Pilot</p>
      </header>

      {/* Search */}
      <div className="px-6 mb-4 shrink-0">
        <div className="flex items-center bg-gray-100 rounded-xl px-4 py-2.5 gap-3 group focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <Search className="text-gray-400 group-focus-within:text-blue-500 transition-colors" size={16} />
          <input
            type="text"
            placeholder="搜索感兴趣的兼职..."
            className="bg-transparent text-sm outline-none w-full placeholder:text-gray-400"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* 精选推荐 */}
      <main className="flex-1 px-6 space-y-3 overflow-y-auto pb-4 scrollbar-hide">
        <div className="flex justify-between items-end mb-2">
          <h2 className="text-sm font-bold text-gray-800">精选兼职</h2>
          <span className="text-[10px] text-gray-400">基于简历智能推荐</span>
        </div>

        <div className="space-y-3">
          {MOCK_JOBS.filter(j => j.title.includes(searchQuery) || j.company.includes(searchQuery)).map((job) => (
            <motion.div
              layoutId={`job-${job.id}`}
              onClick={() => setSelectedJob(job)}
              key={job.id}
              whileTap={{ scale: 0.98 }}
              className="bg-white border border-gray-100 rounded-2xl p-4 flex justify-between items-center cursor-pointer hover:border-[#4A90E2] transition-colors shadow-sm"
            >
              <div className="space-y-1.5 flex-1 pr-4">
                <div>
                  <h3 className="font-bold text-gray-800 text-[15px]">{job.title}</h3>
                  <p className="text-[11px] text-gray-400">{job.company}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded font-medium">诚信企业</span>
                  <span className="text-[10px] bg-blue-50 text-blue-500 px-2 py-0.5 rounded font-medium">
                    匹配度 {job.match}%
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[#4A90E2] font-bold text-sm">{job.salary}</p>
                <p className="text-[10px] text-gray-300 mt-1 uppercase">Today</p>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* 底部导航栏 */}
      <nav className="h-20 border-t border-gray-100 flex items-center justify-around px-2 bg-white pb-6 shrink-0 relative z-20">
        <div className="flex flex-col items-center space-y-1 text-[#4A90E2]">
          <div className="w-6 h-6 rounded bg-[#4A90E2]/10 flex items-center justify-center">
            <Home size={14} fill="currentColor" />
          </div>
          <span className="text-[10px] font-medium">首页</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-gray-400">
          <Users size={18} />
          <span className="text-[10px]">论坛</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-gray-400 relative">
          <MessageSquare size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full border border-white" />
          <span className="text-[10px]">消息</span>
        </div>
        <div className="flex flex-col items-center space-y-1 text-gray-400">
          <User size={18} />
          <span className="text-[10px]">我的</span>
        </div>
      </nav>

      {/* 详情卡片弹窗 */}
      <AnimatePresence>
        {selectedJob && (
          <div className="absolute inset-0 z-[60] flex flex-col justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedJob(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-t-[32px] p-8 space-y-6 relative shadow-2xl overflow-hidden max-h-[85%]"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{selectedJob.title}</h2>
                  <p className="text-[#4A90E2] font-bold text-lg mt-1">{selectedJob.salary}</p>
                </div>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-4 overflow-y-auto pr-2 max-h-[40vh] scrollbar-hide">
                <section className="space-y-2">
                  <h4 className="font-bold text-gray-800 text-sm tracking-tight flex items-center gap-2">
                    <MapPin size={14} className="text-blue-400" />
                    工作地点
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedJob.location}</p>
                </section>

                <section className="space-y-2">
                  <h4 className="font-bold text-gray-800 text-sm tracking-tight flex items-center gap-2">
                    <Briefcase size={14} className="text-blue-400" />
                    工作详情
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{selectedJob.content}</p>
                </section>

                <div className="bg-[#F2F8FF] p-4 rounded-xl flex items-center gap-3 border border-blue-50">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                    <CheckCircle2 className="text-[#4A90E2]" size={16} />
                  </div>
                  <p className="text-[11px] text-[#4A90E2] font-medium leading-normal">
                    薪资由平台托管，确认到岗后系统自动锁定支付，保障您的合法权益。
                  </p>
                </div>
              </div>

              <button
                onClick={handleApply}
                className="w-full bg-[#4A90E2] text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#4A90E2]/30 active:scale-95 transition-all"
              >
                立即申请
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <motion.div
        initial={false}
        animate={showToast ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        className="absolute top-16 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-2.5 rounded-full text-[11px] font-medium shadow-xl z-[70] pointer-events-none"
      >
        申请成功，薪资已托管至平台
      </motion.div>
    </div>
  );
}
