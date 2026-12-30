(() => {
  "use strict";
  const zhToEn = {
    "全球优质AI服务 · 一站式购买平台":"Premium AI services · One-stop marketplace",
    "搜索 AI 产品、服务或品牌...":"Search AI products, services or brands...",
    "AI聊天":"AI Chat","AI绘画":"AI Image","AI视频":"AI Video","AI音乐":"AI Music",
    "办公效率":"Productivity","开发工具":"Developer Tools","云服务":"Cloud Services",
    "自动化":"Automation","存储备份":"Storage & Backup","更多":"More",
    "热门推荐":"Popular Products","全球热门 AI 产品 · 正品保障 · 即买即用":"Popular AI products · Clear terms · Easy ordering",
    "查看全部 ›":"View all ›","正在加载热门产品…":"Loading popular products…",
    "企业定制方案":"Business Solutions","为企业而生":"For Businesses",
    "一站式 AI 解决方案 · 助力企业数字化转型":"AI solutions to support your digital transformation",
    "♢ 专属方案":"♢ Custom plans","♧ 批量采购":"♧ Bulk orders",
    "▣ 专业支持":"▣ Expert support","▤ 灵活结算":"▤ Flexible options",
    "立即咨询 →":"Contact us →","正品保障":"Trusted Products","官方授权 正规渠道":"Authorized and legitimate channels",
    "快速交付":"Fast Delivery","自动发货 即买即用":"Prompt delivery · Easy to get started",
    "售后支持":"After-sales Support","专业团队 7×24小时":"Professional support",
    "全球服务":"Global Service","服务全球用户":"Serving customers worldwide",
    "加入我们的 Telegram 社群":"Join our Telegram community",
    "获取最新优惠 · 产品资讯 · 使用教程 · 专属客服":"Offers · Product updates · Guides · Customer support",
    "立即加入 →":"Join now →","首页":"Home","分类":"Categories","产品":"Products",
    "订单":"Orders","我的":"Account","通知":"Notifications","购物车":"Cart",
    "暂时缺货":"Currently unavailable","立即购买 →":"Buy now →","联系咨询 →":"Ask us →",
    "月度方案":"Monthly plan","推荐":"Featured","热门":"Popular"
  };
  const enToZh = Object.fromEntries(Object.entries(zhToEn).map(([zh,en])=>[en,zh]));
  const attrMap = {"通知":"Notifications","购物车":"Cart"};
  const getLang = () => {
    try { return localStorage.getItem("eva-language") === "en" ? "en" : "zh"; }
    catch { return "zh"; }
  };
  const originals = new WeakMap();
  function translateTextNode(node, lang) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const original = originals.get(node);
    const key = original.trim();
    const translated = lang === "en" ? zhToEn[key] : enToZh[key];
    if (translated) {
      const start = original.match(/^\s*/)?.[0] || "";
      const end = original.match(/\s*$/)?.[0] || "";
      node.nodeValue = start + translated + end;
    } else node.nodeValue = original;
  }
  function translateTree(root, lang) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/i.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) translateTextNode(node, lang);
    root.querySelectorAll?.("input[placeholder],button[aria-label]").forEach(el => {
      if (el.hasAttribute("placeholder")) {
        const current = el.getAttribute("placeholder");
        const original = el.dataset.evaOriginalPlaceholder || current;
        el.dataset.evaOriginalPlaceholder = original;
        el.setAttribute("placeholder", lang === "en" ? (zhToEn[original] || original) : (enToZh[original] || original));
      }
      if (el.hasAttribute("aria-label")) {
        const current = el.getAttribute("aria-label");
        const original = el.dataset.evaOriginalAria || current;
        el.dataset.evaOriginalAria = original;
        el.setAttribute("aria-label", lang === "en" ? (zhToEn[original] || original) : (enToZh[original] || original));
      }
    });
  }
  function applyLanguage(lang) {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    translateTree(document.body, lang);
    document.title = lang === "en" ? "EVA AI MARKET | Global AI Services" : "EVA AI 市场｜全球优质 AI 服务";
    const toggle = document.getElementById("eva-language-toggle");
    if (toggle) {
      toggle.textContent = lang === "en" ? "中文" : "EN";
      toggle.setAttribute("aria-label", lang === "en" ? "Switch to Chinese" : "Switch to English");
      toggle.setAttribute("aria-pressed", String(lang === "en"));
    }
  }
  function mount() {
    const actions = document.querySelector(".head-actions");
    if (!actions || document.getElementById("eva-language-toggle")) return;
    const style = document.createElement("style");
    style.textContent = ".eva-language-toggle{height:31px;min-width:43px;padding:0 9px;border:1px solid #dbe8f6;border-radius:16px;background:#fff;color:#176bc2;font-size:11px;font-weight:850;cursor:pointer;box-shadow:0 4px 12px rgba(46,105,171,.07)}.eva-language-toggle:focus-visible{outline:3px solid rgba(22,136,255,.25);outline-offset:2px}";
    document.head.appendChild(style);
    const button = document.createElement("button");
    button.type = "button";
    button.id = "eva-language-toggle";
    button.className = "eva-language-toggle";
    button.addEventListener("click", () => {
      const next = getLang() === "en" ? "zh" : "en";
      try { localStorage.setItem("eva-language", next); } catch {}
      applyLanguage(next);
    });
    actions.prepend(button);
    applyLanguage(getLang());
    const observer = new MutationObserver(records => {
      const lang = getLang();
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node.nodeType === Node.TEXT_NODE) translateTextNode(node, lang);
          else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node, lang);
        }
      }
    });
    observer.observe(document.body, {childList:true,subtree:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, {once:true});
  else mount();
})();