"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-provider";
import { ArrowRight, LockKeyhole, Database, ShieldAlert } from "lucide-react";

export type AdminModuleKey = "products" | "pricing" | "customers" | "orders" | "deposits" | "reviews";

const copy: Record<AdminModuleKey, {en:string;zh:string;descEn:string;descZh:string;itemsEn:string[];itemsZh:string[]}> = {
  products:{en:"Product management",zh:"商品管理",descEn:"Create, edit, publish and archive marketplace listings.",descZh:"创建、编辑、发布和归档商城商品。",itemsEn:["Product title and description","Category and visibility","Availability and delivery details"],itemsZh:["商品名称与描述","分类与上架状态","库存与交付信息"]},
  pricing:{en:"Pricing management",zh:"价格管理",descEn:"Review product prices and supported currency presentation.",descZh:"管理商品价格及支持的货币显示。",itemsEn:["Base price and currency","Discount configuration","Price change audit trail"],itemsZh:["基础价格与币种","折扣配置","价格修改审计记录"]},
  customers:{en:"Customer management",zh:"客户管理",descEn:"Review customer accounts and account status without exposing secrets.",descZh:"查看客户账户及状态，不暴露敏感信息。",itemsEn:["Customer identity and email","Account status","Support notes with restricted access"],itemsZh:["客户身份与邮箱","账户状态","受限访问的客服备注"]},
  orders:{en:"Order management",zh:"订单管理",descEn:"Inspect order records and operational fulfillment status.",descZh:"查看订单记录及履约状态。",itemsEn:["Order reference and items","Payment status from verified records","Fulfillment status"],itemsZh:["订单编号与商品","来自已验证记录的付款状态","履约状态"]},
  deposits:{en:"Deposit review",zh:"充值审核",descEn:"Review deposit evidence and ledger state. This module does not approve or move funds.",descZh:"查看充值凭证与账本状态。本模块不会批准或转移资金。",itemsEn:["Submitted deposit reference","Verification evidence","Ledger reconciliation status"],itemsZh:["提交的充值编号","核验凭证","账本对账状态"]},
  reviews:{en:"Review management",zh:"评价管理",descEn:"Moderate customer reviews with a traceable decision history.",descZh:"审核客户评价，并保留可追踪的处理记录。",itemsEn:["Review content and rating","Visibility / moderation state","Moderator and decision timestamp"],itemsZh:["评价内容与评分","展示/审核状态","审核人员与处理时间"]},
};

export function AdminHeading({title,subtitle}:{title:string;subtitle:string}) {
  const {language}=useLanguage(); const en=language==="en";
  const zh:Record<string,string>={"ADMIN OVERVIEW":"管理概览","PRODUCTS":"商品管理","PRICING":"价格管理","CUSTOMERS":"客户管理","ORDERS":"订单管理","DEPOSIT REVIEW":"充值审核","REVIEWS":"评价管理"};
  return <div className="admin-page-heading"><span>{title}</span><h1>{en?subtitle:(zh[title]??subtitle)}</h1><p>{en?"Secure administration workspace.":"安全管理工作区。"}</p></div>;
}

export function AdminModuleCard({module,href}:{module:AdminModuleKey;href:string}) {
  const {language}=useLanguage();const en=language==="en";const item=copy[module];
  return <Link className="admin-module-card" href={href}><span className="admin-module-icon"><Database size={19}/></span><span className="admin-module-copy"><b>{en?item.en:item.zh}</b><small>{en?item.descEn:item.descZh}</small><em>{en?"Schema connection required":"需要连接数据库架构"}</em></span><ArrowRight className="admin-module-arrow" size={17}/></Link>;
}

export function AdminDataUnavailable({module}:{module:AdminModuleKey}) {
  const {language}=useLanguage();const en=language==="en";const item=copy[module];
  return <section className="admin-data-state"><div className="admin-state-icon"><ShieldAlert size={25}/></div><span className="admin-state-kicker">{en?"READ-ONLY PLACEHOLDER":"只读占位页面"}</span><h2>{en?item.en:item.zh}</h2><p>{en?item.descEn:item.descZh}</p><div className="admin-data-warning"><LockKeyhole size={16}/><span>{en?"No production database is connected. No customer, order, price, deposit or review records are read or changed.":"尚未连接生产数据库。不会读取或修改客户、订单、价格、充值或评价记录。"}</span></div><h3>{en?"Planned management scope":"计划管理范围"}</h3><ul>{(en?item.itemsEn:item.itemsZh).map((line)=><li key={line}>{line}</li>)}</ul><small>{en?"This screen remains inactive until an isolated V2 schema and reviewed access policies are approved.":"在独立 V2 数据库架构和访问策略通过审核前，此页面保持未启用状态。"}</small></section>;
}
