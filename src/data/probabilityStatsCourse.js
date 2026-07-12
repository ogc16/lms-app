export const probabilityStatsCourse = {
  id: 'probability_stats',
  title: 'Probability and Statistics I',
  subtitle: 'STA 2100 — Probability and Statistics I',
  icon: '📈',
  color: '#ea580c',
  bgColor: '#FFF7ED',
  description: 'Fundamentals of probability theory and statistical analysis including descriptive statistics, probability distributions, and hypothesis testing.',
  chapters: [
    {
      id: 'ps_chapter',
      title: 'Probability and Statistics',
      lessons: [
        {
          id: 'ps_descriptive_intro',
          title: 'Descriptive Statistics',
          content: 'Descriptive statistics summarize and describe the main features of a dataset.\n\nMeasures of central tendency:\n• Mean (average) - Sum of values divided by count\n• Median - Middle value when sorted\n• Mode - Most frequent value\n\nMeasures of dispersion:\n• Range - Max minus min\n• Variance - Average squared deviation from mean\n• Standard deviation - Square root of variance\n\nData visualization: histograms, box plots, scatter plots, bar charts.\n\nThese concepts are fundamental for data analysis in any field.',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Descriptive Statistics"?',
              options: [
                'Understanding the core concepts of Descriptive Statistics',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Descriptive Statistics?',
              options: [
                'Mean (average) - Sum of values divided by count',
                'Descriptive Statistics is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Descriptive Statistics?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Descriptive Statistics, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Descriptive Statistics?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Descriptive Statistics is accurate?',
              options: [
                'Median - Middle value when sorted',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Descriptive Statistics relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Descriptive Statistics?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Descriptive Statistics, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Descriptive Statistics, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],




quiz: [
            {
              question: 'What is the mean of the dataset {2, 4, 6, 8, 10}?',
              options: ['4', '6', '8', '5'],
              correct: 1
            },
            {
              question: 'Which measure of central tendency is most affected by outliers?',
              options: ['Median', 'Mode', 'Mean', 'Range'],
              correct: 2
            },
            {
              question: 'What is the range of the dataset {3, 7, 1, 9, 4}?',
              options: ['6', '7', '8', '9'],
              correct: 2
            },
            {
              question: 'A box plot displays which of the following?',
              options: ['Mean and standard deviation', 'Five-number summary', 'Individual data points', 'Frequency counts'],
              correct: 1
            },
            {
              question: 'The standard deviation is the square root of which measure?',
              options: ['Range', 'Mean', 'Variance', 'Median'],
              correct: 2
            }
          ]
        },
        {
          id: 'ps_probability_intro',
          title: 'Probability Theory',
          content: 'Probability is the mathematical framework for quantifying uncertainty.\n\nKey concepts:\n• Sample space - All possible outcomes\n• Event - A subset of the sample space\n• Probability of event A: P(A) = favorable outcomes / total outcomes\n\nProbability rules:\n• Addition rule: P(A∪B) = P(A) + P(B) - P(A∩B)\n• Multiplication rule: P(A∩B) = P(A) × P(B|A)\n• Conditional probability: P(B|A) = P(A∩B) / P(A)\n\nRandom variables:\n• Discrete - Countable outcomes (binomial, Poisson)\n• Continuous - Measurable outcomes (normal, exponential)\n\nBayes\' Theorem: P(A|B) = P(B|A) × P(A) / P(B)',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Probability Theory"?',
              options: [
                'Understanding the core concepts of Probability Theory',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Probability Theory?',
              options: [
                'Sample space - All possible outcomes',
                'Probability Theory is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Probability Theory?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Probability Theory, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Probability Theory?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Probability Theory is accurate?',
              options: [
                'Event - A subset of the sample space',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Probability Theory relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Probability Theory?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Probability Theory, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Probability Theory, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'What is the sample space?',
              options: ['The most likely outcome', 'All possible outcomes', 'The favorable outcomes', 'The sum of probabilities'],
              correct: 1
            },
            {
              question: 'If P(A) = 0.3 and P(B) = 0.5, what is P(A∪B) when A and B are mutually exclusive?',
              options: ['0.15', '0.8', '0.65', '0.5'],
              correct: 1
            },
            {
              question: 'What is the formula for conditional probability P(B|A)?',
              options: ['P(A) / P(B)', 'P(A∩B) / P(A)', 'P(A) × P(B)', 'P(A∩B) / P(B)'],
              correct: 1
            },
            {
              question: 'Which type of random variable has countable outcomes?',
              options: ['Continuous', 'Discrete', 'Normal', 'Exponential'],
              correct: 1
            },
            {
              question: 'Bayes\' Theorem is used to find:',
              options: ['Total probability', 'Posterior probability from prior and likelihood', 'Variance of a distribution', 'Mean of a dataset'],
              correct: 1
            }
          ]
        },
        {
          id: 'ps_discrete_intro',
          title: 'Discrete Probability Distributions',
          content: 'A discrete probability distribution assigns probabilities to each possible value of a discrete random variable.\n\nRequirements:\n• 0 ≤ P(x) ≤ 1 for all x\n• ΣP(x) = 1\n\nExpected value: E(X) = Σx · P(x)\nVariance: Var(X) = E(X²) - [E(X)]²\n\nCommon discrete distributions:\n\nBinomial distribution B(n, p):\n• Fixed number of independent trials (n)\n• Each trial has success probability p\n• P(X = k) = C(n,k) · pᵏ · (1-p)ⁿ⁻ᵏ\n• Mean = np, Variance = np(1-p)\n\nPoisson distribution P(λ):\n• Models rare events in fixed intervals\n• P(X = k) = (λᵏ · e⁻λ) / k!\n• Mean = Variance = λ\n\nGeometric distribution:\n• Number of trials until first success\n• P(X = k) = (1-p)ᵏ⁻¹ · p',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Discrete Probability Distributions"?',
              options: [
                'Understanding the core concepts of Discrete Probability Distributions',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Discrete Probability Distributions?',
              options: [
                '0 ≤ P(x) ≤ 1 for all x',
                'Discrete Probability Distributions is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Discrete Probability Distributions?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Discrete Probability Distributions, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Discrete Probability Distributions?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Discrete Probability Distributions is accurate?',
              options: [
                'ΣP(x) = 1',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Discrete Probability Distributions relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Discrete Probability Distributions?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Discrete Probability Distributions, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Discrete Probability Distributions, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'What must be true for a valid probability distribution?',
              options: ['P(x) > 0 for all x', 'ΣP(x) = 0', 'ΣP(x) = 1', 'P(x) = 1/n for all x'],
              correct: 2
            },
            {
              question: 'In a binomial distribution with n = 10 and p = 0.3, what is the expected value?',
              options: ['3', '7', '10', '0.3'],
              correct: 0
            },
            {
              question: 'The Poisson distribution is appropriate for modeling:',
              options: ['Coin flips', 'Number of customers per hour', 'Heights of students', 'Blood types'],
              correct: 1
            },
            {
              question: 'For a Poisson distribution with λ = 4, what is the variance?',
              options: ['2', '4', '8', '16'],
              correct: 1
            },
            {
              question: 'The geometric distribution models:',
              options: ['Number of successes in n trials', 'Time between events', 'Trials until first success', 'Number of events in interval'],
              correct: 2
            }
          ]
        },
        {
          id: 'ps_continuous_intro',
          title: 'Continuous Probability Distributions',
          content: 'A continuous random variable can take any value in an interval. Its distribution is described by a probability density function (PDF).\n\nKey properties:\n• f(x) ≥ 0 for all x\n• Total area under the curve = 1\n• P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx\n• P(X = a) = 0 for any single point\n\nCumulative distribution function (CDF):\nF(x) = P(X ≤ x) = ∫₋∞ˣ f(t) dt\n\nUniform distribution U(a, b):\n• f(x) = 1/(b-a) for a ≤ x ≤ b\n• Mean = (a+b)/2, Variance = (b-a)²/12\n\nExponential distribution Exp(λ):\n• Models time between events\n• f(x) = λe⁻λˣ for x ≥ 0\n• Mean = 1/λ, Variance = 1/λ²\n• Memoryless property: P(X > s+t | X > s) = P(X > t)',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Continuous Probability Distributions"?',
              options: [
                'Understanding the core concepts of Continuous Probability Distributions',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Continuous Probability Distributions?',
              options: [
                'f(x) ≥ 0 for all x',
                'Continuous Probability Distributions is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Continuous Probability Distributions?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Continuous Probability Distributions, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Continuous Probability Distributions?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Continuous Probability Distributions is accurate?',
              options: [
                'Total area under the curve = 1',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Continuous Probability Distributions relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Continuous Probability Distributions?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Continuous Probability Distributions, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Continuous Probability Distributions, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'For a continuous random variable, what is P(X = a)?',
              options: ['1', '0.5', '0', 'Depends on the distribution'],
              correct: 2
            },
            {
              question: 'What does the PDF represent?',
              options: ['Probability of exact values', 'Probability density at a point', 'Cumulative probability', 'Frequency count'],
              correct: 1
            },
            {
              question: 'What is the mean of a uniform distribution on [2, 8]?',
              options: ['3', '5', '6', '10'],
              correct: 1
            },
            {
              question: 'The exponential distribution is memoryless because:',
              options: ['It starts at zero', 'Past events do not affect future probabilities', 'It has constant mean', 'It is symmetric'],
              correct: 1
            },
            {
              question: 'The CDF F(x) represents:',
              options: ['P(X > x)', 'P(X = x)', 'P(X ≤ x)', 'f(x)'],
              correct: 2
            }
          ]
        },
        {
          id: 'ps_normal_intro',
          title: 'The Normal Distribution',
          content: 'The normal (Gaussian) distribution is the most important distribution in statistics.\n\nNormal distribution N(μ, σ²):\n• Bell-shaped, symmetric about μ\n• f(x) = (1/σ√(2π)) · e^(-(x-μ)²/(2σ²))\n• Mean = Median = Mode = μ\n• Total area under curve = 1\n\nThe standard normal distribution Z ~ N(0, 1):\n• Z = (X - μ) / σ\n• Used to find probabilities using Z-tables\n\nKey properties:\n• 68-95-99.7 Rule (Empirical Rule):\n  - 68% within 1σ of mean\n  - 95% within 2σ of mean\n  - 99.7% within 3σ of mean\n\n• P(-1 < Z < 1) ≈ 0.68\n• P(-2 < Z < 2) ≈ 0.95\n• P(-3 < Z < 3) ≈ 0.997\n\nThe Central Limit Theorem states that the sampling distribution of the mean approaches normality as sample size increases, regardless of the population distribution.',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "The Normal Distribution"?',
              options: [
                'Understanding the core concepts of The Normal Distribution',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in The Normal Distribution?',
              options: [
                'Bell-shaped, symmetric about μ',
                'The Normal Distribution is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of The Normal Distribution?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with The Normal Distribution, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning The Normal Distribution?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about The Normal Distribution is accurate?',
              options: [
                'f(x) = (1/σ√(2π)) · e^(-(x-μ)²/(2σ²))',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does The Normal Distribution relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of The Normal Distribution?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving The Normal Distribution, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying The Normal Distribution, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'What percentage of data falls within 2 standard deviations of the mean in a normal distribution?',
              options: ['68%', '95%', '99.7%', '50%'],
              correct: 1
            },
            {
              question: 'What is the Z-score formula?',
              options: ['Z = (μ - X) / σ', 'Z = (X - μ) / σ', 'Z = X / μ', 'Z = σ / X'],
              correct: 1
            },
            {
              question: 'In a standard normal distribution, what is the mean?',
              options: ['0', '1', 'μ', 'σ'],
              correct: 0
            },
            {
              question: 'The Central Limit Theorem applies when:',
              options: ['n is small', 'n is large (typically n ≥ 30)', 'Population is normal', 'Data is categorical'],
              correct: 1
            },
            {
              question: 'If Z ~ N(0, 1), what is P(Z > 0)?',
              options: ['0', '0.25', '0.5', '1'],
              correct: 2
            }
          ]
        },
        {
          id: 'ps_sampling_intro',
          title: 'Sampling Distributions',
          content: 'A sampling distribution is the probability distribution of a statistic computed from all possible samples of a given size.\n\nSampling distribution of the sample mean (x̄):\n• Mean of x̄: μₓ̄ = μ (unbiased)\n• Standard error: σₓ̄ = σ / √n\n• If population is normal, x̄ is normal for any n\n• By CLT, x̄ is approximately normal for large n\n\nKey concepts:\n• Statistic: A numerical summary of a sample\n• Parameter: A numerical summary of a population\n• Bias: Difference between expected value and true parameter\n• Standard error: Standard deviation of a statistic\n\nSample size effects:\n• Larger n → smaller standard error\n• Larger n → sampling distribution more concentrated around μ\n• Doubling n reduces SE by factor of √2\n\nThe sampling distribution of the sample proportion (p̂):\n• Mean: μₚ̂ = p\n• Standard error: σₚ̂ = √(p(1-p)/n)\n• Approximately normal when np ≥ 10 and n(1-p) ≥ 10',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Sampling Distributions"?',
              options: [
                'Understanding the core concepts of Sampling Distributions',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Sampling Distributions?',
              options: [
                'Mean of x̄: μₓ̄ = μ (unbiased)',
                'Sampling Distributions is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Sampling Distributions?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Sampling Distributions, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Sampling Distributions?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Sampling Distributions is accurate?',
              options: [
                'Standard error: σₓ̄ = σ / √n',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Sampling Distributions relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Sampling Distributions?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Sampling Distributions, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Sampling Distributions, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'What is the standard error of the mean?',
              options: ['σ / n', 'σ / √n', 'σ × √n', 'σ² / n'],
              correct: 1
            },
            {
              question: 'The mean of the sampling distribution of x̄ equals:',
              options: ['x̄', 'σ', 'μ', 'σ / √n'],
              correct: 2
            },
            {
              question: 'Doubling the sample size reduces the standard error by:',
              options: ['Half', 'Factor of 2', 'Factor of √2', 'Factor of 4'],
              correct: 2
            },
            {
              question: 'For a sample proportion, what is the minimum sample size for normality?',
              options: ['np ≥ 5 and n(1-p) ≥ 5', 'np ≥ 10 and n(1-p) ≥ 10', 'n ≥ 30', 'n ≥ 100'],
              correct: 1
            },
            {
              question: 'Standard error measures:',
              options: ['Population variability', 'Variability of a statistic across samples', 'Measurement error', 'Sampling bias'],
              correct: 1
            }
          ]
        },
        {
          id: 'ps_confidence_intro',
          title: 'Confidence Intervals',
          content: 'A confidence interval (CI) gives a range of plausible values for a population parameter with a specified confidence level.\n\nGeneral form: Point estimate ± Margin of error\n\nConfidence interval for μ (known σ):\n• x̄ ± z* · (σ / √n)\n• z* is the critical value from standard normal\n• 90%: z* = 1.645, 95%: z* = 1.96, 99%: z* = 2.576\n\nConfidence interval for μ (unknown σ, using t-distribution):\n• x̄ ± t* · (s / √n)\n• t-distribution has heavier tails than normal\n• Degrees of freedom = n - 1\n• As df increases, t* approaches z*\n\nConfidence interval for proportion p:\n• p̂ ± z* · √(p̂(1-p̂)/n)\n\nInterpretation: If we repeated the sampling process many times, approximately C% of the intervals would contain the true parameter.\n\nFactors affecting interval width:\n• Higher confidence → wider interval\n• Larger sample size → narrower interval\n• More variability → wider interval',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Confidence Intervals"?',
              options: [
                'Understanding the core concepts of Confidence Intervals',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Confidence Intervals?',
              options: [
                'x̄ ± z* · (σ / √n)',
                'Confidence Intervals is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Confidence Intervals?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Confidence Intervals, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Confidence Intervals?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Confidence Intervals is accurate?',
              options: [
                'z* is the critical value from standard normal',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Confidence Intervals relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Confidence Intervals?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Confidence Intervals, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Confidence Intervals, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'What is the critical value z* for a 95% confidence interval?',
              options: ['1.28', '1.645', '1.96', '2.576'],
              correct: 2
            },
            {
              question: 'When should you use the t-distribution instead of the normal distribution?',
              options: ['When n is large', 'When population standard deviation is unknown', 'When population is normal', 'When data is skewed'],
              correct: 1
            },
            {
              question: 'Decreasing the confidence level from 95% to 90% will:',
              options: ['Widen the interval', 'Narrow the interval', 'Keep the interval the same', 'Change the point estimate'],
              correct: 1
            },
            {
              question: 'What happens to a confidence interval when sample size increases?',
              options: ['It becomes wider', 'It becomes narrower', 'It stays the same', 'It shifts left'],
              correct: 1
            },
            {
              question: 'Degrees of freedom for a one-sample t-interval equals:',
              options: ['n', 'n - 1', 'n - 2', '2n'],
              correct: 1
            }
          ]
        },
        {
          id: 'ps_hypothesis_intro',
          title: 'Hypothesis Testing',
          content: 'Hypothesis testing is a formal procedure for testing claims about population parameters.\n\nComponents:\n• Null hypothesis (H₀): The status quo, no effect\n• Alternative hypothesis (H₁ or Hₐ): What we want to prove\n• Test statistic: Computed from sample data\n• P-value: Probability of observing the test statistic (or more extreme) if H₀ is true\n• Significance level (α): Threshold for rejecting H₀ (commonly 0.05)\n\nDecision rule:\n• If P-value ≤ α, reject H₀\n• If P-value > α, fail to reject H₀\n\nTypes of errors:\n• Type I error (α): Rejecting H₀ when it is true (false positive)\n• Type II error (β): Failing to reject H₀ when it is false (false negative)\n• Power = 1 - β: Probability of correctly rejecting H₀\n\nOne-sample z-test for μ (known σ):\n• z = (x̄ - μ₀) / (σ / √n)\n\nOne-sample t-test for μ (unknown σ):\n• t = (x̄ - μ₀) / (s / √n)\n\nTwo-tailed vs one-tailed tests:\n• Two-tailed: H₁: μ ≠ μ₀\n• Left-tailed: H₁: μ < μ₀\n• Right-tailed: H₁: μ > μ₀',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Hypothesis Testing"?',
              options: [
                'Understanding the core concepts of Hypothesis Testing',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Hypothesis Testing?',
              options: [
                'Null hypothesis (H₀): The status quo, no effect',
                'Hypothesis Testing is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Hypothesis Testing?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Hypothesis Testing, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Hypothesis Testing?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Hypothesis Testing is accurate?',
              options: [
                'Alternative hypothesis (H₁ or Hₐ): What we want to prove',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Hypothesis Testing relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Hypothesis Testing?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Hypothesis Testing, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Hypothesis Testing, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'What is a Type I error?',
              options: ['Failing to reject a false H₀', 'Rejecting a true H₀', 'Accepting a true H₁', 'Rejecting a false H₁'],
              correct: 1
            },
            {
              question: 'If P-value = 0.03 and α = 0.05, what is the decision?',
              options: ['Reject H₀', 'Fail to reject H₀', 'Accept H₀', 'Cannot determine'],
              correct: 0
            },
            {
              question: 'The significance level α represents:',
              options: ['Probability of Type II error', 'Probability of Type I error', 'Power of the test', 'Confidence level'],
              correct: 1
            },
            {
              question: 'In a two-tailed test, the P-value is:',
              options: ['The area in one tail', 'The area in both tails', 'The area between the mean and test statistic', 'The confidence level'],
              correct: 1
            },
            {
              question: 'Power of a test increases when:',
              options: ['α decreases', 'Sample size increases', 'β increases', 'Effect size decreases'],
              correct: 1
            }
          ]
        },
        {
          id: 'ps_chi_square_intro',
          title: 'Chi-Square Tests',
          content: 'Chi-square (χ²) tests are used for categorical data analysis.\n\nChi-square goodness-of-fit test:\n• Tests if a sample distribution matches an expected distribution\n• H₀: The data follow the specified distribution\n• χ² = Σ[(O - E)² / E]\n  where O = observed frequency, E = expected frequency\n• Degrees of freedom = number of categories - 1\n\nChi-square test of independence:\n• Tests if two categorical variables are independent\n• H₀: Variables are independent\n• Uses contingency table of observed frequencies\n• Expected frequency = (row total × column total) / grand total\n• df = (rows - 1)(columns - 1)\n\nAssumptions:\n• Data are frequencies (counts), not percentages\n• Expected frequency in each cell ≥ 5\n• Observations are independent\n\nProperties of chi-square distribution:\n• Right-skewed\n• Degrees of freedom determine shape\n• Mean = df, Variance = 2·df\n• Always non-negative',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Chi-Square Tests"?',
              options: [
                'Understanding the core concepts of Chi-Square Tests',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Chi-Square Tests?',
              options: [
                'Tests if a sample distribution matches an expected distribution',
                'Chi-Square Tests is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Chi-Square Tests?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Chi-Square Tests, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Chi-Square Tests?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Chi-Square Tests is accurate?',
              options: [
                'H₀: The data follow the specified distribution',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Chi-Square Tests relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Chi-Square Tests?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Chi-Square Tests, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Chi-Square Tests, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'In the chi-square formula, what does O represent?',
              options: ['Observed frequency', 'Expected frequency', 'Overall total', 'Observed mean'],
              correct: 0
            },
            {
              question: 'What are the degrees of freedom for a goodness-of-fit test with 5 categories?',
              options: ['5', '4', '6', '25'],
              correct: 1
            },
            {
              question: 'The chi-square test of independence is used when:',
              options: ['Data are continuous', 'Both variables are categorical', 'Means are being compared', 'Variances are equal'],
              correct: 1
            },
            {
              question: 'For a 3×4 contingency table, the degrees of freedom are:',
              options: ['7', '12', '6', '9'],
              correct: 2
            },
            {
              question: 'A large chi-square test statistic indicates:',
              options: ['Good fit', 'Poor fit', 'Equal frequencies', 'Normal distribution'],
              correct: 1
            }
          ]
        },
        {
          id: 'ps_regression_intro',
          title: 'Correlation and Regression',
          content: 'Correlation and regression analyze the relationship between two quantitative variables.\n\nCorrelation:\n• Pearson correlation coefficient (r):\n  - Measures linear relationship strength and direction\n  - Range: -1 ≤ r ≤ 1\n  - r > 0: positive association\n  - r < 0: negative association\n  - r = 0: no linear association\n• r = Σ[(xᵢ - x̄)(yᵢ - ȳ)] / √[Σ(xᵢ - x̄)² · Σ(yᵢ - ȳ)²]\n• Coefficient of determination: r² = proportion of variance in y explained by x\n\nSimple linear regression:\n• Model: ŷ = b₀ + b₁x\n• Slope: b₁ = Σ[(xᵢ - x̄)(yᵢ - ȳ)] / Σ(xᵢ - x̄)²\n• Intercept: b₀ = ȳ - b₁x̄\n• Residual: eᵢ = yᵢ - ŷᵢ\n\nLeast squares method:\n• Minimizes Σ(yᵢ - ŷᵢ)² (sum of squared residuals)\n• Regression line passes through (x̄, ȳ)\n\nAssumptions:\n• Linearity: relationship is linear\n• Independence: observations are independent\n• Normality: residuals are normally distributed\n• Equal variance (homoscedasticity): constant residual variance',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Correlation and Regression"?',
              options: [
                'Understanding the core concepts of Correlation and Regression',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Correlation and Regression?',
              options: [
                'Pearson correlation coefficient (r):',
                'Correlation and Regression is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Correlation and Regression?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Correlation and Regression, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Correlation and Regression?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Correlation and Regression is accurate?',
              options: [
                'r = Σ[(xᵢ - x̄)(yᵢ - ȳ)] / √[Σ(xᵢ - x̄)² · Σ(yᵢ - ȳ)²]',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Correlation and Regression relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Correlation and Regression?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Correlation and Regression, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Correlation and Regression, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Probability and Statistics"?',
              options: [
                'Understanding the core concepts of Probability and Statistics',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Probability and Statistics?',
              options: [
                'Mean (average) - Sum of values divided by count',
                'Probability and Statistics is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Probability and Statistics?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Probability and Statistics, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Probability and Statistics?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Probability and Statistics is accurate?',
              options: [
                'Median - Middle value when sorted',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Probability and Statistics relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Probability and Statistics?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Probability and Statistics, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Probability and Statistics, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Probability and Statistics I"?',
              options: [
                'Understanding the core concepts of Probability and Statistics I',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Probability and Statistics I?',
              options: [
                'Mean (average) - Sum of values divided by count',
                'Probability and Statistics I is irrelevant to itle: \'Probability and Statistics I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Probability and Statistics I?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Probability and Statistics I, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Probability and Statistics I?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Probability and Statistics I is accurate?',
              options: [
                'Median - Middle value when sorted',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Probability and Statistics I relate to itle: \'Probability and Statistics I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Probability and Statistics I?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Probability and Statistics I, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Probability and Statistics I, you should be able to:',
              options: [
                'Apply the key concepts in practical situations',
                'Forget everything immediately',
                'Only use this in theory',
                'Avoid this topic in real projects'
              ],
              correct: 0
            }
          ],


quiz: [
            {
              question: 'What does r = -0.85 indicate?',
              options: ['Weak positive', 'Strong positive', 'Strong negative', 'No relationship'],
              correct: 2
            },
            {
              question: 'If r² = 0.64, what percentage of variance in y is explained by x?',
              options: ['64%', '36%', '80%', '0.64%'],
              correct: 0
            },
            {
              question: 'The regression line always passes through:',
              options: ['The origin', '(x̄, ȳ)', 'The median', '(0, 1)'],
              correct: 1
            },
            {
              question: 'Which assumption states that residual variance is constant?',
              options: ['Linearity', 'Independence', 'Normality', 'Homoscedasticity'],
              correct: 3
            },
            {
              question: 'The slope b₁ in regression represents:',
              options: ['Change in x per unit change in y', 'Change in y per unit change in x', 'The y-intercept', 'The correlation coefficient'],
              correct: 1
            }
          ]
        }
      ]
    }
  ]
};
