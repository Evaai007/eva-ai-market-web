import { Bot, Cloud, Code2, Image as ImageIcon, Video, Zap } from "lucide-react";

export const categories = [
  { id: "all", zh: "全部商品", en: "All products" },
  { id: "chat", zh: "AI 聊天", en: "AI chat" },
  { id: "image", zh: "AI 绘画", en: "AI image" },
  { id: "video", zh: "AI 视频", en: "AI video" },
  { id: "productivity", zh: "办公效率", en: "Productivity" },
  { id: "developer", zh: "开发工具", en: "Developer tools" },
  { id: "cloud", zh: "云服务", en: "Cloud services" },
] as const;

export const catalogProducts = [
  { slug: "ai-assistant-pro", category: "chat", name: "AI Assistant Pro", zh: "AI 智能助手", description: "Explore AI assistant subscriptions and services.", descriptionZh: "探索 AI 助手订阅与相关服务。", Icon: Bot, badge: "Featured", badgeZh: "精选", details: ["Product options will be published here.", "Availability is confirmed before purchase.", "Support is available through the official support channel."], detailsZh: ["商品选项将在此处公布。", "购买前将确认实际库存。", "可通过官方客服渠道获得支持。"] },
  { slug: "ai-creative-studio", category: "image", name: "AI Creative Studio", zh: "AI 创意设计", description: "Discover tools for image generation and creative workflows.", descriptionZh: "探索图像生成与创意工作流程工具。", Icon: ImageIcon, badge: "Creative", badgeZh: "创意", details: ["Supported features depend on the selected plan.", "Product terms are shown before checkout.", "Digital delivery instructions are provided after a verified order."], detailsZh: ["支持功能取决于所选方案。", "商品条款将在结账前展示。", "订单验证后提供数字交付说明。"] },
  { slug: "ai-video-studio", category: "video", name: "AI Video Studio", zh: "AI 视频工具", description: "Explore digital tools for AI-assisted video creation.", descriptionZh: "探索 AI 视频创作数字工具。", Icon: Video, badge: "Video", badgeZh: "视频", details: ["Features and usage limits vary by product.", "Review the plan description before ordering.", "Delivery status is visible in your account."], detailsZh: ["功能与使用限制因商品而异。", "下单前请查看方案说明。", "交付状态可在账户中查看。"] },
  { slug: "cloud-services", category: "cloud", name: "Cloud Services", zh: "云端服务", description: "Browse cloud infrastructure and digital service options.", descriptionZh: "浏览云基础设施与数字服务选项。", Icon: Cloud, badge: "Cloud", badgeZh: "云服务", details: ["Regions and service limits are product-specific.", "No service is activated before order verification.", "Support details are included with each listing."], detailsZh: ["地区与服务限制因商品而异。", "订单验证前不会激活服务。", "每个商品均附有支持信息。"] },
  { slug: "developer-toolkit", category: "developer", name: "Developer Toolkit", zh: "开发者工具", description: "Find developer-focused software and productivity utilities.", descriptionZh: "查找面向开发者的软件与效率工具。", Icon: Code2, badge: "Developer", badgeZh: "开发", details: ["Compatibility is listed for each available item.", "Access requirements are disclosed before purchase.", "Digital delivery is tracked in order history."], detailsZh: ["每个商品都会列出兼容性信息。", "购买前会说明访问要求。", "数字交付可在订单记录中追踪。"] },
  { slug: "productivity-suite", category: "productivity", name: "Productivity Suite", zh: "效率办公套件", description: "Discover tools for work, collaboration, and productivity.", descriptionZh: "探索办公、协作与效率工具。", Icon: Zap, badge: "Productivity", badgeZh: "效率", details: ["Included features depend on the selected edition.", "Subscription duration is stated on the listing.", "Renewal terms are disclosed before checkout."], detailsZh: ["包含功能取决于所选版本。", "订阅期限会在商品页面注明。", "续订条款将在结账前说明。"] },
] as const;

export type CatalogProduct = (typeof catalogProducts)[number];
