export const digitalLogicCourse = {
  id: 'digital_logic',
  title: 'Digital Logic',
  subtitle: 'ICS 2205 — Digital Logic',
  icon: '🔌',
  color: '#dc2626',
  bgColor: '#FEF2F2',
  description: 'Fundamentals of digital logic including number systems, logic gates, Boolean algebra, combinational circuits, and sequential circuits.',
  chapters: [
    {
      id: 'digital_logic_chapter',
      title: 'Digital Logic',
      lessons: [
        {
          id: 'number_systems_and_logic_gates',
          title: 'Number Systems and Logic Gates',
          content: `Digital logic forms the foundation of all digital computing systems. Understanding number systems and logic gates is essential.

Number systems:
• Binary (base-2) - Used by computers
• Octal (base-8)
• Decimal (base-10) - Human use
• Hexadecimal (base-16) - Memory addressing

Basic logic gates:
• AND - Output 1 only if all inputs are 1
• OR - Output 1 if at least one input is 1
• NOT - Inverts input
• NAND - NOT AND
• NOR - NOT OR
• XOR - Output 1 if inputs differ
• XNOR - Output 1 if inputs are same`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Number Systems and Logic Gates"?',
              options: [
                'Understanding the core concepts of Number Systems and Logic Gates',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Number Systems and Logic Gates?',
              options: [
                'Binary (base-2) - Used by computers',
                'Number Systems and Logic Gates is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Number Systems and Logic Gates?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Number Systems and Logic Gates, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Number Systems and Logic Gates?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Number Systems and Logic Gates is accurate?',
              options: [
                'Octal (base-8)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Number Systems and Logic Gates relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Number Systems and Logic Gates?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Number Systems and Logic Gates, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Number Systems and Logic Gates, you should be able to:',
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
              question: 'Which number system is primarily used by computers for processing data?',
              options: ['Decimal (base-10)', 'Binary (base-2)', 'Hexadecimal (base-16)', 'Octal (base-8)'],
              correct: 1,
            },
            {
              question: 'What is the hexadecimal equivalent of the binary number 1111?',
              options: ['D', 'E', 'F', '10'],
              correct: 2,
            },
            {
              question: 'Which logic gate outputs 1 only when all its inputs are 1?',
              options: ['OR', 'NAND', 'XOR', 'AND'],
              correct: 3,
            },
            {
              question: 'A NOT gate is also known as which type of gate?',
              options: ['Inverter', 'Buffer', 'Buffer', 'Buffer'],
              correct: 0,
            },
            {
              question: 'Which gate outputs 1 only when its inputs are different?',
              options: ['AND', 'XNOR', 'NAND', 'XOR'],
              correct: 3,
            },
          ],
},
        {
          id: 'combinational_and_sequential_circuits',
          title: 'Combinational and Sequential Circuits',
          content: `Digital circuits are categorized into combinational and sequential circuits.

Combinational circuits:
• Output depends only on current inputs
• Examples: adders, multiplexers, decoders, encoders
• No memory element

Sequential circuits:
• Output depends on current inputs and previous state
• Examples: flip-flops, registers, counters
• Have memory elements (feedback loops)

Flip-flop types: SR, D, JK, T - each with different characteristic tables.`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Combinational and Sequential Circuits"?',
              options: [
                'Understanding the core concepts of Combinational and Sequential Circuits',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Combinational and Sequential Circuits?',
              options: [
                'Output depends only on current inputs',
                'Combinational and Sequential Circuits is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Combinational and Sequential Circuits?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Combinational and Sequential Circuits, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Combinational and Sequential Circuits?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Combinational and Sequential Circuits is accurate?',
              options: [
                'Examples: adders, multiplexers, decoders, encoders',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Combinational and Sequential Circuits relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Combinational and Sequential Circuits?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Combinational and Sequential Circuits, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Combinational and Sequential Circuits, you should be able to:',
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
              question: 'In a combinational circuit, what does the output depend on?',
              options: ['Current inputs only', 'Previous state only', 'Current inputs and previous state', 'Neither inputs nor state'],
              correct: 0,
            },
            {
              question: 'Which of the following is an example of a combinational circuit?',
              options: ['Counter', 'Register', 'Adder', 'Flip-flop'],
              correct: 2,
            },
            {
              question: 'What distinguishes a sequential circuit from a combinational circuit?',
              options: ['It uses fewer gates', 'It has no memory elements', 'It has memory elements', 'It only uses NAND gates'],
              correct: 2,
            },
            {
              question: 'Which of these is NOT a type of flip-flop?',
              options: ['SR', 'D', 'JK', 'AB'],
              correct: 3,
            },
            {
              question: 'In sequential circuits, feedback loops are used to create:',
              options: ['Logic gates', 'Memory elements', 'Adders', 'Decoders'],
              correct: 1,
            },
          ],
        },
        {
          id: 'boolean_algebra',
          title: 'Boolean Algebra',
          content: `Boolean algebra is the mathematical foundation of digital logic design.

Key laws and properties:
• Commutative Law: A + B = B + A; A · B = B · A
• Associative Law: (A + B) + C = A + (B + C)
• Distributive Law: A · (B + C) = A·B + A·C

Identity elements:
• A + 0 = A (OR identity)
• A · 1 = A (AND identity)

Null elements:
• A + 1 = 1 (OR null)
• A · 0 = 0 (AND null)

Complement Law:
• A + A' = 1
• A · A' = 0

De Morgan's Theorems:
• (A + B)' = A' · B'
• (A · B)' = A' + B'

These theorems allow us to simplify complex Boolean expressions and optimize digital circuits.`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Boolean Algebra"?',
              options: [
                'Understanding the core concepts of Boolean Algebra',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Boolean Algebra?',
              options: [
                'Commutative Law: A + B = B + A; A · B = B · A',
                'Boolean Algebra is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Boolean Algebra?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Boolean Algebra, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Boolean Algebra?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Boolean Algebra is accurate?',
              options: [
                'Associative Law: (A + B) + C = A + (B + C)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Boolean Algebra relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Boolean Algebra?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Boolean Algebra, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Boolean Algebra, you should be able to:',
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
              question: 'According to Boolean algebra, what is A + A\'?',
              options: ['0', 'A', '1', 'A\''],
              correct: 2,
            },
            {
              question: "Which law states that A · (B + C) = A·B + A·C?",
              options: ['Commutative Law', 'Associative Law', 'Distributive Law', "De Morgan's Law"],
              correct: 2,
            },
            {
              question: "According to De Morgan's Theorem, (A · B)' equals:",
              options: ["A' + B'", "A + B", "A' · B'", "A · B'"],
              correct: 0,
            },
            {
              question: 'What is the identity element for the AND operation?',
              options: ['0', '1', 'A', "A'"],
              correct: 1,
            },
            {
              question: 'The complement of A AND B under De Morgan\'s theorem gives:',
              options: ['A · B', "A' + B'", 'A + B', "A' · B'"],
              correct: 1,
            },
          ],
        },
        {
          id: 'karnaugh_maps',
          title: 'Karnaugh Maps',
          content: `Karnaugh Maps (K-maps) are a graphical method for simplifying Boolean expressions.

Key concepts:
• A K-map is a table with cells representing each possible input combination
• Adjacent cells differ by only one variable
• Groups of 1, 2, 4, 8 (powers of 2) can be combined
• Grouping eliminates variables that change within the group

Steps for using a K-map:
1. Create the truth table for the expression
2. Place 1s in the K-map cells corresponding to the minterms
3. Circle groups of adjacent 1s (must be powers of 2)
4. Write the simplified expression from the largest groups first
5. Ensure every 1 is covered by at least one group

Grouping rules:
• Groups must be rectangular
• Groups can wrap around edges
• Larger groups yield simpler expressions
• Each group represents a product term

K-maps are especially useful for functions with 2 to 5 variables.`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Karnaugh Maps"?',
              options: [
                'Understanding the core concepts of Karnaugh Maps',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Karnaugh Maps?',
              options: [
                'A K-map is a table with cells representing each possible input comb...',
                'Karnaugh Maps is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Karnaugh Maps?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Karnaugh Maps, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Karnaugh Maps?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Karnaugh Maps is accurate?',
              options: [
                'Adjacent cells differ by only one variable',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Karnaugh Maps relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Karnaugh Maps?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Karnaugh Maps, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Karnaugh Maps, you should be able to:',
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
              question: 'What is the primary purpose of a Karnaugh Map?',
              options: ['To count binary digits', 'To simplify Boolean expressions', 'To design flip-flops', 'To simulate circuits'],
              correct: 1,
            },
            {
              question: 'In a K-map, groups of cells can be combined in sizes of:',
              options: ['Any size', 'Powers of 2 (1, 2, 4, 8...)', 'Only pairs', 'Only groups of 4'],
              correct: 1,
            },
            {
              question: 'Adjacent cells in a K-map differ by how many variables?',
              options: ['0', '1', '2', 'All variables'],
              correct: 1,
            },
            {
              question: 'What happens when a group in a K-map gets larger?',
              options: ['More variables are included', 'The expression becomes more complex', 'Fewer variables remain in the term', 'Nothing changes'],
              correct: 2,
            },
            {
              question: 'K-maps are most effective for functions with how many variables?',
              options: ['1-2 variables', '2-5 variables', '10+ variables', 'Any number of variables'],
              correct: 1,
            },
          ],
        },
        {
          id: 'combinational_logic_design',
          title: 'Combinational Logic Design',
          content: `Combinational logic design involves creating circuits where outputs depend only on current inputs.

Common combinational circuits:
• Half Adder: Adds two bits, produces Sum and Carry
• Full Adder: Adds two bits plus a carry-in input
• Multiplexer (MUX): Selects one of several inputs based on select lines
• Demultiplexer (DEMUX): Routes one input to one of several outputs
• Decoder: Converts n-bit input to 2^n unique output lines
• Encoder: Converts multiple input lines into a coded output

Design process:
1. Define the problem requirements
2. Create a truth table
3. Derive the Boolean expression
4. Simplify using K-maps or Boolean algebra
5. Implement using logic gates
6. Verify the design

Priority encoders handle cases where multiple inputs are active simultaneously by assigning priority levels.`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Combinational Logic Design"?',
              options: [
                'Understanding the core concepts of Combinational Logic Design',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Combinational Logic Design?',
              options: [
                'Half Adder: Adds two bits, produces Sum and Carry',
                'Combinational Logic Design is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Combinational Logic Design?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Combinational Logic Design, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Combinational Logic Design?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Combinational Logic Design is accurate?',
              options: [
                'Full Adder: Adds two bits plus a carry-in input',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Combinational Logic Design relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Combinational Logic Design?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Combinational Logic Design, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Combinational Logic Design, you should be able to:',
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
              question: 'A half adder produces how many output bits?',
              options: ['1', '2', '3', '4'],
              correct: 1,
            },
            {
              question: 'What does a multiplexer do?',
              options: ['Converts binary to decimal', 'Selects one input from many', 'Adds two binary numbers', 'Stores binary data'],
              correct: 1,
            },
            {
              question: 'A full adder differs from a half adder by having:',
              options: ['Two extra outputs', 'A carry-in input', 'No difference', 'An extra select line'],
              correct: 1,
            },
            {
              question: 'What is the first step in designing a combinational circuit?',
              options: ['Draw the circuit', 'Simplify the expression', 'Define the problem requirements', 'Test the circuit'],
              correct: 2,
            },
            {
              question: 'A decoder with n input lines can have up to how many output lines?',
              options: ['n', 'n + 1', '2n', '2^n'],
              correct: 3,
            },
          ],
        },
        {
          id: 'sequential_logic_design',
          title: 'Sequential Logic Design',
          content: `Sequential logic design creates circuits whose outputs depend on both current inputs and past states (memory).

Flip-flop characteristics:
• SR (Set-Reset): Has Set and Reset inputs; invalid state when both are 1
• D (Data/Delay): Single data input; captures input on clock edge
• JK: Improved SR with both J and K inputs; toggle capability
• T (Toggle): Toggles output when T = 1

Flip-flop excitation tables:
• Show what inputs are needed to achieve a desired state transition
• Essential for designing sequential circuits

Clocked vs. edge-triggered:
• Level-triggered: Active when clock is high or low
• Edge-triggered: Active on rising or falling edge only

Design methodology:
1. Derive the state diagram from the specification
2. Create a state table
3. Assign binary codes to states
4. Derive Boolean expressions for flip-flop inputs
5. Implement using flip-flops and combinational logic`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Sequential Logic Design"?',
              options: [
                'Understanding the core concepts of Sequential Logic Design',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Sequential Logic Design?',
              options: [
                'SR (Set-Reset): Has Set and Reset inputs; invalid state when both a...',
                'Sequential Logic Design is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Sequential Logic Design?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Sequential Logic Design, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Sequential Logic Design?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Sequential Logic Design is accurate?',
              options: [
                'D (Data/Delay): Single data input; captures input on clock edge',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Sequential Logic Design relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Sequential Logic Design?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Sequential Logic Design, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Sequential Logic Design, you should be able to:',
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
              question: 'What makes a D flip-flop different from an SR flip-flop?',
              options: ['D has more outputs', 'D has a single data input', 'D is faster', 'D uses no clock'],
              correct: 1,
            },
            {
              question: 'Which flip-flop type is known as a toggle flip-flop?',
              options: ['SR', 'D', 'JK', 'T'],
              correct: 3,
            },
            {
              question: 'In an SR flip-flop, what happens when both S and R are 1?',
              options: ['Set state', 'Reset state', 'Invalid/undefined state', 'Toggle state'],
              correct: 2,
            },
            {
              question: 'Edge-triggered flip-flops are active:',
              options: ['When the clock is high', 'When the clock is low', 'Only on clock transitions', 'Continuously'],
              correct: 2,
            },
            {
              question: 'What is the first step in designing a sequential circuit?',
              options: ['Draw the circuit diagram', 'Derive the state diagram', 'Choose flip-flop types', 'Simplify Boolean expressions'],
              correct: 1,
            },
          ],
        },
        {
          id: 'counters_and_registers',
          title: 'Counters and Registers',
          content: `Counters and registers are fundamental sequential circuits used for counting and data storage.

Counters:
• Ripple (Asynchronous) Counter: Flip-flops connected in series; propagation delay accumulates
• Synchronous Counter: All flip-flops clocked simultaneously; no propagation delay
• Up Counter: Counts in ascending order
• Down Counter: Counts in descending order
• Up/Down Counter: Can count in either direction based on control input

Ring Counter:
• Circular shift register where output feeds back to input
• Exactly one bit is active at a time

Johnson Counter:
• Modified ring counter with inverted feedback
• Provides 2n states for n flip-flops

Registers:
• Shift Register: Stores and shifts data (left or right)
• Parallel Load Register: Can load all bits simultaneously
• Bidirectional Shift Register: Can shift in both directions

Applications:
• Frequency division, event counting, data serialization, and timing circuits.`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Counters and Registers"?',
              options: [
                'Understanding the core concepts of Counters and Registers',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Counters and Registers?',
              options: [
                'Ripple (Asynchronous) Counter: Flip-flops connected in series; prop...',
                'Counters and Registers is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Counters and Registers?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Counters and Registers, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Counters and Registers?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Counters and Registers is accurate?',
              options: [
                'Synchronous Counter: All flip-flops clocked simultaneously; no prop...',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Counters and Registers relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Counters and Registers?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Counters and Registers, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Counters and Registers, you should be able to:',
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
              question: 'What is the main disadvantage of a ripple counter?',
              options: ['Uses too many flip-flops', 'Propagation delay accumulates', 'Cannot count up', 'No clock input'],
              correct: 1,
            },
            {
              question: 'In a synchronous counter, all flip-flops are:',
              options: ['Connected in series', 'Clocked simultaneously', 'Used without a clock', 'Connected to different clocks'],
              correct: 1,
            },
            {
              question: 'How many states does a Johnson counter with n flip-flops provide?',
              options: ['n', 'n + 1', '2n', '2^n'],
              correct: 2,
            },
            {
              question: 'A ring counter has how many active bits at any given time?',
              options: ['All bits', 'Half the bits', 'Exactly one bit', 'No bits'],
              correct: 2,
            },
            {
              question: 'Which register type can load all bits at once?',
              options: ['Shift register', 'Serial register', 'Parallel load register', 'Ring register'],
              correct: 2,
            },
          ],
        },
        {
          id: 'memory_systems',
          title: 'Memory Systems',
          content: `Memory systems store and retrieve digital information. They are classified by volatility, access method, and technology.

Types by volatility:
• Volatile: Loses data when power is off (SRAM, DRAM)
• Non-volatile: Retains data without power (ROM, Flash, EEPROM)

Memory organization:
• Address lines: Determine the number of addressable locations
• Data lines: Determine the word size
• Capacity = 2^(address lines) × data lines

Random Access Memory (RAM):
• SRAM: Uses flip-flops; fast but expensive; no refresh needed
• DRAM: Uses capacitors; denser but slower; requires periodic refresh

Read-Only Memory (ROM):
• PROM: One-time programmable
• EPROM: Erasable with UV light
• EEPROM: Electrically erasable
• Flash: Block-level erasable; used in USB drives and SSDs

Memory expansion:
• Word expansion: Increasing the number of words
• Bit expansion: Increasing the word size
• Both can be achieved by cascading memory chips`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Memory Systems"?',
              options: [
                'Understanding the core concepts of Memory Systems',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Memory Systems?',
              options: [
                'Volatile: Loses data when power is off (SRAM, DRAM)',
                'Memory Systems is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Memory Systems?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Memory Systems, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Memory Systems?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Memory Systems is accurate?',
              options: [
                'Non-volatile: Retains data without power (ROM, Flash, EEPROM)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Memory Systems relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Memory Systems?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Memory Systems, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Memory Systems, you should be able to:',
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
              question: 'Which type of memory loses its contents when power is removed?',
              options: ['ROM', 'Flash', 'SRAM', 'EEPROM'],
              correct: 2,
            },
            {
              question: 'DRAM requires periodic refresh because:',
              options: ['It is too fast', 'Its capacitors leak charge', 'It uses flip-flops', 'It has no clock'],
              correct: 1,
            },
            {
              question: 'How is memory capacity calculated with 10 address lines and 8 data lines?',
              options: ['10 × 8 = 80 bits', '2^10 × 8 = 8192 bits', '10 + 8 = 18 bits', '2^8 × 10 = 2560 bits'],
              correct: 1,
            },
            {
              question: 'Which ROM type can be erased using electrical signals?',
              options: ['PROM', 'EPROM', 'EEPROM', 'Mask ROM'],
              correct: 2,
            },
            {
              question: 'SRAM is faster than DRAM because it uses:',
              options: ['Capacitors', 'Flip-flops', 'Magnetic cores', 'Optical storage'],
              correct: 1,
            },
          ],
        },
        {
          id: 'digital_system_design',
          title: 'Digital System Design',
          content: `Digital system design integrates multiple components into a complete functional system.

Design hierarchy:
• Gate level: Individual logic gates (AND, OR, NOT)
• Register Transfer Level (RTL): Operations between registers
• Behavioral level: High-level description (HDL)

Hardware Description Languages (HDL):
• VHDL: Strongly typed; used in military/aerospace
• Verilog: C-like syntax; widely used in industry
• SystemVerilog: Extends Verilog with verification features

Design flow:
1. Specification: Define system requirements
2. Architecture: Determine system structure
3. RTL Design: Write HDL code
4. Functional Verification: Simulate and test
5. Synthesis: Convert HDL to gate-level netlist
6. Place and Route: Physical layout on chip
7. Timing Analysis: Verify performance meets requirements

Synchronous design principles:
• All state changes occur on clock edges
• Combinational logic settles before the next clock edge
• Setup time and hold time must be met
• Clock skew must be minimized`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Digital System Design"?',
              options: [
                'Understanding the core concepts of Digital System Design',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Digital System Design?',
              options: [
                'Gate level: Individual logic gates (AND, OR, NOT)',
                'Digital System Design is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Digital System Design?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Digital System Design, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Digital System Design?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Digital System Design is accurate?',
              options: [
                'Register Transfer Level (RTL): Operations between registers',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Digital System Design relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Digital System Design?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Digital System Design, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Digital System Design, you should be able to:',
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
              question: 'What does RTL stand for in digital design?',
              options: ['Real-Time Logic', 'Register Transfer Level', 'Random Timing Logic', 'Reset Transfer Level'],
              correct: 1,
            },
            {
              question: 'Which HDL has C-like syntax?',
              options: ['VHDL', 'Verilog', 'Python', 'Assembly'],
              correct: 1,
            },
            {
              question: 'What is the step after RTL design in the design flow?',
              options: ['Physical layout', 'Functional verification', 'Architecture design', 'Timing analysis'],
              correct: 1,
            },
            {
              question: 'In synchronous design, state changes occur:',
              options: ['At any time', 'On clock edges', 'Only during reset', 'When inputs change'],
              correct: 1,
            },
            {
              question: 'What does synthesis do in digital design?',
              options: ['Tests the chip physically', 'Converts HDL to gate-level netlist', 'Writes the specification', 'Routes signals on the chip'],
              correct: 1,
            },
          ],
        },
        {
          id: 'applications_of_digital_logic',
          title: 'Applications of Digital Logic',
          content: `Digital logic is applied across numerous fields and technologies.

Computer architecture:
• ALU (Arithmetic Logic Unit): Performs arithmetic and logical operations
• Control Unit: Directs data flow and operation sequencing
• CPU design: Integration of ALU, control unit, and registers

Communication systems:
• Encoding and decoding (ASCII, Unicode)
• Error detection and correction (parity, CRC, Hamming code)
• Modulation and digital signal processing

Embedded systems:
• Microcontrollers and microprocessors
• Real-time control systems
• Internet of Things (IoT) devices

Digital signal processing:
• Filtering, sampling, and quantization
• Fast Fourier Transform (FFT) implementation
• Audio and image processing

Security applications:
• Cryptographic hardware accelerators
• Random number generators
• Hardware security modules (HSM)

Modern trends:
• FPGA-based prototyping
• ASIC design for specialized applications
• Quantum computing logic gates`,
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Applications of Digital Logic"?',
              options: [
                'Understanding the core concepts of Applications of Digital Logic',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Applications of Digital Logic?',
              options: [
                'ALU (Arithmetic Logic Unit): Performs arithmetic and logical operat...',
                'Applications of Digital Logic is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Applications of Digital Logic?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Applications of Digital Logic, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Applications of Digital Logic?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Applications of Digital Logic is accurate?',
              options: [
                'Control Unit: Directs data flow and operation sequencing',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Applications of Digital Logic relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Applications of Digital Logic?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Applications of Digital Logic, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Applications of Digital Logic, you should be able to:',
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
              question: 'What is the primary focus of "Digital Logic"?',
              options: [
                'Understanding the core concepts of Digital Logic',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Digital Logic?',
              options: [
                'Binary (base-2) - Used by computers',
                'Digital Logic is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Digital Logic?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Digital Logic, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Digital Logic?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Digital Logic is accurate?',
              options: [
                'Octal (base-8)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Digital Logic relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Digital Logic?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Digital Logic, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Digital Logic, you should be able to:',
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
              question: 'What is the primary focus of "Digital Logic"?',
              options: [
                'Understanding the core concepts of Digital Logic',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Digital Logic?',
              options: [
                'Binary (base-2) - Used by computers',
                'Digital Logic is irrelevant to itle: \'Digital Logic',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Digital Logic?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Digital Logic, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Digital Logic?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Digital Logic is accurate?',
              options: [
                'Octal (base-8)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Digital Logic relate to itle: \'Digital Logic?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Digital Logic?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Digital Logic, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Digital Logic, you should be able to:',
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
              question: 'Which component of a CPU performs arithmetic and logical operations?',
              options: ['Control Unit', 'ALU', 'Cache', 'Bus'],
              correct: 1,
            },
            {
              question: 'CRC stands for:',
              options: ['Central Register Cache', 'Cyclic Redundancy Check', 'Computer Resource Calculator', 'Control Register Count'],
              correct: 1,
            },
            {
              question: 'Which of these is an application of digital logic in security?',
              options: ['Web browsing', 'Hardware security modules', 'File compression', 'Screen display'],
              correct: 1,
            },
            {
              question: 'FPGAs are used in digital logic for:',
              options: ['Only data storage', 'Prototyping and custom hardware implementations', 'Power supply only', 'Analog signal processing'],
              correct: 1,
            },
            {
              question: 'Fast Fourier Transform (FFT) is an application in:',
              options: ['Computer architecture', 'Digital signal processing', 'Memory systems', 'Counter design'],
              correct: 1,
            },
          ],
        },
      ],
    },
  ],
};
