// Language context and translations
export type Language = 'en' | 'zh';

export interface Translation {
  [key: string]: string;
}

export interface Translations {
  en: Translation;
  zh: Translation;
}

export const translations: Translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.whyBridge': 'Why Bridge',
    'nav.courseDAG': 'Course DAG',
    'nav.works': 'Works',
    'nav.testimonials': 'Testimonials',
    'nav.enroll': 'Enroll',
    'nav.login': 'Login',
    'nav.logout': 'Logout',
    'nav.profile': 'Profile',
    'nav.language': 'Language',
    
    // Hero Section
    'hero.title': 'Build the Bridge.',
    'hero.subtitle': 'Web2 Intuition → Web3 Mastery',
    'hero.description': 'Transform your Web2 development skills into Web3 expertise. Join the bridge that connects traditional development to blockchain mastery.',
    'hero.enrollNow': 'Enroll Now (Free)',
    'hero.watchDemo': 'Watch Demo →',
    
    // Why Bridge Section
    'whyBridge.title': 'Why Bridge?',
    'whyBridge.subtitle': 'We\'re not teaching you to code. We\'re teaching you to bridge your existing skills to Web3.',
    'whyBridge.noScratch.title': 'No \'From Scratch\'',
    'whyBridge.noScratch.desc': 'Leverage your existing Web2 knowledge. We bridge the gap, not rebuild from zero.',
    'whyBridge.intuition.title': 'Intuition Transfer',
    'whyBridge.intuition.desc': 'Your Web2 instincts become Web3 superpowers. We map familiar concepts to blockchain paradigms.',
    'whyBridge.career.title': 'Career Acceleration',
    'whyBridge.career.desc': 'Skip the junior phase. Become a productive Web3 developer from day one.',
    
    // Course DAG Section
    'courseDAG.title': 'Course DAG',
    'courseDAG.subtitle': 'Navigate your learning journey through our directed acyclic graph. Each node represents a milestone in your Web3 transformation.',
    'courseDAG.start': 'Start at',
    'courseDAG.progress': 'and progress through the dependencies to reach',
    
    // Student Works Section
    'studentWorks.title': 'Student Works',
    'studentWorks.subtitle': 'Projects built by developers who crossed the bridge',
    'studentWorks.viewCode': 'View Code →',
    'studentWorks.preview': 'Project Preview',
    
    // Testimonials Section
    'testimonials.title': 'What Our Students Say',
    'testimonials.subtitle': 'Real stories from developers who bridged to Web3',
    
    // CTA Section
    'cta.title': 'Ready to Bridge Your Skills?',
    'cta.description': 'Join thousands of developers who\'ve successfully transitioned from Web2 to Web3. Start your journey today with our free enrollment.',
    'cta.enrollNow': 'Enroll Now (Free)',
    'cta.watchDemo': 'Watch Demo →',
    'cta.features': '✓ Free to start ✓ Self-paced learning ✓ Community support',
    
    // Footer
    'footer.quickLinks': 'Quick Links',
    'footer.support': 'Support',
    'footer.courses': 'Courses',
    'footer.projects': 'Projects',
    'footer.community': 'Community',
    'footer.blog': 'Blog',
    'footer.helpCenter': 'Help Center',
    'footer.contactUs': 'Contact Us',
    'footer.docs': 'Docs',
    'footer.github': 'GitHub',
    'footer.twitter': 'Twitter',
    'footer.discord': 'Discord',
    'footer.faq': 'FAQ',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.cookies': 'Cookie Policy',
    
    // Back to top
    'backToTop': 'Back to top'
  },
  zh: {
    // Navigation
    'nav.home': '首页',
    'nav.whyBridge': '为什么选择桥接',
    'nav.courseDAG': '课程DAG',
    'nav.works': '作品',
    'nav.testimonials': '学员评价',
    'nav.enroll': '报名',
    'nav.login': '登录',
    'nav.logout': '退出',
    'nav.profile': '个人资料',
    'nav.language': '语言',
    
    // Hero Section
    'hero.title': '构建桥梁。',
    'hero.subtitle': 'Web2 直觉 → Web3 精通',
    'hero.description': '将您的 Web2 开发技能升级为 Web3 专业能力。加入连接传统开发与区块链的学习桥梁。',
    'hero.enrollNow': '立即报名（免费）',
    'hero.watchDemo': '观看演示 →',
    
    // Why Bridge Section
    'whyBridge.title': '为什么选择桥接？',
    'whyBridge.subtitle': '我们不是教您编码。我们是在教您将现有技能桥接到Web3。',
    'whyBridge.noScratch.title': '无需从零开始',
    'whyBridge.noScratch.desc': '利用您现有的Web2知识。我们桥接差距，而不是从零重建。',
    'whyBridge.intuition.title': '直觉迁移',
    'whyBridge.intuition.desc': '您的Web2直觉变成Web3超能力。我们将熟悉的概念映射到区块链范式。',
    'whyBridge.career.title': '职业加速',
    'whyBridge.career.desc': '跳过初级阶段。从第一天起就成为高效的Web3开发者。',
    
    // Course DAG Section
    'courseDAG.title': '课程DAG',
    'courseDAG.subtitle': '通过我们的有向无环图导航您的学习之旅。每个节点代表您Web3转型中的一个里程碑。',
    'courseDAG.start': '从',
    'courseDAG.progress': '开始，通过依赖关系进展到',
    
    // Student Works Section
    'studentWorks.title': '学员作品',
    'studentWorks.subtitle': '由跨越桥梁的开发者构建的项目',
    'studentWorks.viewCode': '查看代码 →',
    'studentWorks.preview': '项目预览',
    
    // Testimonials Section
    'testimonials.title': '学员评价',
    'testimonials.subtitle': '桥接到Web3的开发者的真实故事',
    
    // CTA Section
    'cta.title': '准备好桥接您的技能了吗？',
    'cta.description': '加入数千名成功从 Web2 转型到 Web3 的开发者。今天开始您的旅程，免费报名。',
    'cta.enrollNow': '立即报名（免费）',
    'cta.watchDemo': '观看演示 →',
    'cta.features': '✓ 免费开始 ✓ 自主学习 ✓ 社区支持',
    
    // Footer
    'footer.quickLinks': '快速链接',
    'footer.support': '支持',
    'footer.courses': '课程',
    'footer.projects': '项目',
    'footer.community': '社区',
    'footer.blog': '博客',
    'footer.helpCenter': '帮助中心',
    'footer.contactUs': '联系我们',
    'footer.docs': '文档',
    'footer.github': 'GitHub',
    'footer.twitter': 'Twitter',
    'footer.discord': 'Discord',
    'footer.faq': '常见问题',
    'footer.rights': '版权所有。',
    'footer.privacy': '隐私政策',
    'footer.terms': '服务条款',
    'footer.cookies': 'Cookie 政策',
    
    // Back to top
    'backToTop': '返回顶部'
  }
};

export const getTranslation = (key: string, language: Language): string => {
  return translations[language][key] || key;
};