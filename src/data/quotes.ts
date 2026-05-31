export type QuoteCategory =
  | 'entrepreneurship'
  | 'business'
  | 'health'
  | 'fitness'
  | 'life'
  | 'time'
  | 'money'
  | 'mindset'

export interface DailyQuote {
  text: string
  author?: string
  category: QuoteCategory
}

export const QUOTE_CATEGORY_LABELS: Record<QuoteCategory, string> = {
  entrepreneurship: 'Entrepreneurship',
  business: 'Business',
  health: 'Health',
  fitness: 'Fitness',
  life: 'Life',
  time: 'Time',
  money: 'Money',
  mindset: 'Mindset',
}

export const DAILY_QUOTES: DailyQuote[] = [
  { category: 'entrepreneurship', text: 'The way to get started is to quit talking and begin doing.', author: 'Walt Disney' },
  { category: 'entrepreneurship', text: 'Ideas are easy. Implementation is hard.', author: 'Guy Kawasaki' },
  { category: 'entrepreneurship', text: 'If you are not embarrassed by the first version of your product, you\'ve launched too late.', author: 'Reid Hoffman' },
  { category: 'entrepreneurship', text: 'Risk more than others think is safe. Dream more than others think is practical.', author: 'Howard Schultz' },
  { category: 'entrepreneurship', text: 'The best time to plant a tree was 20 years ago. The second best time is now.', author: 'Chinese proverb' },
  { category: 'business', text: 'Your most unhappy customers are your greatest source of learning.', author: 'Bill Gates' },
  { category: 'business', text: 'Price is what you pay. Value is what you get.', author: 'Warren Buffett' },
  { category: 'business', text: 'The secret of change is to focus all of your energy not on fighting the old, but on building the new.', author: 'Socrates' },
  { category: 'business', text: 'Opportunities don\'t happen. You create them.', author: 'Chris Grosser' },
  { category: 'business', text: 'Done is better than perfect.', author: 'Sheryl Sandberg' },
  { category: 'health', text: 'Take care of your body. It\'s the only place you have to live.', author: 'Jim Rohn' },
  { category: 'health', text: 'He who has health has hope; and he who has hope has everything.', author: 'Thomas Carlyle' },
  { category: 'health', text: 'Sleep is the best meditation.', author: 'Dalai Lama' },
  { category: 'health', text: 'A healthy outside starts from the inside.', author: 'Robert Urich' },
  { category: 'health', text: 'Rest when you\'re weary. Refresh and renew yourself.', author: 'Ralph Marston' },
  { category: 'fitness', text: 'The only bad workout is the one that didn\'t happen.' },
  { category: 'fitness', text: 'Strength does not come from physical capacity. It comes from an indomitable will.', author: 'Mahatma Gandhi' },
  { category: 'fitness', text: 'Your body can stand almost anything. It\'s your mind you have to convince.' },
  { category: 'fitness', text: 'Don\'t wish for a good body. Work for it.' },
  { category: 'fitness', text: 'The pain you feel today will be the strength you feel tomorrow.' },
  { category: 'life', text: 'Life is 10% what happens to you and 90% how you react to it.', author: 'Charles R. Swindoll' },
  { category: 'life', text: 'In the middle of every difficulty lies opportunity.', author: 'Albert Einstein' },
  { category: 'life', text: 'Not how long, but how well you have lived is the main thing.', author: 'Seneca' },
  { category: 'life', text: 'The purpose of our lives is to be happy.', author: 'Dalai Lama' },
  { category: 'life', text: 'Life shrinks or expands in proportion to one\'s courage.', author: 'Anaïs Nin' },
  { category: 'time', text: 'The key is in not spending time, but in investing it.', author: 'Stephen R. Covey' },
  { category: 'time', text: 'Time is what we want most, but what we use worst.', author: 'William Penn' },
  { category: 'time', text: 'You may delay, but time will not.', author: 'Benjamin Franklin' },
  { category: 'time', text: 'Lost time is never found again.', author: 'Benjamin Franklin' },
  { category: 'time', text: 'Either you run the day, or the day runs you.', author: 'Jim Rohn' },
  { category: 'money', text: 'Do not save what is left after spending, but spend what is left after saving.', author: 'Warren Buffett' },
  { category: 'money', text: 'It\'s not how much money you make, but how much money you keep.', author: 'Robert Kiyosaki' },
  { category: 'money', text: 'Wealth is not about having a lot of money; it\'s about having a lot of options.', author: 'Chris Rock' },
  { category: 'money', text: 'Formal education will make you a living; self-education will make you a fortune.', author: 'Jim Rohn' },
  { category: 'money', text: 'Every penny saved is a penny earned.', author: 'Benjamin Franklin' },
  { category: 'mindset', text: 'Whether you think you can or you think you can\'t, you\'re right.', author: 'Henry Ford' },
  { category: 'mindset', text: 'The mind is everything. What you think you become.', author: 'Buddha' },
  { category: 'mindset', text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill' },
  { category: 'mindset', text: 'Act as if what you do makes a difference. It does.', author: 'William James' },
  { category: 'mindset', text: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
  { category: 'entrepreneurship', text: 'Chase the vision, not the money; the money will end up following you.' },
  { category: 'business', text: 'Success usually comes to those who are too busy to be looking for it.', author: 'Henry David Thoreau' },
  { category: 'health', text: 'Wellness is the complete integration of body, mind, and spirit.' },
  { category: 'fitness', text: 'Push yourself, because no one else is going to do it for you.' },
  { category: 'life', text: 'Collect moments, not things.' },
  { category: 'time', text: 'Today is a gift. That\'s why it\'s called the present.' },
  { category: 'money', text: 'Financial peace isn\'t the acquisition of stuff. It\'s learning to live on less than you make.' },
  { category: 'mindset', text: 'Small daily improvements are the key to staggering long-term results.' },
  { category: 'entrepreneurship', text: 'Don\'t be afraid to give up the good to go for the great.', author: 'John D. Rockefeller' },
  { category: 'business', text: 'Quality is the best business plan.', author: 'John Lasseter' },
  { category: 'health', text: 'Happiness is the highest form of health.', author: 'Dalai Lama' },
  { category: 'fitness', text: 'Sweat is fat crying.' },
  { category: 'life', text: 'Be yourself; everyone else is already taken.', author: 'Oscar Wilde' },
  { category: 'time', text: 'The future depends on what you do today.', author: 'Mahatma Gandhi' },
  { category: 'money', text: 'An investment in knowledge pays the best interest.', author: 'Benjamin Franklin' },
  { category: 'mindset', text: 'What lies behind us and what lies before us are tiny matters compared to what lies within us.', author: 'Ralph Waldo Emerson' },
]
