export interface Author {
  name: string;
  avatar: string;
}

export interface Article {
  id: number;
  title: string;
  summary: string;
  date: string;
  author: Author;
  thumbnail: string;
  category: string;
  readTime: string;
}

export interface Issue {
  id: number;
  title: string;
  summary: string;
  date: string;
  author: Author;
  thumbnail: string;
  issueNumber: string;
}

export interface Report {
  id: number;
  title: string;
  summary: string;
  date: string;
  authors: Author[];
  thumbnail: string;
  tag: string;
}

export const articles: Article[] = [
  {
    id: 1,
    title: "The Institutional Case for Bitcoin in 2026: Portfolio Allocation Strategies",
    summary: "As sovereign wealth funds and pension managers increasingly look to digital assets, we examine the evolving frameworks for institutional Bitcoin allocation and the risk-adjusted return profiles that are driving adoption.",
    date: "April 1, 2026",
    author: { name: "Marcus Chen", avatar: "https://i.pravatar.cc/40?img=11" },
    thumbnail: "https://picsum.photos/seed/btc2026/800/500",
    category: "Macro",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Ethereum's Restaking Ecosystem: Risks and Opportunities in EigenLayer",
    summary: "A deep-dive into the mechanics of restaking protocols and how they redistribute systemic risk across the Ethereum validator set.",
    date: "March 29, 2026",
    author: { name: "Sofia Ramirez", avatar: "https://i.pravatar.cc/40?img=5" },
    thumbnail: "https://picsum.photos/seed/eigen/800/500",
    category: "DeFi",
    readTime: "12 min read",
  },
  {
    id: 3,
    title: "Layer 2 Wars: Comparing Arbitrum, Optimism, and Base in Q1 2026",
    summary: "On-chain metrics tell a nuanced story about which L2s are winning the developer and user mindshare battle heading into the bull cycle.",
    date: "March 27, 2026",
    author: { name: "James Park", avatar: "https://i.pravatar.cc/40?img=15" },
    thumbnail: "https://picsum.photos/seed/l2wars/800/500",
    category: "Infrastructure",
    readTime: "10 min read",
  },
  {
    id: 4,
    title: "Stablecoin Regulation: How MiCA is Reshaping the European Crypto Market",
    summary: "The Markets in Crypto-Assets regulation is now fully in force. We analyze the winners, losers, and the long-term structural shifts for stablecoin issuers.",
    date: "March 25, 2026",
    author: { name: "Elena Volkov", avatar: "https://i.pravatar.cc/40?img=9" },
    thumbnail: "https://picsum.photos/seed/mica/800/500",
    category: "Regulation",
    readTime: "9 min read",
  },
  {
    id: 5,
    title: "DePIN's Quiet Revolution: The Networks Building Real-World Infrastructure",
    summary: "Decentralized Physical Infrastructure Networks are moving from speculation to utility. Here's which projects are generating genuine revenue.",
    date: "March 22, 2026",
    author: { name: "Aiden Moore", avatar: "https://i.pravatar.cc/40?img=3" },
    thumbnail: "https://picsum.photos/seed/depin/800/500",
    category: "Emerging",
    readTime: "7 min read",
  },
  {
    id: 6,
    title: "The MEV Landscape Post-PBS: Who Captures Value on Ethereum?",
    summary: "Proposer-Builder Separation has matured. We map out the current MEV supply chain and quantify value extraction across the stack.",
    date: "March 19, 2026",
    author: { name: "Marcus Chen", avatar: "https://i.pravatar.cc/40?img=11" },
    thumbnail: "https://picsum.photos/seed/mev/800/500",
    category: "Technical",
    readTime: "14 min read",
  },
  {
    id: 7,
    title: "AI x Crypto: Separating Signal from Noise in the Agent Economy",
    summary: "The convergence of AI agents and onchain infrastructure is generating enormous hype. We cut through the noise to identify genuine use cases with staying power.",
    date: "March 16, 2026",
    author: { name: "Sofia Ramirez", avatar: "https://i.pravatar.cc/40?img=5" },
    thumbnail: "https://picsum.photos/seed/aicrypto/800/500",
    category: "AI x Crypto",
    readTime: "11 min read",
  },
  {
    id: 8,
    title: "Onchain Derivatives: The Maturation of Decentralized Perpetuals",
    summary: "Decentralized perpetual exchanges have crossed $1T in annualized volume. A structural analysis of fee models, liquidity mechanics, and competitive moats.",
    date: "March 13, 2026",
    author: { name: "James Park", avatar: "https://i.pravatar.cc/40?img=15" },
    thumbnail: "https://picsum.photos/seed/perps/800/500",
    category: "DeFi",
    readTime: "13 min read",
  },
];

export const issues: Issue[] = [
  {
    id: 1,
    issueNumber: "#042",
    title: "The Liquidity Drought: Why Capital is Sitting on the Sidelines",
    summary: "We examine the macro conditions keeping institutional capital out of crypto and the catalysts that could trigger a regime change.",
    date: "April 1, 2026",
    author: { name: "Marcus Chen", avatar: "https://i.pravatar.cc/40?img=11" },
    thumbnail: "https://picsum.photos/seed/issue42/600/400",
  },
  {
    id: 2,
    issueNumber: "#041",
    title: "Solana's Firedancer: A Technical Deep Dive into the New Validator Client",
    summary: "Jump Crypto's Firedancer client is live on mainnet. We break down the architecture and what it means for Solana's throughput ceiling.",
    date: "March 25, 2026",
    author: { name: "Elena Volkov", avatar: "https://i.pravatar.cc/40?img=9" },
    thumbnail: "https://picsum.photos/seed/issue41/600/400",
  },
  {
    id: 3,
    issueNumber: "#040",
    title: "The Real Yield Thesis: Which Protocols Actually Deliver",
    summary: "Real yield was a buzzword — now it's a measurable KPI. We score the top DeFi protocols on sustainable yield generation.",
    date: "March 18, 2026",
    author: { name: "Aiden Moore", avatar: "https://i.pravatar.cc/40?img=3" },
    thumbnail: "https://picsum.photos/seed/issue40/600/400",
  },
  {
    id: 4,
    issueNumber: "#039",
    title: "Tokenizing Everything: The State of Real-World Asset Protocols",
    summary: "From T-bills to private credit, tokenized RWAs have reached $50B in total value. We map the competitive landscape and regulatory outlook.",
    date: "March 11, 2026",
    author: { name: "Sofia Ramirez", avatar: "https://i.pravatar.cc/40?img=5" },
    thumbnail: "https://picsum.photos/seed/issue39/600/400",
  },
  {
    id: 5,
    issueNumber: "#038",
    title: "NFT Markets in 2026: Niche, Utility-First, and Quietly Growing",
    summary: "The speculative NFT bubble has long deflated. What remains is a more focused ecosystem built around genuine utility and loyal communities.",
    date: "March 4, 2026",
    author: { name: "James Park", avatar: "https://i.pravatar.cc/40?img=15" },
    thumbnail: "https://picsum.photos/seed/issue38/600/400",
  },
  {
    id: 6,
    issueNumber: "#037",
    title: "Cross-Chain Bridges in 2026: Security, Liquidity, and the Interop Endgame",
    summary: "After years of exploits, the bridge ecosystem has matured. We assess the security models and economic sustainability of the leading protocols.",
    date: "February 25, 2026",
    author: { name: "Marcus Chen", avatar: "https://i.pravatar.cc/40?img=11" },
    thumbnail: "https://picsum.photos/seed/issue37/600/400",
  },
];

export const reports: Report[] = [
  {
    id: 1,
    title: "State of DeFi Q1 2026: Volume, Revenue, and Protocol Metrics",
    summary: "Our comprehensive quarterly analysis of decentralized finance, covering DEX volume trends, lending market dynamics, and protocol revenue benchmarks across all major chains.",
    date: "March 31, 2026",
    authors: [
      { name: "Marcus Chen", avatar: "https://i.pravatar.cc/40?img=11" },
      { name: "Sofia Ramirez", avatar: "https://i.pravatar.cc/40?img=5" },
      { name: "James Park", avatar: "https://i.pravatar.cc/40?img=15" },
    ],
    thumbnail: "https://picsum.photos/seed/report1/900/600",
    tag: "Quarterly Report",
  },
  {
    id: 2,
    title: "Bitcoin Macro Outlook 2026: Cycle Analysis and Price Modeling",
    summary: "An institutional-grade analysis of Bitcoin's current market cycle using on-chain fundamentals, derivatives positioning, and macroeconomic cross-asset correlations.",
    date: "March 15, 2026",
    authors: [
      { name: "Elena Volkov", avatar: "https://i.pravatar.cc/40?img=9" },
      { name: "Marcus Chen", avatar: "https://i.pravatar.cc/40?img=11" },
    ],
    thumbnail: "https://picsum.photos/seed/report2/900/600",
    tag: "Market Research",
  },
  {
    id: 3,
    title: "Emerging L1 Ecosystems: Developer Activity and TVL Growth Report",
    summary: "A comparative study of Monad, Berachain, and Movement Labs — tracking developer commits, testnet metrics, and the tokenomics structures shaping their launches.",
    date: "February 28, 2026",
    authors: [
      { name: "Aiden Moore", avatar: "https://i.pravatar.cc/40?img=3" },
      { name: "James Park", avatar: "https://i.pravatar.cc/40?img=15" },
    ],
    thumbnail: "https://picsum.photos/seed/report3/900/600",
    tag: "Ecosystem Report",
  },
  {
    id: 4,
    title: "Crypto Regulatory Landscape 2026: A Global Jurisdictional Guide",
    summary: "A comprehensive review of crypto regulation across 40+ jurisdictions, covering licensing frameworks, tax treatment, stablecoin rules, and the impact on institutional market entry.",
    date: "February 14, 2026",
    authors: [
      { name: "Elena Volkov", avatar: "https://i.pravatar.cc/40?img=9" },
      { name: "Sofia Ramirez", avatar: "https://i.pravatar.cc/40?img=5" },
    ],
    thumbnail: "https://picsum.photos/seed/report4/900/600",
    tag: "Policy Report",
  },
];
