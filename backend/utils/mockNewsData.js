/**
 * Mock ESG News Data
 * This provides realistic ESG news articles for testing
 */

const mockArticles = [
  {
    company: 'Tesla',
    title: 'Tesla Achieves Record Carbon Neutrality in Manufacturing',
    description: 'Electric vehicle manufacturer reaches new sustainability milestone',
    content: `Tesla announced today that it has achieved carbon neutrality across all its manufacturing facilities. 
    The company invested $500 million in renewable energy infrastructure and reduced waste by 85% through circular economy initiatives. 
    CEO Elon Musk stated that this achievement sets a new standard for the automotive industry.
    The company plans to expand this to its supply chain by 2025.`,
    source: 'Green Tech News',
    publishedDate: new Date('2024-01-15')
  },
  {
    company: 'Amazon',
    title: 'Amazon Workers Report Dangerous Working Conditions',
    description: 'Labor advocacy groups raise concerns about warehouse safety standards',
    content: `Multiple labor advocacy organizations have filed complaints against Amazon, citing dangerous working conditions 
    in warehouses including inadequate safety equipment and excessive working hours. Workers reported injuries at twice the industry average. 
    Amazon has been ordered to conduct an independent safety audit. The company responded saying it takes worker safety seriously.`,
    source: 'Labor Rights Chronicle',
    publishedDate: new Date('2024-01-18')
  },
  {
    company: 'Microsoft',
    title: 'Microsoft Commits to 1 Billion Trees Initiative',
    description: 'Tech giant announces ambitious reforestation program',
    content: `Microsoft announced a commitment to plant 1 billion trees globally by 2050 as part of its climate action plan. 
    The company will invest $1 billion in nature-based solutions and carbon removal technologies. 
    This initiative supports the company's goal to become carbon negative by 2030.
    Partnerships with environmental organizations have been established to implement the program.`,
    source: 'Climate Action Weekly',
    publishedDate: new Date('2024-01-20')
  },
  {
    company: 'BP',
    title: 'BP Oil Spill Causes Major Environmental Damage',
    description: 'Gulf of Mexico incident affects marine ecosystem',
    content: `BP reported a significant oil spill in the Gulf of Mexico affecting approximately 1000 square miles of ocean. 
    Marine life has been impacted with initial estimates of hundreds of birds and marine mammals affected. 
    Environmental groups demand stricter offshore drilling regulations. BP has allocated $100 million for cleanup efforts.`,
    source: 'Environmental News Daily',
    publishedDate: new Date('2024-01-22')
  },
  {
    company: 'Unilever',
    title: 'Unilever Expands Diversity in Leadership',
    description: 'Consumer goods company achieves 50% women in senior positions',
    content: `Unilever announced that it has achieved 50% women representation in senior leadership positions, 
    five years ahead of its 2025 target. The company also increased ethnic minority representation to 35% in senior roles. 
    CEO said this reflects their commitment to inclusive growth and diverse perspectives in decision making.`,
    source: 'Corporate Responsibility News',
    publishedDate: new Date('2024-01-25')
  },
  {
    company: 'Patagonia',
    title: 'Patagonia Leads Sustainable Fashion Innovation',
    description: 'Outdoor retailer introduces fully recyclable clothing line',
    content: `Patagonia unveiled its new fully recyclable clothing line, manufactured using 100% recycled materials. 
    The company has reduced water usage in production by 90% and eliminated harmful chemicals. 
    Founder stated commitment to becoming the most environmentally responsible company. The collection is available globally.`,
    source: 'Sustainable Fashion Weekly',
    publishedDate: new Date('2024-01-27')
  },
  {
    company: 'Nike',
    title: 'Nike Faces Criticism Over Labor Practices in Factories',
    description: 'Reports reveal inadequate wages and long working hours',
    content: `Investigative journalists uncovered that Nike factory workers in Southeast Asia earn below living wage 
    and work 50+ hour weeks. Workers also report insufficient safety protections. Human rights organizations called for immediate wage increases. 
    Nike issued a statement saying it is committed to fair labor practices and will conduct full audits of all facilities.`,
    source: 'Global Labor Rights',
    publishedDate: new Date('2024-01-28')
  },
  {
    company: 'Nestlé',
    title: 'Nestlé Commits to Sustainable Cocoa Sourcing',
    description: 'Food giant invests in farmer support programs',
    content: `Nestlé announced a comprehensive program to ensure 100% sustainable cocoa sourcing by 2025. 
    The company will invest $500 million in farmer support, education, and infrastructure. 
    This addresses concerns about deforestation and farmer welfare in cocoa-producing regions. 
    Independent monitors will track progress quarterly.`,
    source: 'Food Industry Sustainability',
    publishedDate: new Date('2024-01-30')
  },
  {
    company: 'Google',
    title: 'Google Announces Carbon-Free Energy Commitment',
    description: 'Tech company pledges 100% renewable energy by 2025',
    content: `Google announced that it will achieve 100% carbon-free electricity for all operations by 2025. 
    The company has signed long-term renewable energy contracts with wind and solar providers globally. 
    Google also committed to helping 10 million small businesses go carbon-free. This represents a major climate action commitment.`,
    source: 'Clean Tech News',
    publishedDate: new Date('2024-02-01')
  },
  {
    company: 'Walmart',
    title: 'Walmart Faces Wage Inequality Lawsuits',
    description: 'Women employees seek damages for pay discrimination',
    content: `Multiple class action lawsuits allege wage discrimination against women at Walmart stores nationwide. 
    Analysis shows women earn 5-8% less than men in similar positions. Walmart denies discrimination and states compensation is based on merit. 
    Civil rights advocates demand equal pay audits and corrective measures.`,
    source: 'Labor and Employment Law News',
    publishedDate: new Date('2024-02-02')
  },
  {
    company: 'Tesla',
    title: 'Tesla Board Announces Increased Women Representation',
    description: 'Electric vehicle manufacturer improves board diversity',
    content: `Tesla announced that women now represent 40% of its board of directors, up from 20% last year. 
    The company also committed to achieving 50% women representation across all management levels by 2026. 
    These changes reflect the board's commitment to diverse perspectives and improved governance.`,
    source: 'Corporate Governance Review',
    publishedDate: new Date('2024-02-03')
  },
  {
    company: 'Microsoft',
    title: 'Microsoft Expands Accessibility Features for Disabled Workers',
    description: 'Tech giant invests in inclusive workplace technology',
    content: `Microsoft announced $50 million investment in workplace accessibility technology for employees with disabilities. 
    New features include AI-powered transcription, adaptive interfaces, and ergonomic workspace solutions. 
    The company aims to increase disabled workforce representation to 10% by 2026. This expands their commitment to inclusivity.`,
    source: 'Disability Inclusion News',
    publishedDate: new Date('2024-02-04')
  }
];

module.exports = mockArticles;
