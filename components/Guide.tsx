import React from 'react';
import { Apple, Moon, ShieldCheck, AlertCircle } from 'lucide-react';

export const Guide: React.FC = () => {
  const sections = [
    {
        title: "没食欲时怎么吃",
        icon: Apple,
        color: "text-emerald-600",
        bg: "bg-emerald-50",
        content: [
            "蛋白质优先: 因为吃得少，每一口都很重要。优先选择希腊酸奶、鸡蛋或蛋白粉。",
            "液体热量: 如果咀嚼困难，骨头汤和奶昔是你最好的朋友。",
            "小份量: 使用甜点盘。面对大量食物可能会引发恶心感。",
            "避免油腻: 油炸食物会加重 GLP-1 药物引起的腹胀等副作用。"
        ]
    },
    {
        title: "睡眠卫生",
        icon: Moon,
        color: "text-indigo-600",
        bg: "bg-indigo-50",
        content: [
            "凉爽的房间: 保持卧室温度在 18-20°C 左右。",
            "甘氨酸镁: 通常有助于放松（请咨询你的医生）。",
            "睡前30分钟不看手机: 蓝光会干扰褪黑素分泌。",
            "规律作息: 尽量每天在同一时间睡觉。"
        ]
    },
    {
        title: "医美与皮肤修复",
        icon: ShieldCheck,
        color: "text-rose-600",
        bg: "bg-rose-50",
        content: [
            "补水是关键: 药物会让你脱水，使皮肤看起来暗沉。多喝含电解质的水。",
            "防晒: 激光/刷酸后，SPF 50 是必须的。",
            "胶原蛋白: 考虑补充胶原蛋白，在减肥期间支持皮肤弹性。",
            "温和护肤: 术后 5-7 天内避免使用视黄醇（A醇）。"
        ]
    }
  ];

  return (
    <div className="p-4 pb-24 space-y-6">
      <h1 className="text-2xl font-serif text-slate-800 px-2">修复指南</h1>
      
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start space-x-3">
        <AlertCircle className="text-amber-500 flex-shrink-0 mt-0.5" size={20} />
        <p className="text-sm text-amber-800">
            记住：虽然你想减肥，但<span className="font-bold">过度节食</span>会降低新陈代谢并导致脱发。为了好气色而进食。
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section, idx) => (
            <div key={idx} className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
                <div className={`flex items-center space-x-3 mb-4 ${section.color}`}>
                    <div className={`p-2 rounded-xl ${section.bg}`}>
                        <section.icon size={24} />
                    </div>
                    <h3 className="font-semibold text-lg">{section.title}</h3>
                </div>
                <ul className="space-y-3">
                    {section.content.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2 text-sm text-slate-600 leading-relaxed">
                            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${section.bg.replace('bg-', 'bg-opacity-100 bg-')} flex-shrink-0`} />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        ))}
      </div>
    </div>
  );
};