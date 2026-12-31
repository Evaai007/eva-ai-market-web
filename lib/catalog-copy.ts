import type { Language } from "@/app/components/language-provider";
const categories: Record<string,string> = {
  "Claude Accounts":"Claude 账户","Cloud & AI Accounts":"云与 AI 账户","AWS Cloud Accounts":"AWS 云账户","ChatGPT Plans":"ChatGPT 套餐","Gemini Plans":"Gemini 套餐","Grok AI Plans":"Grok AI 套餐","Claude Plans":"Claude 套餐","Telegram Premium":"Telegram Premium","Creative Tools":"创意工具","Developer AI":"开发者 AI","API & Credits":"API 与额度","AI Video":"AI 视频","AI Audio":"AI 音频","AI Marketing":"AI 营销","SEO":"SEO","Automation":"自动化","Productivity":"效率工具"
};
const bengaliCategories: Record<string,string> = {"Claude Accounts":"Claude অ্যাকাউন্ট","Cloud & AI Accounts":"Cloud ও AI অ্যাকাউন্ট","AWS Cloud Accounts":"AWS Cloud অ্যাকাউন্ট","ChatGPT Plans":"ChatGPT প্ল্যান","Gemini Plans":"Gemini প্ল্যান","Grok AI Plans":"Grok AI প্ল্যান","Claude Plans":"Claude প্ল্যান","Telegram Premium":"Telegram Premium","Creative Tools":"ক্রিয়েটিভ টুলস","Developer AI":"ডেভেলপার AI","API & Credits":"API ও ক্রেডিট","AI Video":"AI ভিডিও","AI Audio":"AI অডিও","AI Marketing":"AI মার্কেটিং","SEO":"SEO","Automation":"অটোমেশন","Productivity":"প্রোডাক্টিভিটি"};
const chineseExact: Record<string,string> = {"Bedrock access included":"包含 Bedrock 访问权限","Official individual plan":"官方个人套餐","Official Plus plan · Expanded access":"官方 Plus 套餐 · 更多使用权限","Official business workspace plan":"官方企业工作区套餐","Official enterprise workspace plan":"官方企业版工作区套餐","Official Google account plan":"官方 Google 账户套餐","Premium creative AI plan":"高级创意 AI 套餐","Official multi-model API service":"官方多模型 API 服务","Official model API service":"官方模型 API 服务","Official AI inference API":"官方 AI 推理 API","Official Claude Pro individual subscription":"官方 Claude Pro 个人订阅","Official Claude individual plan for everyday use":"适合日常使用的官方 Claude 个人套餐"};
const bengaliExact: Record<string,string> = {"Bedrock access included":"Bedrock অ্যাক্সেস অন্তর্ভুক্ত","Official individual plan":"অফিশিয়াল ব্যক্তিগত প্ল্যান","Official Plus plan · Expanded access":"অফিশিয়াল Plus প্ল্যান · বর্ধিত অ্যাক্সেস","Official business workspace plan":"অফিশিয়াল বিজনেস ওয়ার্কস্পেস প্ল্যান","Official enterprise workspace plan":"অফিশিয়াল এন্টারপ্রাইজ ওয়ার্কস্পেস প্ল্যান","Official Google account plan":"অফিশিয়াল Google অ্যাকাউন্ট প্ল্যান","Premium creative AI plan":"প্রিমিয়াম ক্রিয়েটিভ AI প্ল্যান","Official multi-model API service":"অফিশিয়াল মাল্টি-মডেল API সার্ভিস","Official model API service":"অফিশিয়াল মডেল API সার্ভিস","Official AI inference API":"অফিশিয়াল AI ইনফারেন্স API","Official Claude Pro individual subscription":"অফিশিয়াল Claude Pro ব্যক্তিগত সাবস্ক্রিপশন","Official Claude individual plan for everyday use":"দৈনন্দিন ব্যবহারের জন্য অফিসিয়াল Claude ব্যক্তিগত প্ল্যান"};
export function localizeCategory(value: string|null|undefined, language: Language) {
  const key = String(value || "Digital service");
  return language === "bn" ? bengaliCategories[key] || key : language === "zh" ? categories[key] || key : key;
}
export function localizeDescription(value: string|null|undefined, language: Language) {
  const text = String(value || "");
  if (!text) return text;
  if (language === "zh") {
    if (chineseExact[text]) return chineseExact[text];
    const months = text.match(/^(\d+)\s+Months?\s+·\s+(.+)$/i);
    if (months) return months[1] + " 个月 · " + months[2].replace(/Premium subscription/i,"高级订阅").replace(/Pro subscription/i,"Pro 订阅");
    const days = text.match(/^(\d+)\s+Days?\s+·\s+(.+)$/i);
    if (days) return days[1] + " 天 · " + days[2].replace(/Premium Grok AI access/i,"Grok AI 高级访问").replace(/Premium subscription/i,"高级订阅");
    return text.replace(/^Official /i,"官方").replace(/ access included/gi,"访问权限已包含").replace(/ individual plan/gi,"个人套餐").replace(/ subscription/gi,"订阅").replace(/ credits \/ month/gi,"额度 / 月").replace(/ Days/gi," 天").replace(/ Month/gi," 个月");
  }
  if (language !== "bn") return text;
  if (bengaliExact[text]) return bengaliExact[text];
  const month = text.match(/^(\d+)\s+Months?\s+·\s+(.+)$/i);
  if (month) return month[1] + " মাস · " + month[2].replace(/Premium subscription/i,"প্রিমিয়াম সাবস্ক্রিপশন").replace(/Pro subscription/i,"Pro সাবস্ক্রিপশন");
  const days = text.match(/^(\d+)\s+Days?\s+·\s+(.+)$/i);
  if (days) return days[1] + " দিন · " + days[2].replace(/Premium Grok AI access/i,"Premium Grok AI অ্যাক্সেস").replace(/Premium subscription/i,"প্রিমিয়াম সাবস্ক্রিপশন");
  const usage = text.match(/^(\d+)\s+Month\s+·\s+(\d+)x usage$/i);
  if (usage) return usage[1] + " মাস · " + usage[2] + " গুণ ব্যবহার";
  return text.replace(/^Official /i,"অফিশিয়াল ").replace(/ access included/gi," অ্যাক্সেস অন্তর্ভুক্ত").replace(/ individual plan/gi," ব্যক্তিগত প্ল্যান").replace(/ subscription/gi," সাবস্ক্রিপশন").replace(/ credits \/ month/gi," ক্রেডিট / মাস").replace(/ Days/gi," দিন").replace(/ Month/gi," মাস");
}
