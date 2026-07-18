const FRAMEWORKS = [
  {
    id: 'mece',
    name: 'MECE',
    emoji: '🧩',
    tagline: 'Mutually Exclusive, Collectively Exhaustive',
    analogy: 'Sorting toys into boxes — no toy is in two boxes at once, and no toy is left out on the floor.',
    explanation: 'MECE is a way of organizing information so that everything has its own clear category, with no overlaps (Mutually Exclusive) and nothing missing (Collectively Exhaustive). It helps consultants break down big problems without double-counting or forgetting important details.',
    diagramHTML: '<div class="matrix-2x2"><div class="quadrant">Category 1</div><div class="quadrant">Category 2</div><div class="quadrant">Category 3</div><div class="quadrant">Category 4</div></div>',
    realWorld: {
      saved: {
        company: 'McKinsey & Bank',
        amount: '$200M saved',
        story: 'McKinsey helped a bank find a $200M overlooked customer segment by organizing customers into perfect MECE groups.'
      },
      cost: {
        company: 'Kodak',
        amount: '$30B lost',
        story: 'Kodak missed the digital photography boom because their market categories overlapped and had gaps, ignoring digital. They went bankrupt, losing their $30B value.'
      }
    },
    quiz: {
      question: 'Which of these is a MECE way to divide people?',
      options: ['Tall and Short', 'Kids, Adults, and Teenagers', 'Under 18 years old and 18 or older', 'People who like pizza and people who like burgers'],
      answer: 2
    }
  },
  {
    id: 'swot-analysis',
    name: 'SWOT Analysis',
    emoji: '📊',
    tagline: 'Strengths, Weaknesses, Opportunities, Threats',
    analogy: 'Think of it as your superhero report card. It shows what your superpowers are, where you need practice, what cool missions you can take on, and what villains to watch out for.',
    explanation: 'SWOT looks at a company’s inside factors (Strengths, Weaknesses) and outside factors (Opportunities, Threats). It gives a quick snapshot of what a business is good at and what it needs to worry about in the future.',
    diagramHTML: '<div class="matrix-2x2"><div class="quadrant" style="background:#e6ffe6">Strengths</div><div class="quadrant" style="background:#ffffe6">Weaknesses</div><div class="quadrant" style="background:#e6f2ff">Opportunities</div><div class="quadrant" style="background:#ffe6e6">Threats</div></div>',
    realWorld: {
      saved: {
        company: 'Starbucks',
        amount: '$3B+ annual revenue',
        story: 'Starbucks identified China as a massive opportunity through analysis. They expanded heavily, resulting in 6,000+ stores and over $3B in annual revenue there.'
      },
      cost: {
        company: 'Blockbuster',
        amount: '$5B company destroyed',
        story: 'Blockbuster ignored the threat of Netflix and digital streaming. By ignoring this external threat, they went from a $5B giant to completely bankrupt.'
      }
    },
    quiz: {
      question: 'In SWOT, which of the following is an external "Threat"?',
      options: ['Having bad customer service', 'A new competitor moving in next door', 'Having a lot of cash in the bank', 'Finding a new country to sell to'],
      answer: 1
    }
  },
  {
    id: 'porters-5-forces',
    name: 'Porter\'s 5 Forces',
    emoji: '🌪️',
    tagline: 'Five pressures that shape an industry',
    analogy: 'Imagine 5 bullies surrounding your lemonade stand. Each one wants to take your money: the kids selling lemons, the kids buying lemonade, new kids opening stands, kids selling soda instead, and the rival stand across the street.',
    explanation: 'This framework looks at five forces that make an industry profitable or tough to survive in: Supplier Power, Buyer Power, Threat of New Entrants, Threat of Substitutes, and Industry Rivalry. It tells you if you’re entering a good market.',
    diagramHTML: '<div class="forces-diagram"><div class="force top">New Entrants</div><div class="force left">Suppliers</div><div class="center-force">Industry Rivalry</div><div class="force right">Buyers</div><div class="force bottom">Substitutes</div></div>',
    realWorld: {
      saved: {
        company: 'Apple',
        amount: 'Billions saved',
        story: 'Apple understood supplier power was too high, so they started building their own M-series computer chips, saving billions and creating a massive performance edge.'
      },
      cost: {
        company: 'Airlines',
        amount: '$55B+ lost',
        story: 'Airlines ignored all five forces, leading to constant price wars and high supplier costs. The industry has suffered over $55B in cumulative bankruptcies.'
      }
    },
    quiz: {
      question: 'If customers have a lot of other places to buy from, which force is strong?',
      options: ['Supplier Power', 'Threat of Substitutes', 'Buyer Power', 'Threat of New Entrants'],
      answer: 2
    }
  },
  {
    id: 'bcg-matrix',
    name: 'BCG Growth-Share Matrix',
    emoji: '🐄',
    tagline: 'Manage your portfolio of products',
    analogy: 'It’s like rating your pets: Stars are the show winners, Cash Cows just reliably give milk every day, Question Marks might be great but need work, and Dogs just sit there costing you money.',
    explanation: 'This matrix categorizes products into four groups based on their market share and how fast the market is growing. It helps companies decide which products to keep funding, which to milk for cash, and which to sell off.',
    diagramHTML: '<div class="matrix-2x2"><div class="quadrant">⭐ Star</div><div class="quadrant">❓ Question Mark</div><div class="quadrant">🐄 Cash Cow</div><div class="quadrant">🐕 Dog</div></div>',
    realWorld: {
      saved: {
        company: 'General Electric (GE)',
        amount: 'Billions saved',
        story: 'GE used the BCG Matrix to sell off businesses that were "Dogs" and focused all their money on "Stars", saving billions and making the company huge.'
      },
      cost: {
        company: 'Yahoo',
        amount: '$120B value lost',
        story: 'Yahoo held onto too many "Dog" products instead of cutting them. They dropped from a $125B valuation and were eventually sold for just $4.8B.'
      }
    },
    quiz: {
      question: 'What do you call a product with high market share in a slow-growing market?',
      options: ['Star', 'Dog', 'Cash Cow', 'Question Mark'],
      answer: 2
    }
  },
  {
    id: 'mckinsey-7s',
    name: 'McKinsey 7S Framework',
    emoji: '⚙️',
    tagline: 'Seven elements for business success',
    analogy: 'Imagine baking the perfect cake with 7 key ingredients. If you forget the sugar or use salt instead, the whole cake flops. Everything has to work together perfectly.',
    explanation: 'This framework checks if seven parts of a company are aligned: Strategy, Structure, Systems, Shared Values, Skills, Style, and Staff. If one is out of sync, the company will struggle to reach its goals.',
    diagramHTML: '<div class="seven-s-diagram" style="text-align:center; padding:20px;">[ Strategy, Structure, Systems, Skills, Style, Staff ] <br>⬇️<br> <strong>Shared Values (Center)</strong></div>',
    realWorld: {
      saved: {
        company: 'Microsoft',
        amount: '$2.7T gained',
        story: 'Under CEO Satya Nadella, Microsoft realigned all 7 elements around "cloud computing" and a growth mindset. They grew from a $300B company to over $3T.'
      },
      cost: {
        company: 'Nokia',
        amount: 'Lost the mobile market',
        story: 'Nokia had a great strategy but terrible culture and structure (Style/Shared Values). They lost the entire mobile phone market despite inventing early smartphones.'
      }
    },
    quiz: {
      question: 'Which of the 7S elements sits in the very center, holding it all together?',
      options: ['Strategy', 'Shared Values', 'Staff', 'Systems'],
      answer: 1
    }
  },
  {
    id: 'value-chain',
    name: 'Value Chain Analysis',
    emoji: '🔗',
    tagline: 'Step-by-step value creation',
    analogy: 'Think of how a pizza goes from farm to your mouth. Growing tomatoes, making dough, baking, and delivering — every single step adds a little bit of value (and tastiness) to the final slice.',
    explanation: 'A Value Chain breaks down all the steps a company takes to create a product, from getting raw materials to selling it. By looking at each step, companies can find ways to save money or make the product better.',
    diagramHTML: '<div class="process-flow">Inbound ➡️ Operations ➡️ Outbound ➡️ Marketing ➡️ Service</div>',
    realWorld: {
      saved: {
        company: 'Walmart',
        amount: '$600B+ revenue',
        story: 'Walmart optimized every single link in their value chain, especially inbound logistics and operations, becoming the world\'s largest retailer with over $600B in revenue.'
      },
      cost: {
        company: 'Toys R Us',
        amount: 'Bankruptcy',
        story: 'Toys R Us outsourced their online store to Amazon, giving away a crucial link in their value chain. They lost control of their customers and eventually went bankrupt.'
      }
    },
    quiz: {
      question: 'Which step is about advertising and selling the product to people?',
      options: ['Operations', 'Inbound Logistics', 'Marketing & Sales', 'Service'],
      answer: 2
    }
  },
  {
    id: '3cs',
    name: '3C\'s Framework',
    emoji: '🎯',
    tagline: 'Company, Customer, Competitor',
    analogy: 'It’s like playing a three-player game. You need to know yourself, know who you’re playing for, and know the moves of the person you’re playing against to win.',
    explanation: 'The 3Cs state that success comes from looking at three things: the Company’s strengths, the Customer’s needs, and the Competitor’s weaknesses. Where all three overlap in your favor is where you find the winning strategy.',
    diagramHTML: '<div class="venn-diagram" style="text-align:center; padding:10px;">🔵 Company &nbsp; 🟢 Customer &nbsp; 🔴 Competitor</div>',
    realWorld: {
      saved: {
        company: 'Nintendo',
        amount: '101M units sold',
        story: 'With the Wii, Nintendo focused on casual gamers (customers others ignored) using motion controls (company strength). They sold 101M units, beating Xbox and PlayStation.'
      },
      cost: {
        company: 'BlackBerry',
        amount: 'Lost 95% market share',
        story: 'BlackBerry focused only on themselves (Company), ignoring what touchscreen Customers wanted and what Apple (Competitor) was doing. They lost 95% of their market share.'
      }
    },
    quiz: {
      question: 'If you only look at your Company and Competitors but ignore the Customer, what happens?',
      options: ['You make perfect products', 'You build things nobody wants to buy', 'You beat the competition easily', 'You save money'],
      answer: 1
    }
  },
  {
    id: 'ansoff-matrix',
    name: 'Ansoff Matrix',
    emoji: '📈',
    tagline: 'Four ways to grow a business',
    analogy: 'Imagine 4 ways to sell more lemonade: sell more to your current friends, make brand new flavors, sell to a new neighborhood, or start selling cookies too.',
    explanation: 'This matrix shows four strategies for growth based on whether a company is using existing or new products, in existing or new markets. It helps assess the risk of different growth plans.',
    diagramHTML: '<div class="matrix-2x2"><div class="quadrant">Market Penetration</div><div class="quadrant">Product Development</div><div class="quadrant">Market Development</div><div class="quadrant">Diversification</div></div>',
    realWorld: {
      saved: {
        company: 'Amazon',
        amount: '$2T value',
        story: 'Amazon expanded step-by-step: first books, then new products (everything), then new markets (AWS cloud). This steady growth made them worth $2T.'
      },
      cost: {
        company: 'Quibi',
        amount: '$1.75B lost',
        story: 'Quibi tried to enter a new market with a completely new product format simultaneously (Diversification). It was too risky, and they lost $1.75B in just 6 months.'
      }
    },
    quiz: {
      question: 'Selling a completely new product to a completely new market is called:',
      options: ['Market Penetration', 'Product Development', 'Diversification', 'Market Development'],
      answer: 2
    }
  },
  {
    id: 'issue-trees',
    name: 'Issue Trees',
    emoji: '🌳',
    tagline: 'Break big problems into small ones',
    analogy: 'It’s like a family tree, but for problems. The big scary problem is the grandparent at the top, and each branch breaks it down into smaller, easy-to-handle grandkids.',
    explanation: 'An issue tree breaks a complex problem down into smaller, manageable sub-problems logically. It ensures you look at every possible cause of an issue without getting overwhelmed.',
    diagramHTML: '<div class="tree-diagram" style="text-align:center;">Problem<br>↙️ &nbsp; ⬇️ &nbsp; ↘️<br>Sub 1 &nbsp; Sub 2 &nbsp; Sub 3</div>',
    realWorld: {
      saved: {
        company: 'Toyota',
        amount: 'Near-zero defects',
        story: 'Toyota uses systematic problem decomposition (issue trees) to find exactly where car parts fail, becoming the most valuable car company with incredibly reliable vehicles.'
      },
      cost: {
        company: 'Boeing',
        amount: '$20B+ lost',
        story: 'With the 737 MAX, Boeing failed to properly break down the safety issues of the new software. It cost them over $20B and tragically cost 346 lives.'
      }
    },
    quiz: {
      question: 'What is the main benefit of an Issue Tree?',
      options: ['It hides the problem', 'It makes the problem look bigger', 'It breaks a scary problem into smaller, solvable pieces', 'It blames people for the problem'],
      answer: 2
    }
  },
  {
    id: 'pareto-principle',
    name: 'Pareto Principle (80/20 Rule)',
    emoji: '⚖️',
    tagline: '80% of results come from 20% of effort',
    analogy: 'Think about it: 20% of your friends probably cause 80% of the fun! It means a small amount of what you do usually creates most of your results.',
    explanation: 'The 80/20 rule states that roughly 80% of consequences come from 20% of the causes. In business, 80% of profits often come from 20% of customers. It tells you to focus on what matters most.',
    diagramHTML: '<div class="bar-chart" style="display:flex; align-items:flex-end; gap:5px; height:100px;"><div style="height:80%; width:20%; background:blue;"></div><div style="height:5%; width:20%; background:lightblue;"></div><div style="height:5%; width:20%; background:lightblue;"></div><div style="height:5%; width:20%; background:lightblue;"></div><div style="height:5%; width:20%; background:lightblue;"></div></div>',
    realWorld: {
      saved: {
        company: 'Apple',
        amount: '$3T+ value',
        story: 'Apple focuses deeply on just a handful of products (the 20%) that generate massive profits (the 80%), making them the most profitable tech company in the world.'
      },
      cost: {
        company: 'General Motors',
        amount: '$50B bailout',
        story: 'Before 2009, GM had over 80 car models, spreading their focus too thin on cars that didn\'t make money. They went bankrupt and needed a $50B government bailout.'
      }
    },
    quiz: {
      question: 'According to the Pareto Principle, if you have 100 toys, how many probably give you 80% of your playtime?',
      options: ['80 toys', '50 toys', '20 toys', '100 toys'],
      answer: 2
    }
  },
  {
    id: 'pestel',
    name: 'PESTEL Analysis',
    emoji: '🌍',
    tagline: 'Check the business weather',
    analogy: 'Imagine checking 6 different weather reports before going on a trip: Political, Economic, Social, Technological, Environmental, and Legal. If you don\'t check, you might get rained on!',
    explanation: 'PESTEL is a tool to look at the big macro-environmental factors that can affect a business. It ensures a company isn\'t surprised by changing laws, economy crashes, or shifting cultural trends.',
    diagramHTML: '<div class="hexagon-grid">P🏛️ E💰 S👥 T💻 E🌍 L⚖️</div>',
    realWorld: {
      saved: {
        company: 'Tesla',
        amount: '$800B+ value',
        story: 'Tesla saw the Political shift toward clean energy and Technological advances in batteries (PESTEL factors). They jumped in early and became an $800B+ giant.'
      },
      cost: {
        company: 'Uber',
        amount: 'Billions in fines',
        story: 'Uber grew fast but ignored the Legal and Political environments. They faced massive bans in multiple countries and billions in fines because they didn\'t check the "weather".'
      }
    },
    quiz: {
      question: 'Which letter in PESTEL deals with things like new smartphone inventions?',
      options: ['P (Political)', 'E (Economic)', 'T (Technological)', 'L (Legal)'],
      answer: 2
    }
  },
  {
    id: 'blue-ocean',
    name: 'Blue Ocean Strategy',
    emoji: '🌊',
    tagline: 'Find empty space, don\'t fight sharks',
    analogy: 'Instead of fighting over a crowded swimming pool full of sharks attacking each other (Red Ocean), find a brand new, empty pool all to yourself (Blue Ocean).',
    explanation: 'Blue Ocean Strategy is about creating a brand new market space where there are no competitors, rather than fighting in an existing, highly competitive market (Red Ocean). You win by making the competition irrelevant.',
    diagramHTML: '<div class="ocean-viz" style="display:flex; justify-content:space-around;"><div style="color:red;">🦈 Red Ocean (Crowded)</div><div style="color:blue;">🐬 Blue Ocean (Empty)</div></div>',
    realWorld: {
      saved: {
        company: 'Cirque du Soleil',
        amount: '$1B+ revenue',
        story: 'They combined circus and theater to create a completely new entertainment category (a Blue Ocean) with zero direct competitors, earning over $1B annually.'
      },
      cost: {
        company: 'WeWork',
        amount: '$47B valuation crash',
        story: 'WeWork tried to compete in the traditional, crowded office rental space (Red Ocean) but pretended it was new. They crashed from a $47B valuation to near-zero.'
      }
    },
    quiz: {
      question: 'What is a "Red Ocean"?',
      options: ['A calm place to relax', 'A new market with no competitors', 'A crowded market where everyone is fighting for the same customers', 'A strategy for boats'],
      answer: 2
    }
  },
  {
    id: 'jobs-to-be-done',
    name: 'Jobs to Be Done',
    emoji: '🔨',
    tagline: 'What is the customer hiring you for?',
    analogy: 'People don\'t buy a drill because they love drills — they buy it because they want a HOLE in the wall. Figure out what "job" they are hiring your product to do.',
    explanation: 'This framework changes how you view products. Instead of looking at features, it asks what underlying task or emotional need a customer is trying to fulfill when they use your product.',
    diagramHTML: '<div class="process-flow">Customer ➡️ Hires Product ➡️ To Do a Job</div>',
    realWorld: {
      saved: {
        company: 'Snickers',
        amount: '$3.7B+ brand',
        story: 'Snickers realized people didn\'t "hire" their candy for dessert, they hired it to kill mid-day hunger. Their "You\'re Not You When You\'re Hungry" campaign made it a $3.7B brand.'
      },
      cost: {
        company: 'Coca-Cola (New Coke)',
        amount: 'Massive flop',
        story: 'Coke thought their "job" was just taste, so they changed it (New Coke). They forgot the real job was nostalgia and identity. It failed massively and they had to bring back the original.'
      }
    },
    quiz: {
      question: 'According to this theory, why do people really buy a lawnmower?',
      options: ['To have a noisy machine', 'To get short grass', 'To spend money', 'To use gasoline'],
      answer: 1
    }
  },
  {
    id: 'design-thinking',
    name: 'Design Thinking',
    emoji: '🎨',
    tagline: 'Solve problems like an inventor',
    analogy: 'First, be a detective to understand the problem. Then, be an inventor and dream up crazy ideas. Finally, be a scientist and build a quick test to see if it works.',
    explanation: 'Design Thinking is a 5-step process: Empathize (understand users), Define (state the problem), Ideate (brainstorm), Prototype (build a rough draft), and Test. It ensures you build things people actually want.',
    diagramHTML: '<div class="process-flow">Empathize 🔍 ➡️ Define 🎯 ➡️ Ideate 💡 ➡️ Prototype 🔨 ➡️ Test 🧪</div>',
    realWorld: {
      saved: {
        company: 'Airbnb',
        amount: '$75B value',
        story: 'Airbnb was failing, making only $200 a week. They used design thinking, realized bad photos were the issue, and took pro photos for users. Revenue doubled, creating a $75B company.'
      },
      cost: {
        company: 'Google (Google Glass)',
        amount: '$1.5B failed project',
        story: 'Google skipped the "Empathize" step and built Google Glass without realizing people didn\'t want to look weird or be recorded constantly. The $1.5B project was a flop.'
      }
    },
    quiz: {
      question: 'What is the very first step of Design Thinking?',
      options: ['Ideate', 'Test', 'Empathize', 'Prototype'],
      answer: 2
    }
  }
];

const BIASES = [
  {
    id: 'confirmation-bias',
    name: 'Confirmation Bias',
    emoji: '🙉',
    tagline: 'Seeing only what you want to see',
    analogy: 'It’s like only listening to friends who agree that your favorite movie is the best, and completely ignoring anyone who says it’s boring.',
    explanation: 'Confirmation Bias is the tendency to search for, favor, and remember information that confirms what we already believe, while ignoring evidence that proves us wrong.',
    diagramHTML: '<div class="bias-viz" style="text-align:center;">👀 -> [Facts that agree with me] -> 🧠<br>🛑 [Facts that disagree]</div>',
    realWorld: {
      saved: {
        company: 'Bridgewater Associates',
        amount: '$150B+ managed',
        story: 'This hedge fund uses "radical transparency" to force people to hear opposing views. Fighting confirmation bias helped them become the world\'s largest hedge fund, managing over $150B.'
      },
      cost: {
        company: 'Theranos',
        amount: '$600M+ lost',
        story: 'Investors wanted to believe a drop of blood could test everything. They only looked at data confirming their hopes and ignored huge red flags. Over $600M vanished in criminal fraud.'
      }
    },
    quiz: {
      question: 'If you believe cats are evil, which article are you most likely to read due to confirmation bias?',
      options: ['"Why Dogs are Great"', '"10 Times Cats Saved Lives"', '"Cats Caught Stealing and Being Mean"', '"How to Feed Your Cat"'],
      answer: 2
    }
  },
  {
    id: 'anchoring-bias',
    name: 'Anchoring Bias',
    emoji: '⚓',
    tagline: 'Stuck on the first number',
    analogy: 'The first number you see sticks in your brain like glue. If someone says a toy costs $100, and then says "Just kidding, it’s $20," $20 feels super cheap, even if the toy is tiny!',
    explanation: 'Anchoring Bias occurs when people rely too heavily on the first piece of information (the "anchor") they see when making decisions, usually regarding price or numbers.',
    diagramHTML: '<div class="bias-viz">Original Price: <strike>$1000</strike> ➔ Sale: $200 (Wow, what a deal!)</div>',
    realWorld: {
      saved: {
        company: 'IKEA',
        amount: '$50B+ revenue',
        story: 'IKEA brilliantly uses high "original" prices crossed out next to lower prices. The first number anchors the customer, making the real price feel like a steal, driving massive global sales.'
      },
      cost: {
        company: 'JCPenney',
        amount: '$1B loss in one year',
        story: 'JCPenney\'s CEO removed "fake" high prices and switched to everyday low pricing. Without the anchor, people felt they weren\'t getting a deal. Sales plummeted 25%, causing a $1B loss.'
      }
    },
    quiz: {
      question: 'How do stores use Anchoring Bias against you?',
      options: ['By hiding the price tags', 'By showing a really high "retail price" before showing their lower price', 'By making you wait in line', 'By giving away free samples'],
      answer: 1
    }
  },
  {
    id: 'sunk-cost-fallacy',
    name: 'Sunk Cost Fallacy',
    emoji: '💸',
    tagline: 'Throwing good money after bad',
    analogy: 'It’s like finishing a terrible movie just because you already bought the ticket. The money is gone either way — why waste your time too?',
    explanation: 'The Sunk Cost Fallacy makes us continue doing something failing simply because we have already invested time, money, or effort into it. We hate to feel like we wasted resources.',
    diagramHTML: '<div class="bias-viz">"I already spent $100 fixing this broken bike... I have to keep spending to fix it!"</div>',
    realWorld: {
      saved: {
        company: 'Intel',
        amount: '$200B company created',
        story: 'Intel was losing money making memory chips. Even though it was their main business (huge sunk cost), they abandoned it to make computer processors instead, becoming a $200B giant.'
      },
      cost: {
        company: 'Concorde (UK & France)',
        amount: '$10B+ wasted',
        story: 'The UK and France kept pouring money into the supersonic Concorde jet despite knowing it would never be profitable, just because they had already spent so much. Over $10B was wasted.'
      }
    },
    quiz: {
      question: 'Which of these is an example of the Sunk Cost Fallacy?',
      options: ['Stopping a game because you are tired', 'Eating bad food just because you paid for it', 'Saving your money for a new toy', 'Returning a shirt that doesn\'t fit'],
      answer: 1
    }
  },
  {
    id: 'availability-heuristic',
    name: 'Availability Heuristic',
    emoji: '🦈',
    tagline: 'If I can remember it, it must happen often',
    analogy: 'Thinking shark attacks are super common just because you saw one on the news. Scary or flashy things stick in your memory, so they feel more likely to happen than they really are.',
    explanation: 'The Availability Heuristic is our tendency to overestimate the likelihood of events based on how easily we can recall examples of them from memory, often driven by news or vivid stories.',
    diagramHTML: '<div class="bias-viz">🧠💭 (News about plane crash) ➔ "Flying is super dangerous!"</div>',
    realWorld: {
      saved: {
        company: 'Insurance Industry',
        amount: '$5T+ industry',
        story: 'Insurance companies ignore scary news stories and use hard data (math and statistics) instead of gut feelings, building a $5T+ industry on perfectly accurate risk assessment.'
      },
      cost: {
        company: 'The Public (Post 9/11)',
        amount: '1,500+ extra deaths',
        story: 'After 9/11, airplane crashes were highly "available" in people\'s minds, so they chose to drive instead of fly. Because driving is actually more dangerous, an estimated 1,500 extra road deaths occurred.'
      }
    },
    quiz: {
      question: 'Why do people fear swimming in the ocean more than riding in a car, even though cars are more dangerous?',
      options: ['Because cars are safe', 'Because shark attacks are heavily on the news, making them easy to remember', 'Because oceans are cold', 'Because they like sharks'],
      answer: 1
    }
  },
  {
    id: 'dunning-kruger',
    name: 'Dunning-Kruger Effect',
    emoji: '👑',
    tagline: 'You don\'t know what you don\'t know',
    analogy: 'It’s like a kid who just learned the rules of chess and thinks they can beat a grandmaster. When you know just a little bit about something, you often think you’re an expert.',
    explanation: 'The Dunning-Kruger Effect is a cognitive bias where people with low ability at a task overestimate their ability. Conversely, true experts often underestimate how good they are.',
    diagramHTML: '<div class="bias-viz">📈 Confidence: HIGH (When knowing nothing) ➔ LOW (When learning more) ➔ HIGH (Expert)</div>',
    realWorld: {
      saved: {
        company: 'Pixar',
        amount: '$15B+ box office',
        story: 'Pixar created the "Braintrust", a group that constantly critiques movies. They assume nobody, not even the director, knows everything. This humility created $15B+ in box office hits.'
      },
      cost: {
        company: 'Enron',
        amount: '$74B lost in fraud',
        story: 'Enron executives famously thought they were the "smartest guys in the room." Their supreme overconfidence blinded them to their own flawed models, leading to a $74B collapse.'
      }
    },
    quiz: {
      question: 'Who is most likely to suffer from the Dunning-Kruger effect?',
      options: ['A master chef', 'Someone who just cooked an egg for the first time', 'A professional athlete', 'A math professor'],
      answer: 1
    }
  },
  {
    id: 'bandwagon-effect',
    name: 'Bandwagon Effect',
    emoji: '🚂',
    tagline: 'Jumping on the hype train',
    analogy: 'Everyone at school is buying a specific shiny trading card, so you feel like you HAVE to buy it too, even if you don\'t actually like the game. "Everyone else is doing it!"',
    explanation: 'The Bandwagon Effect is a psychological phenomenon where people do something primarily because other people are doing it, regardless of their own beliefs or the underlying facts.',
    diagramHTML: '<div class="bias-viz">🏃‍♂️🏃‍♀️🏃‍♂️ ➔ 🏃‍♂️ (I better run too!)</div>',
    realWorld: {
      saved: {
        company: 'Warren Buffett (Berkshire Hathaway)',
        amount: '$130B+ net worth',
        story: 'Buffett famously avoids the bandwagon: "Be fearful when others are greedy, and greedy when others are fearful." Ignoring the hype made him one of the richest people ever.'
      },
      cost: {
        company: 'Dot-com bubble investors',
        amount: '$5 Trillion vanished',
        story: 'In the late 90s, everyone bought internet stocks just because everyone else was making money. When the bandwagon crashed, $5 Trillion in market value evaporated.'
      }
    },
    quiz: {
      question: 'Which is a sign of the Bandwagon Effect?',
      options: ['Doing research in a library', 'Buying a toy just because it\'s trending on TikTok', 'Making a careful budget', 'Eating healthy food'],
      answer: 1
    }
  },
  {
    id: 'framing-effect',
    name: 'Framing Effect',
    emoji: '🖼️',
    tagline: 'It\'s all about how you say it',
    analogy: 'A burger that says "90% fat-free" sounds super healthy! But a burger that says "Contains 10% fat" sounds greasy. It’s the exact same burger, just framed differently.',
    explanation: 'The Framing Effect means our decisions are influenced by the way information is presented. Equivalent information can be more or less attractive depending on what features are highlighted.',
    diagramHTML: '<div class="bias-viz">✅ 90% Survival Rate 😃 <br>❌ 10% Death Rate 😱</div>',
    realWorld: {
      saved: {
        company: 'Hospitals & Healthcare',
        amount: 'Lives saved',
        story: 'Hospitals realized that framing surgeries as having a "95% survival rate" rather than a "5% mortality rate" made patients much more comfortable agreeing to life-saving operations.'
      },
      cost: {
        company: 'Consumers (Credit Cards)',
        amount: 'Trillions in debt',
        story: 'Credit card companies frame bills with a "Minimum Payment Due." This frames a tiny amount as the acceptable amount to pay, tricking consumers into accumulating trillions in high-interest debt.'
      }
    },
    quiz: {
      question: 'Which framing sounds better to a buyer, even though they mean the same thing?',
      options: ['This car breaks down 5% of the time', 'This car is reliable 95% of the time', '1 out of 20 cars will fail', 'You have a 5% chance of being stranded'],
      answer: 1
    }
  },
  {
    id: 'status-quo-bias',
    name: 'Status Quo Bias',
    emoji: '🛋️',
    tagline: 'Comfortable doing nothing',
    analogy: 'It’s like picking vanilla ice cream every single time you go to the shop because change feels scary, even though the new triple-fudge flavor might be the best thing ever.',
    explanation: 'Status Quo Bias is a preference for the current state of affairs. People tend to stick with what they know because any change is perceived as a loss or a risk, even if the change is better.',
    diagramHTML: '<div class="bias-viz">Current State: Okay 😐 ➔ Change: Scary! 😱 (Even if it might be better)</div>',
    realWorld: {
      saved: {
        company: 'Netflix',
        amount: '$250B+ value',
        story: 'Netflix actively fought status quo bias by destroying their own profitable DVD-by-mail business to force a switch to digital streaming. It was scary, but made them worth over $250B.'
      },
      cost: {
        company: 'Sears',
        amount: 'Bankrupt',
        story: 'Sears dominated retail for 130 years but stuck to their status quo of physical stores and catalogs. They refused to change for the internet and completely collapsed into bankruptcy.'
      }
    },
    quiz: {
      question: 'If you refuse to update your phone software because you "like it how it is," you are showing:',
      options: ['Status Quo Bias', 'Confirmation Bias', 'Bandwagon Effect', 'Sunk Cost Fallacy'],
      answer: 0
    }
  },
  {
    id: 'survivorship-bias',
    name: 'Survivorship Bias',
    emoji: '✈️',
    tagline: 'Ignoring the failures you don\'t see',
    analogy: 'It’s like looking at a lottery winner on TV and thinking, "I can easily do that!" You are only seeing the one "survivor" and ignoring the millions of people who lost their money.',
    explanation: 'Survivorship Bias is a logical error of concentrating on the people or things that made it past a selection process and overlooking those that did not, leading to false conclusions.',
    diagramHTML: '<div class="bias-viz">🎯 Look at the winners! <br>👻 (Ignores all the unseen losers)</div>',
    realWorld: {
      saved: {
        company: 'Allied Forces (WWII)',
        amount: 'Countless planes saved',
        story: 'Statistician Abraham Wald saw returning planes had bullet holes on the wings. Instead of reinforcing the wings (where survivors were hit), he armored the engines—because planes hit there never survived to be counted.'
      },
      cost: {
        company: 'Retail Investors',
        amount: 'Billions misallocated',
        story: 'Mutual fund ads only show the funds that performed well over the last 10 years (the survivors). Bad funds are quietly closed. Investors pour billions into average companies thinking they are guaranteed winners.'
      }
    },
    quiz: {
      question: 'Why is it a bad idea to copy a famous billionaire dropping out of college?',
      options: ['Because college is fun', 'Because of survivorship bias: you don\'t see the thousands who dropped out and failed', 'Because billionaires are lucky', 'Because dropping out is expensive'],
      answer: 1
    }
  },
  {
    id: 'halo-effect',
    name: 'Halo Effect',
    emoji: '😇',
    tagline: 'One good trait blinds you to the rest',
    analogy: 'If a kid is amazing at sports, you might automatically assume they are also great at math and super nice. Being good at one thing casts a glowing "halo" that makes everything look good.',
    explanation: 'The Halo Effect is a cognitive bias in which our overall impression of a person or brand influences how we feel and think about their specific character traits or products.',
    diagramHTML: '<div class="bias-viz">✨ Looks nice! ➔ Must be smart, reliable, and perfect.</div>',
    realWorld: {
      saved: {
        company: 'Apple',
        amount: '$50B+ accessories revenue',
        story: 'Apple uses the intense "halo" of the iPhone. Because people love their phone, they automatically assume Apple Watches and AirPods are the best too, creating a massive $50B+ accessories business.'
      },
      cost: {
        company: 'FTX (Crypto)',
        amount: '$8B lost by investors',
        story: 'Investors trusted Sam Bankman-Fried because he had a "halo" of being a young MIT genius billionaire. They assumed he was trustworthy, ignoring lack of accounting. $8B evaporated.'
      }
    },
    quiz: {
      question: 'Buying a perfume just because your favorite actor is on the bottle is an example of:',
      options: ['The Halo Effect', 'Status Quo Bias', 'Anchoring', 'MECE'],
      answer: 0
    }
  },
  {
    id: 'recency-bias',
    name: 'Recency Bias',
    emoji: '🕒',
    tagline: 'Yesterday feels like forever',
    analogy: 'Your favorite baseball team loses one game yesterday, and you suddenly think, "We are the worst team ever!" You completely forget they won 10 games in a row before that.',
    explanation: 'Recency Bias is the tendency to place too much emphasis on experiences that are freshest in your memory—even if they are not the most relevant or reliable data over the long term.',
    diagramHTML: '<div class="bias-viz">Historical Data: 📈📈📈 <br>Yesterday: 📉 ➔ "It\'s going to crash forever!"</div>',
    realWorld: {
      saved: {
        company: 'Vanguard',
        amount: '$8T+ managed',
        story: 'Vanguard builds index funds that ignore recent market panics and stick to long-term math. By ignoring recency bias, they manage over $8T and build massive wealth for clients.'
      },
      cost: {
        company: 'Homebuyers (2008)',
        amount: '$10T wealth destroyed',
        story: 'Leading up to 2008, people suffered recency bias: home prices had gone up recently, so everyone assumed they would go up forever. The crash destroyed $10T in household wealth.'
      }
    },
    quiz: {
      question: 'Which thought is caused by recency bias?',
      options: ['It rained yesterday, so it will probably rain every day this week', 'I checked the weather report for the year', 'Summer is hotter than winter', 'Water makes things wet'],
      answer: 0
    }
  },
  {
    id: 'loss-aversion',
    name: 'Loss Aversion',
    emoji: '😭',
    tagline: 'Losing hurts more than winning feels good',
    analogy: 'Losing a $5 bill makes you incredibly sad, but finding a $5 bill only makes you a little bit happy. Our brains hate losing things about twice as much as we enjoy gaining them.',
    explanation: 'Loss Aversion refers to people\'s tendency to prefer avoiding losses to acquiring equivalent gains. It means fear of failure often stops people from taking logical risks.',
    diagramHTML: '<div class="bias-viz">Gain $10: 🙂 <br>Lose $10: 🤬😭 (Feels 2x worse)</div>',
    realWorld: {
      saved: {
        company: 'Software as a Service (SaaS)',
        amount: '$300B+ industry',
        story: 'Companies offer "Free Trials." Once you have the software, canceling feels like a "loss." Loss aversion kicks in, you keep paying, and it built a $300B+ software industry.'
      },
      cost: {
        company: 'Kodak',
        amount: 'Company lost ($30B)',
        story: 'Kodak was so terrified of losing their highly profitable film business that they refused to pivot to digital cameras (which they invented). Loss aversion caused them to lose everything.'
      }
    },
    quiz: {
      question: 'According to loss aversion, which is harder for most people to do?',
      options: ['Win a free hat', 'Give away a hat they already own', 'Buy a hat', 'Look at a hat'],
      answer: 1
    }
  }
];

const TOOLS = [
  {
    id: 'hypothesis-driven',
    name: 'Hypothesis-Driven Thinking',
    emoji: '🧪',
    tagline: 'Guess first, then test it',
    analogy: 'Like a scientist! Make your best guess first ("I bet plants grow faster with music"), then run an experiment to try and prove yourself wrong. It saves time wandering aimlessly.',
    explanation: 'Instead of looking at a mountain of data and wondering what it means, you start with a likely answer (a hypothesis). Then, you only collect the specific data needed to prove or disprove your guess.',
    diagramHTML: '<div class="process-flow">Hypothesis ➡️ Test ➡️ Data ➡️ Conclusion</div>',
    realWorld: {
      saved: {
        company: 'Amazon',
        amount: 'Billions in revenue',
        story: 'Amazon doesn\'t just guess what website colors work; they create a hypothesis ("a red button increases sales") and run A/B tests on millions of users, driving billions in extra sales.'
      },
      cost: {
        company: 'MoviePass',
        amount: 'Bankrupt ($70M/mo burn)',
        story: 'MoviePass ran on a blind guess without testing a hypothesis. They assumed "unlimited movies for $10/month" would magically make money later. They burned $70M a month and vanished.'
      }
    },
    quiz: {
      question: 'What is a "hypothesis"?',
      options: ['A final fact', 'An educated guess that you test', 'A type of animal', 'A chart'],
      answer: 1
    }
  },
  {
    id: 'five-whys',
    name: 'Root Cause Analysis (5 Whys)',
    emoji: '⛏️',
    tagline: 'Dig deeper than the surface',
    analogy: 'Imagine being an annoying toddler asking "But WHY?" five times in a row until the adult finally tells you the real, deep-down reason for something.',
    explanation: 'When a problem happens, the first cause you see is rarely the real one. By asking "Why?" five times, you strip away the symptoms and find the root cause of the issue so it never happens again.',
    diagramHTML: '<div class="tree-diagram" style="text-align:left; padding-left:20px;">Problem<br>↳ Why? (Symptom)<br>&nbsp;&nbsp;↳ Why? (Process)<br>&nbsp;&nbsp;&nbsp;&nbsp;↳ Why? (System)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↳ Why? (Root Cause!)</div>',
    realWorld: {
      saved: {
        company: 'Toyota',
        amount: 'Billions saved',
        story: 'Toyota invented the 5 Whys. When a machine stopped, they didn\'t just replace the fuse; they asked why it blew until they found the oil pump was failing. This created world-class reliability.'
      },
      cost: {
        company: 'NASA (Challenger)',
        amount: '$12B+ cost, lives lost',
        story: 'NASA knew the shuttle O-rings got damaged on earlier flights, but didn\'t ask enough "whys" to realize cold weather made them fail entirely. The oversight caused a tragic disaster.'
      }
    },
    quiz: {
      question: 'What is the goal of asking "Why?" five times?',
      options: ['To annoy your boss', 'To find the true root cause hiding underneath a problem', 'To waste time', 'To make a list of 5 problems'],
      answer: 1
    }
  },
  {
    id: 'decision-matrix',
    name: 'Decision Matrix',
    emoji: '📝',
    tagline: 'Score your options logically',
    analogy: 'It’s like scoring your options like a video game. You give points for cost, speed, and coolness. The option with the highest total score wins—no emotional guessing required!',
    explanation: 'A decision matrix is a table used to evaluate and prioritize a list of options. You list criteria, assign weights to how important they are, and score each option. It takes emotion out of hard choices.',
    diagramHTML: '<div style="background:#f4f4f4; padding:10px; border-radius:5px;"><table style="width:100%; text-align:center;"><tr><th>Option</th><th>Cost (x2)</th><th>Speed (x1)</th><th>Total</th></tr><tr><td>Plan A</td><td>5</td><td>3</td><td>13</td></tr><tr><td>Plan B</td><td>2</td><td>5</td><td>9</td></tr></table></div>',
    realWorld: {
      saved: {
        company: 'SpaceX',
        amount: '~$50M saved per launch',
        story: 'SpaceX used rigorous mathematical criteria in a decision matrix to decide that landing and reusing rockets was better than throwing them away, saving around $50M on every single launch.'
      },
      cost: {
        company: 'UK NHS IT System',
        amount: '$12B wasted',
        story: 'The UK health system chose software vendors based on relationships and politics rather than a strict decision matrix. The system failed completely and $12B of taxpayer money was written off.'
      }
    },
    quiz: {
      question: 'Why use a decision matrix instead of just picking your favorite option?',
      options: ['It takes emotion out and uses math to find the best choice', 'It looks cool in a presentation', 'It makes the choice harder', 'It picks the most expensive option'],
      answer: 0
    }
  },
  {
    id: 'scenario-planning',
    name: 'Scenario Planning',
    emoji: '🔮',
    tagline: 'Play "What If?" with the future',
    analogy: 'Imagine planning a picnic. You play "What If?"—what if it’s sunny? What if it rains? What if ants attack? If you plan for all three, your picnic won’t be ruined no matter what happens.',
    explanation: 'Scenario planning involves creating multiple stories about how the future might unfold (usually Best Case, Worst Case, and Most Likely). Companies then prepare plans for each, so nothing catches them off guard.',
    diagramHTML: '<div class="tree-diagram" style="text-align:center;">Today<br>↙️ &nbsp; ⬇️ &nbsp; ↘️<br>Worst Case &nbsp; Expected &nbsp; Best Case</div>',
    realWorld: {
      saved: {
        company: 'Shell Oil',
        amount: 'Rose to #2 in the world',
        story: 'In the 1970s, Shell ran scenarios asking "what if middle-eastern oil is cut off?" When the 1973 oil crisis actually happened, they were the only ones prepared and skyrocketed to industry dominance.'
      },
      cost: {
        company: 'Lehman Brothers',
        amount: '$600B bankruptcy',
        story: 'Lehman Brothers had no worst-case scenario plan for if the housing market crashed. When it did in 2008, they went completely bankrupt, destroying $600B and triggering a global crisis.'
      }
    },
    quiz: {
      question: 'What is the main point of Scenario Planning?',
      options: ['To accurately predict the exact future', 'To be prepared for multiple different futures', 'To ignore the future', 'To change the past'],
      answer: 1
    }
  },
  {
    id: 'stakeholder-mapping',
    name: 'Stakeholder Mapping',
    emoji: '🗺️',
    tagline: 'Who cares and who has power?',
    analogy: 'Figure out who cares about your treehouse project. Your best friend is a cheerleader (loves it), the angry neighbor is a blocker (has power to stop it), and your dog just wants to watch.',
    explanation: 'A visual tool to analyze the people impacted by a project based on their Power (ability to stop/help) and Interest (how much they care). It tells you exactly who you need to keep happy vs just keep informed.',
    diagramHTML: '<div class="matrix-2x2"><div class="quadrant">Keep Satisfied (High Power, Low Interest)</div><div class="quadrant">Manage Closely (High Power, High Interest)</div><div class="quadrant">Monitor (Low Power, Low Interest)</div><div class="quadrant">Keep Informed (Low Power, High Interest)</div></div>',
    realWorld: {
      saved: {
        company: 'Disney',
        amount: '$5B+ projects smoothly built',
        story: 'Disney maps stakeholders meticulously when building new parks. By managing local politicians, environmental groups, and fans correctly, they complete massive $5B mega-projects smoothly.'
      },
      cost: {
        company: 'Amazon (HQ2)',
        amount: '$25B plan abandoned',
        story: 'Amazon tried to build a headquarters in NYC but failed to map local community politicians (High Power, High Interest). The backlash forced them to humiliatingly abandon the $25B plan.'
      }
    },
    quiz: {
      question: 'How do you handle someone with High Power and High Interest in your project?',
      options: ['Ignore them', 'Manage them closely and keep them very happy', 'Just send them an email once a year', 'Argue with them'],
      answer: 1
    }
  },
  {
    id: 'pyramid-principle',
    name: 'Communication Pyramid',
    emoji: '🔺',
    tagline: 'Start with the answer',
    analogy: 'When telling a story, give the ending right away! "The butler did it!" Then, explain the clues. Don\'t make busy people wait 20 minutes to find out what happened.',
    explanation: 'The Pyramid Principle (created by Barbara Minto) is a way to structure communication. You state the core answer or recommendation first, followed by key supporting arguments, and finally the detailed data.',
    diagramHTML: '<div class="pyramid-diagram" style="text-align:center;">🔺 The Answer<br>▃▃ Key Arguments ▃▃<br>████ Supporting Data ████</div>',
    realWorld: {
      saved: {
        company: 'McKinsey & Company',
        amount: '$15B consulting empire',
        story: 'McKinsey built a multi-billion dollar empire on this exact communication style. Because they give CEOs the answer in the first 10 seconds, they are seen as incredibly effective advisors.'
      },
      cost: {
        company: 'BP (Deepwater Horizon)',
        amount: '$65B in damages',
        story: 'During their massive oil spill, BP\'s CEO communicated defensively, hiding the answer and famously complaining "I\'d like my life back." The terrible communication destroyed trust and cost them $65B.'
      }
    },
    quiz: {
      question: 'According to the Pyramid Principle, where does the main recommendation go in a presentation?',
      options: ['On the very last slide', 'Hidden in the middle', 'On the very first slide', 'In an email afterwards'],
      answer: 2
    }
  }
];

class ConsultingDeck {
  constructor() {
    this.allConcepts = [
      ...FRAMEWORKS.map(f => ({...f, category: 'framework'})),
      ...BIASES.map(b => ({...b, category: 'bias'})),
      ...TOOLS.map(t => ({...t, category: 'tool'}))
    ];
    this.expandedCards = new Set();
    this.quizAnswers = {};
    this.searchQuery = '';
    this.init();
  }

  init() {
    this.render();
    this.setupEventListeners();
    this.setupScrollAnimations();
  }

  render() {
    const app = document.getElementById('app');
    if (!app) return; // safety
    app.innerHTML = this.renderHero() + 
      this.renderStickyNav() + 
      this.renderSection('🧩', 'Consulting Frameworks', 'The essential thinking tools used by McKinsey, BCG, and Bain consultants worldwide', FRAMEWORKS, 'framework') + 
      this.renderSection('🧠', 'Decision Biases', 'Mental traps that trick even the smartest people into making bad decisions', BIASES, 'bias') + 
      this.renderSection('🛠️', 'Problem-Solving Tools', 'Practical techniques to crack any problem like a pro', TOOLS, 'tool') + 
      this.renderFooter();
  }

  renderHero() {
    return `<section id="hero">
      <div class="hero-content">
        <h1 class="hero-title">The Consulting Playbook</h1>
        <p class="hero-subtitle">Every framework, bias & tool used by the world's top consultants — explained like you're 10 🎒</p>
        <div class="hero-search-container">
          <input type="text" class="search-input" id="searchInput" placeholder="🔍 Search any concept..." autocomplete="off">
          <div class="search-results-dropdown" id="searchDropdown"></div>
        </div>
        <div class="hero-stats">
          <div class="stat-item"><span class="stat-number">${FRAMEWORKS.length}</span><span class="stat-label">Frameworks</span></div>
          <div class="stat-item"><span class="stat-number">${BIASES.length}</span><span class="stat-label">Biases</span></div>
          <div class="stat-item"><span class="stat-number">${TOOLS.length}</span><span class="stat-label">Tools</span></div>
        </div>
      </div>
    </section>`;
  }

  renderStickyNav() {
    return `<nav id="sticky-nav"><div class="nav-container"><div class="nav-links">
      <button class="nav-link active" data-section="frameworks">🧩 Frameworks</button>
      <button class="nav-link" data-section="biases">🧠 Biases</button>
      <button class="nav-link" data-section="tools">🛠️ Tools</button>
    </div></div></nav>`;
  }

  renderSection(emoji, title, description, items, category) {
    return `<section class="category-section" id="${category}s">
      <div class="section-header">
        <span class="section-icon">${emoji}</span>
        <h2 class="section-title">${title}</h2>
        <p class="section-description">${description}</p>
      </div>
      <div class="cards-grid">${items.map((item, i) => this.renderCard(item, category, i)).join('')}</div>
    </section>`;
  }

  renderCard(item, category, index) {
    return `<div class="concept-card ${category}" id="card-${item.id}" style="animation-delay: ${index * 0.1}s">
      <div class="card-header" onclick="deck.toggleCard('${item.id}')">
        <span class="card-emoji">${item.emoji}</span>
        <div><h3 class="card-title">${item.name}</h3><p class="card-tagline">${item.tagline}</p></div>
        <button class="card-expand-btn" aria-label="Expand">▼</button>
      </div>
      <div class="card-body" id="body-${item.id}">
        <div class="analogy-box">🧒 <strong>Think of it like:</strong> ${item.analogy}</div>
        <div class="explanation-section"><div class="section-label">📚 What is it?</div><p>${item.explanation}</p></div>
        ${item.diagramHTML ? `<div class="diagram-container"><div class="section-label">🎨 See it in action</div>${item.diagramHTML}</div>` : ''}
        <div class="real-world-section">
          <div class="money-saved"><div class="section-label">💰 Saved Big Money</div><div class="rw-company">${item.realWorld.saved.company}</div><div class="rw-amount">${item.realWorld.saved.amount}</div><div class="rw-story">${item.realWorld.saved.story}</div></div>
          <div class="money-lost"><div class="section-label">💸 Cost Big Money</div><div class="rw-company">${item.realWorld.cost.company}</div><div class="rw-amount">${item.realWorld.cost.amount}</div><div class="rw-story">${item.realWorld.cost.story}</div></div>
        </div>
        <div class="quiz-section"><div class="section-label">🧠 Quick Quiz</div><p class="quiz-question">${item.quiz.question}</p><div class="quiz-options">${item.quiz.options.map((opt, i) => `<button class="quiz-option" onclick="deck.checkAnswer('${item.id}', ${i}, ${item.quiz.answer})">${opt}</button>`).join('')}</div><div class="quiz-feedback" id="feedback-${item.id}"></div></div>
      </div>
    </div>`;
  }

  renderFooter() {
    return `<footer id="footer">
      <p>Built with 💡 — The Consulting Playbook</p>
      <div class="progress-bar"><div class="progress-fill" id="progressFill"></div></div>
      <p class="progress-text" id="progressText">0 of ${this.allConcepts.length} concepts explored</p>
    </footer>
    <button id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>`;
  }

  toggleCard(id) {
    const body = document.getElementById(`body-${id}`);
    const card = document.getElementById(`card-${id}`);
    const btn = card.querySelector('.card-expand-btn');
    if (!body || !card || !btn) return;

    if (this.expandedCards.has(id)) {
      this.expandedCards.delete(id);
      body.classList.remove('expanded');
      card.classList.remove('expanded');
      btn.textContent = '▼';
    } else {
      this.expandedCards.add(id);
      body.classList.add('expanded');
      card.classList.add('expanded');
      btn.textContent = '▲';
    }
    this.updateProgress();
  }

  checkAnswer(id, selected, correct) {
    const feedback = document.getElementById(`feedback-${id}`);
    const card = document.getElementById(`card-${id}`);
    const options = card.querySelectorAll('.quiz-option');
    options.forEach((opt, i) => {
      opt.disabled = true;
      if (i === correct) opt.classList.add('correct');
      if (i === selected && selected !== correct) opt.classList.add('wrong');
    });
    feedback.textContent = selected === correct ? '🎉 Correct! You\'re thinking like a consultant!' : `❌ Not quite! The correct answer is highlighted in green.`;
    feedback.className = `quiz-feedback ${selected === correct ? 'correct' : 'wrong'}`;
  }

  updateProgress() {
    const explored = this.expandedCards.size;
    const total = this.allConcepts.length;
    const pct = Math.round((explored / total) * 100);
    const fill = document.getElementById('progressFill');
    const text = document.getElementById('progressText');
    if (fill) fill.style.width = `${pct}%`;
    if (text) text.textContent = `${explored} of ${total} concepts explored (${pct}%)`;
  }

  setupEventListeners() {
    // Search
    const input = document.getElementById('searchInput');
    const dropdown = document.getElementById('searchDropdown');
    
    if (input && dropdown) {
      input.addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        if (q.length < 2) { dropdown.classList.remove('visible'); return; }
        const matches = this.allConcepts.filter(c => 
          c.name.toLowerCase().includes(q) || 
          c.tagline.toLowerCase().includes(q) || 
          c.analogy.toLowerCase().includes(q)
        );
        if (matches.length === 0) { 
          dropdown.innerHTML = '<div class="search-no-results">No results found</div>'; 
        } else { 
          dropdown.innerHTML = matches.map(m => `<div class="search-result-item" onclick="deck.scrollToCard('${m.id}')">${m.emoji} ${m.name}<span class="search-category">${m.category || ''}</span></div>`).join(''); 
        }
        dropdown.classList.add('visible');
      });
      document.addEventListener('click', (e) => { 
        if (!e.target.closest('.hero-search-container')) dropdown.classList.remove('visible'); 
      });
    }

    // Sticky nav
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        const section = document.getElementById(link.dataset.section);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Scroll to top button & active nav sync
    window.addEventListener('scroll', () => {
      const btn = document.getElementById('scroll-top');
      if (btn) btn.classList.toggle('visible', window.scrollY > 500);

      const sections = document.querySelectorAll('.category-section');
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= 150 && rect.bottom > 150) {
          navLinks.forEach(l => l.classList.remove('active'));
          const targetLink = document.querySelector(`.nav-link[data-section="${section.id}"]`);
          if (targetLink) targetLink.classList.add('active');
        }
      });
    });
  }

  scrollToCard(id) {
    const dropdown = document.getElementById('searchDropdown');
    const input = document.getElementById('searchInput');
    if (dropdown) dropdown.classList.remove('visible');
    if (input) input.value = '';
    
    const card = document.getElementById(`card-${id}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (!this.expandedCards.has(id)) this.toggleCard(id);
      card.classList.add('highlight');
      setTimeout(() => card.classList.remove('highlight'), 2000);
    }
  }

  setupScrollAnimations() {
    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
      document.querySelectorAll('.concept-card').forEach(card => observer.observe(card));
    }
  }
}

// Initialize on DOM load if not already ready, otherwise init immediately
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { window.deck = new ConsultingDeck(); });
} else {
  window.deck = new ConsultingDeck();
}
