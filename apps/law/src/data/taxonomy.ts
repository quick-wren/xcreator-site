// Law taxonomy: the full planned index for the law home pages.
// `slug` is null for planned articles (no page yet); live articles link
// to /<lang>/cn/<slug>/.

export type Lang = "zh" | "en";

export interface LText {
  zh: string;
  en: string;
}

export interface TaxonomyItem {
  slug: string | null;
  title: LText;
}

export interface TaxonomyGroup {
  heading: LText;
  intro: LText;
  items: TaxonomyItem[];
}

export interface TaxonomySection {
  id: string;
  heading: LText;
  intro: LText;
  groups: TaxonomyGroup[];
}

export const taxonomy: TaxonomySection[] = [
  {
    id: "cn-law",
    heading: { zh: "中国法", en: "Chinese Law" },
    intro: {
      zh: "以《中华人民共和国民法典》为基础，按法律部门整理中国现行主要法律。先做法商事与数据两条主线，再逐步补齐。",
      en: "Chinese law, organised by branch, starting from the Civil Code. Company & commercial law and data law come first; the rest follows.",
    },
    groups: [
      {
        heading: { zh: "民法典", en: "Civil Code" },
        intro: {
          zh: "2020 年通过，2021 年 1 月 1 日施行，共七编 1260 条。",
          en: "Adopted in 2020, in force 1 January 2021; seven books, 1,260 articles.",
        },
        items: [
          {
            slug: "civil-code-contract",
            title: { zh: "民法典合同编概述", en: "Contract Book — Overview" },
          },
          {
            slug: "civil-code-property-rights",
            title: { zh: "民法典物权编概述", en: "Property Rights Book — Overview" },
          },
          {
            slug: "civil-code-tort-liability",
            title: { zh: "民法典侵权责任编概述", en: "Tort Liability Book — Overview" },
          },
          {
            slug: "civil-code-personality-rights",
            title: { zh: "民法典人格权编概述", en: "Personality Rights Book — Overview" },
          },
          {
            slug: "civil-code-marriage-family",
            title: { zh: "民法典婚姻家庭编概述", en: "Marriage and Family Book — Overview" },
          },
          {
            slug: "property-management-dispute-cases-2026-batch2",
            title: {
              zh: "涉物业纠纷典型案例（第二批，2026 年 12 月发布）",
              en: "Property Management Disputes: Second Batch of Typical Cases (December 2026)",
            },
          },
        ],
      },
      {
        heading: { zh: "公司法与商事", en: "Company & Commercial Law" },
        intro: {
          zh: "公司、证券与市场秩序。",
          en: "Companies, securities and market order.",
        },
        items: [
          {
            slug: "company-law-2023",
            title: {
              zh: "新《公司法》要点（2023 年修订）",
              en: "Revised Company Law (2023) — Key Points",
            },
          },
          {
            slug: "private-economy-promotion-law",
            title: {
              zh: "民营经济促进法概述",
              en: "Private Economy Promotion Law — Overview",
            },
          },
          {
            slug: "insider-trading-interpretation-2026",
            title: {
              zh: "内幕交易司法解释（2026 年修正）概述",
              en: "Insider Trading Interpretation (2026 Revision) — Overview",
            },
          },
          {
            slug: "securities-law",
            title: { zh: "证券法概述", en: "Securities Law — Overview" },
          },
          {
            slug: "anti-unfair-competition-law-2025",
            title: {
              zh: "反不正当竞争法概述（2025 年修订）",
              en: "Anti-Unfair Competition Law — Overview (2025 Revision)",
            },
          },
          {
            slug: "e-commerce-law",
            title: { zh: "电子商务法概述", en: "E-Commerce Law — Overview" },
          },
          {
            slug: "trademark-guiding-cases-batch-50-2026",
            title: {
              zh: "最高法第 50 批指导性案例：商标注册与保护",
              en: "SPC Guiding Cases Batch 50: Trademark Registration and Protection",
            },
          },
          {
            slug: "financial-security-guiding-cases-286-291-2026",
            title: {
              zh: "维护金融安全指导性案例（286—291 号）",
              en: "Financial-Security Guiding Cases (Nos. 286-291)",
            },
          },
          {
            slug: "trademark-law-time-effect-interpretation-2026",
            title: {
              zh: "商标法时间效力司法解释",
              en: "Trademark Law Temporal-Effect Interpretation",
            },
          },
          {
            slug: "trademark-law-2026-revision",
            title: {
              zh: "新修订《商标法》概述（2027 年施行）",
              en: "Revised Trademark Law — Overview (Effective 2027)",
            },
          },
        ],
      },
      {
        heading: { zh: "数据与网络", en: "Data & Internet" },
        intro: {
          zh: "个人信息、数据安全与网络安全三部曲。",
          en: "Personal information, data security and cybersecurity.",
        },
        items: [
          {
            slug: "pipl-cross-border",
            title: {
              zh: "个人信息保护法与数据出境",
              en: "PIPL and Cross-Border Data Transfer",
            },
          },
          {
            slug: "data-security-law",
            title: { zh: "数据安全法概述", en: "Data Security Law — Overview" },
          },
          {
            slug: "cybersecurity-law",
            title: { zh: "网络安全法概述（2025 年修正）", en: "Cybersecurity Law — Overview (2025 Amendment)" },
          },
        ],
      },
      {
        heading: { zh: "劳动与社会", en: "Labour & Social" },
        intro: { zh: "用工与劳动者保护。", en: "Employment and worker protection." },
        items: [
          {
            slug: "labour-law-overview",
            title: { zh: "劳动法概述", en: "Labour Law — Overview" },
          },
          {
            slug: "labor-contract-law",
            title: { zh: "劳动合同法概述", en: "Labour Contract Law — Overview" },
          },
          {
            slug: "work-safety-hazard-regulation-2027",
            title: {
              zh: "《生产安全事故隐患排查治理条例》概述（2027 年施行）",
              en: "Work Safety Hazard Regulation — Overview (Effective 2027)",
            },
          },
          {
            slug: "tcm-traditional-knowledge-regulation-2027",
            title: {
              zh: "《中医药传统知识保护条例》概述（2027 年施行）",
              en: "Regulations on Traditional Knowledge of TCM — Overview (Effective 2027)",
            },
          },
        ],
      },
      {
        heading: { zh: "刑法与合规", en: "Criminal & Compliance" },
        intro: { zh: "经济犯罪与行政合规。", en: "Economic crime and administrative compliance." },
        items: [
          {
            slug: "economic-crime-overview",
            title: { zh: "经济犯罪概述", en: "Economic Crime — Overview" },
          },
          {
            slug: "administrative-penalty-law",
            title: { zh: "行政处罚法概述", en: "Administrative Penalty Law — Overview" },
          },
          {
            slug: "money-laundering-typical-cases-2026",
            title: {
              zh: "洗钱犯罪典型案例（2026 年 12 月发布）",
              en: "Typical Cases on Money Laundering (December 2026)",
            },
          },
          {
            slug: "anti-doping-interpretation-2026",
            title: {
              zh: "妨害兴奋剂管理司法解释（2026 年）概述",
              en: "Anti-Doping Criminal Interpretation (2026) — Overview",
            },
          },
          {
            slug: "cross-border-ecommerce-smuggling-cases-2026",
            title: {
              zh: "跨境电商走私典型案例（2026 年 12 月发布）",
              en: "Cross-Border E-Commerce Smuggling — Typical Cases (December 2026)",
            },
          },
          {
            slug: "anti-espionage-law-implementation-regulation-2027",
            title: {
              zh: "反间谍法实施条例概述（2027 年施行）",
              en: "Anti-Espionage Law Implementation Regulations — Overview (Effective 2027)",
            },
          },
          {
            slug: "financial-dispute-mediation-cases-2026",
            title: {
              zh: "金融纠纷多元化解典型案例（2026 年 12 月发布）",
              en: "Diversified Resolution of Financial Disputes — Typical Cases (December 2026)",
            },
          },
        ],
      },
      {
        heading: { zh: "公益诉讼", en: "Public Interest Litigation" },
        intro: {
          zh: "检察机关为维护国家利益和社会公共利益提起的诉讼。",
          en: "Litigation brought by procuratorates to protect national and public interests.",
        },
        items: [
          {
            slug: "procuratorial-public-interest-litigation-law",
            title: {
              zh: "检察公益诉讼法概述",
              en: "Procuratorial Public Interest Litigation Law — Overview",
            },
          },
          {
            slug: "minors-public-interest-litigation-cases-2026",
            title: {
              zh: "未成年人保护民事公益诉讼典型案例（2026 年 12 月发布）",
              en: "Typical Cases on Civil Public Interest Litigation for Minors (December 2026)",
            },
          },
        ],
      },
      {
        heading: { zh: "涉外法律", en: "Foreign-Related Law" },
        intro: { zh: "外资、贸易与涉外管制。", en: "Foreign investment, trade and controls." },
        items: [
          {
            slug: "foreign-investment-law",
            title: { zh: "外商投资法概述", en: "Foreign Investment Law — Overview" },
          },
          {
            slug: "anti-foreign-sanctions-law",
            title: { zh: "反外国制裁法概述", en: "Anti-Foreign Sanctions Law — Overview" },
          },
          {
            slug: "export-control-list-removal-2026",
            title: {
              zh: "出口管制管控名单的列入与移出",
              en: "Export Control List — Listing and Removal",
            },
          },
          {
            slug: "foreign-related-civil-relations-interpretation-3-2026",
            title: {
              zh: "涉外民事关系法律适用法解释（三）概述（2027 年施行）",
              en: "Interpretation (III) on Choice of Law for Foreign-Related Civil Relationships — Overview (Effective 2027)",
            },
          },
        ],
      },
    ],
  },
  {
    id: "p5-law",
    heading: { zh: "五常商务法", en: "P5 Business Law" },
    intro: {
      zh: "联合国安理会五个常任理事国的商务相关法律概览，供跨境对比参考。以外文官方文本为准，中文为译述。",
      en: "Business-law overviews for the five permanent members of the UN Security Council, for cross-border comparison. The original-language official text governs; Chinese is a rendering.",
    },
    groups: [
      {
        heading: { zh: "美国", en: "United States" },
        intro: {
          zh: "联邦与州两级立法，商事以特拉华州最为重要。",
          en: "Federal and state law; Delaware dominates corporate practice.",
        },
        items: [
          {
            slug: "delaware-corporate-law-overview",
            title: { zh: "特拉华公司法概述", en: "Delaware Corporate Law — Overview" },
          },
          {
            slug: null,
            title: { zh: "统一商法典：合同与销售", en: "UCC — Contracts and Sales" },
          },
          {
            slug: null,
            title: { zh: "联邦证券法概述", en: "Federal Securities Law — Overview" },
          },
        ],
      },
      {
        heading: { zh: "英国", en: "United Kingdom" },
        intro: {
          zh: "普通法传统，脱欧后规则仍在演变。",
          en: "Common-law tradition; post-Brexit rules still evolving.",
        },
        items: [
          {
            slug: null,
            title: { zh: "《2006 年公司法》概述", en: "Companies Act 2006 — Overview" },
          },
          {
            slug: null,
            title: { zh: "合同法概述", en: "Contract Law — Overview" },
          },
          {
            slug: "uk-gdpr-overview",
            title: { zh: "UK GDPR 概述", en: "UK GDPR — Overview" },
          },
        ],
      },
      {
        heading: { zh: "法国", en: "France" },
        intro: {
          zh: "成文法传统，欧盟规则直接适用。",
          en: "Civil-law tradition; EU rules apply directly.",
        },
        items: [
          {
            slug: null,
            title: { zh: "《民法典》概述", en: "Code civil — Overview" },
          },
          {
            slug: null,
            title: { zh: "《商法典》概述", en: "Code de commerce — Overview" },
          },
          {
            slug: null,
            title: { zh: "RGPD（欧盟数据法）概述", en: "RGPD / GDPR — Overview" },
          },
        ],
      },
      {
        heading: { zh: "俄罗斯", en: "Russia" },
        intro: {
          zh: "成文法传统，数据本地化要求严格。",
          en: "Civil-law tradition; strict data-localisation rules.",
        },
        items: [
          {
            slug: null,
            title: { zh: "《民法典》概述", en: "Civil Code — Overview" },
          },
          {
            slug: null,
            title: { zh: "公司法概述", en: "Company Law — Overview" },
          },
          {
            slug: null,
            title: { zh: "152-FZ 个人数据法概述", en: "Federal Law 152-FZ on Personal Data" },
          },
        ],
      },
    ],
  },
];
