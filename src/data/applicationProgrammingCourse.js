export const applicationProgrammingCourse = {
  id: 'application_programming',
  title: 'Application Programming I',
  subtitle: 'BIT 2118 — Application Programming I',
  icon: '💻',
  color: '#1a73e8',
  bgColor: '#E8F0FE',
  description: 'Introduction to application programming using Visual Basic. Covers desktop application development, IDE usage, language fundamentals, database access, and Windows API integration.',
  chapters: [
    {
      id: 'bit_app_prog',
      title: 'Application Programming I (BIT 2118)',
      lessons: [
        {
          id: 'bit_app_lesson_1',
          title: 'Desktop Application Development',
          content: 'What is a Desktop Application?\n\nA desktop application is software installed on a single computer used to perform specific tasks. Some can be used by multiple users in a networked environment.\n\nBenefits:\n• Accessibility - Available at all times, not dependent on internet\n• Security - More secure than web applications\n• Cost - Purchased outright, rarely recurring fees\n• Performance - Faster than web-based counterparts\n\nThe .NET Environment\n\n.NET is a software framework from Microsoft that provides a controlled programming environment. It includes the Common Language Runtime (CLR) and a class library.\n\nStructure of a VB Application\n\n1. Draw the User Interface - Place controls on a form\n2. Set Properties - Configure control properties at design time\n3. Attach Code - Write event handlers and logic\n\nVB Data Types\n\nCommon types: Integer, Double, String, Boolean, Date, Decimal, Long, Short, Object\n\nVariable Scope\n\n• Block-level - Inside a control structure\n• Procedure-level - Inside a Sub or Function\n• Module-level - Available to all procedures in a module\n• Global/Public - Available across the entire application',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Desktop Application Development"?',
              options: [
                'Understanding the core concepts of Desktop Application Development',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Desktop Application Development?',
              options: [
                'Accessibility - Available at all times, not dependent on internet',
                'Desktop Application Development is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Desktop Application Development?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Desktop Application Development, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Desktop Application Development?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Desktop Application Development is accurate?',
              options: [
                'Security - More secure than web applications',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Desktop Application Development relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Desktop Application Development?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Desktop Application Development, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Desktop Application Development, you should be able to:',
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
              question: 'What is a desktop application?',
              options: ['Software that runs on a web server', 'Software installed on a single computer for specific tasks', 'A mobile app', 'An online service'],
              correct: 1
            },
            {
              question: 'Which of the following is NOT a benefit of desktop applications?',
              options: ['Accessibility without internet', 'Faster performance', 'Automatic updates from the cloud', 'Better security'],
              correct: 2
            },
            {
              question: 'What does IDE stand for?',
              options: ['Internal Development Environment', 'Integrated Development Environment', 'Internet Desktop Environment', 'Interface Design Engine'],
              correct: 1
            },
            {
              question: 'Which is NOT a VB data type?',
              options: ['Integer', 'String', 'ArrayString', 'Boolean'],
              correct: 2
            },
            {
              question: 'Variables declared inside a procedure have what scope?',
              options: ['Global scope', 'Module-level scope', 'Procedure-level scope', 'Application scope'],
              correct: 2
            }
          ]
        },
        {
          id: 'bit_app_lesson_2',
          title: 'The Visual Basic Language',
          content: 'VB Statements and Expressions\n\nThe simplest statement is the assignment statement: variable = expression\n\nStartTime = Now\nExplorer.Text = "Hello"\nNetWorth = Assets - Liabilities\n\nStatements take one line (no terminator). Use : to stack statements: StartTime = Now : EndTime = StartTime + 10\n\nUse underscore _ to continue a long statement to the next line.\n\nComments\n\n\' This is a comment\nRem This is also a comment\nx = 2 * y \' inline comment\n\nOperators\n\n• Arithmetic: + - * / \\ ^ Mod\n• Comparison: = < > <= >= <>\n• Logical: And Or Not Xor\n• Concatenation: &\n\nFunctions\n\nBuilt-in functions: MsgBox(), InputBox(), Format(), Len(), Mid(), UCase(), LCase(), etc.\n\nFlow Control\n\nIf...Then...Else branching:\n\nIf condition Then\n  \' code\nElseIf otherCondition Then\n  \' code\nElse\n  \' code\nEnd If\n\nSelect Case branching:\n\nSelect Case variable\n  Case 1\n  Case 2, 3\n  Case Else\nEnd Select\n\nLoops: For...Next, Do While...Loop, Do Until...Loop, While...End While',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "The Visual Basic Language"?',
              options: [
                'Understanding the core concepts of The Visual Basic Language',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in The Visual Basic Language?',
              options: [
                'Arithmetic: + - * / \ ^ Mod',
                'The Visual Basic Language is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of The Visual Basic Language?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with The Visual Basic Language, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning The Visual Basic Language?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about The Visual Basic Language is accurate?',
              options: [
                'Comparison: = < > <= >= <>',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does The Visual Basic Language relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of The Visual Basic Language?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving The Visual Basic Language, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying The Visual Basic Language, you should be able to:',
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
              question: 'Which operator is used for string concatenation in VB?',
              options: ['+', '&', '.', ','],
              correct: 1
            },
            {
              question: 'How do you continue a long statement to the next line in VB?',
              options: ['Using a semicolon (;)', 'Using an underscore (_)', 'Using a hyphen (-)', 'Using a forward slash (/)'],
              correct: 1
            },
            {
              question: 'Which keyword starts a comment in VB?',
              options: ['//', '#', 'Rem', '/*'],
              correct: 2
            },
            {
              question: 'What does the Mod operator do?',
              options: ['Divides two numbers', 'Returns the remainder of division', 'Multiplies two numbers', 'Calculates exponent'],
              correct: 1
            },
            {
              question: 'Which loop executes the code block at least once?',
              options: ['For...Next', 'Do While...Loop (condition at top)', 'Do...Loop While (condition at bottom)', 'For Each...Next'],
              correct: 2
            }
          ]
        },
        {
          id: 'bit_app_lesson_3',
          title: 'The IDE (Integrated Development Environment)',
          content: 'The Visual Studio IDE\n\nYou don\'t need Visual Studio to write VB.NET code - the .NET Framework includes the ability to run VB.NET code. You could use Notepad. But the IDE provides everything needed to create interfaces, write code, test, debug, and compile.\n\nIDE Components\n\n• Menu Bar - File, Edit, View, Project, etc.\n• Tool Bar - Quick access to common commands\n• Solution Explorer - Browse project files\n• Properties Window - Set control properties\n• Toolbox - Reusable components (controls)\n• Form Designer - Visual design surface\n• Code Window - Write code\n\nCommon Controls (Toolbox)\n\n• Label - Display static text\n• TextBox - User text input\n• Button - Click to trigger action\n• CheckBox - Select multiple options\n• RadioButton - Select one option from a group\n• ListBox - Display a list of items\n• ComboBox - Dropdown selection\n• PictureBox - Display images\n• Timer - Trigger events at intervals\n• DataGridView - Display tabular data',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "The IDE (Integrated Development Environment)"?',
              options: [
                'Understanding the core concepts of The IDE (Integrated Development Environment)',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in The IDE (Integrated Development Environment)?',
              options: [
                'Menu Bar - File, Edit, View, Project, etc.',
                'The IDE (Integrated Development Environment) is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of The IDE (Integrated Development Environment)?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with The IDE (Integrated Development Environment), what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning The IDE (Integrated Development Environment)?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about The IDE (Integrated Development Environment) is accurate?',
              options: [
                'Tool Bar - Quick access to common commands',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does The IDE (Integrated Development Environment) relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of The IDE (Integrated Development Environment)?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving The IDE (Integrated Development Environment), what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying The IDE (Integrated Development Environment), you should be able to:',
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
              question: 'What is the Toolbox in the Visual Studio IDE?',
              options: ['A storage for code snippets', 'A collection of reusable controls placed on a form', 'A file management system', 'A debugging tool'],
              correct: 1
            },
            {
              question: 'Which control is used to display static text that users cannot edit?',
              options: ['TextBox', 'ComboBox', 'Label', 'ListBox'],
              correct: 2
            },
            {
              question: 'Which control allows selecting one option from a group?',
              options: ['CheckBox', 'RadioButton', 'ListBox', 'ComboBox'],
              correct: 1
            },
            {
              question: 'What does the Properties window allow you to do?',
              options: ['Write code', 'Set control properties at design time', 'Compile the application', 'Debug the application'],
              correct: 1
            },
            {
              question: 'Which component of the IDE is used to browse project files?',
              options: ['Toolbox', 'Solution Explorer', 'Properties Window', 'Form Designer'],
              correct: 1
            }
          ]
        },
        {
          id: 'bit_app_lesson_4',
          title: 'Functions Part 1',
          content: 'What is a Function?\n\nA function accepts input and returns a value. There are two types: built-in (internal) and custom (programmer-defined).\n\nGeneral format: FunctionName(arguments)\n\nMsgBox() Function\n\nDisplays a pop-up message box. Can be used as a statement (no return value) or a function (returns value based on button clicked).\n\nMsgBox("Hello World")              \' as statement\nresult = MsgBox("Continue?", 36, "Confirm")\n\nStyle values: 0=OK only, 1=OK/Cancel, 2=Abort/Retry/Ignore, 3=Yes/No/Cancel, 4=Yes/No, 5=Retry/Cancel\nPlus icons: 16=Critical, 32=Question, 48=Exclamation, 64=Information\n\nReturn values: 1=OK, 2=Cancel, 3=Abort, 4=Retry, 5=Ignore, 6=Yes, 7=No\n\nInputBox() Function\n\nPrompts the user for text input.\n\nname = InputBox("Enter your name:", "Input")\n\nDialog Controls\n\n• OpenFileDialog - Browse and select files to open\n• SaveFileDialog - Specify filename and location to save\n• FontDialog - Choose fonts\n• ColorDialog - Choose colors',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Functions Part 1"?',
              options: [
                'Understanding the core concepts of Functions Part 1',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Functions Part 1?',
              options: [
                'OpenFileDialog - Browse and select files to open',
                'Functions Part 1 is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Functions Part 1?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Functions Part 1, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Functions Part 1?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Functions Part 1 is accurate?',
              options: [
                'SaveFileDialog - Specify filename and location to save',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Functions Part 1 relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Functions Part 1?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Functions Part 1, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Functions Part 1, you should be able to:',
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
              question: 'What is the main purpose of a function in VB?',
              options: ['To repeat a block of code', 'To accept input and return a value', 'To display a form', 'To declare a variable'],
              correct: 1
            },
            {
              question: 'What does MsgBox("Hello", 48) display?',
              options: ['A message with a question icon', 'A message with an exclamation icon', 'A message with an information icon', 'A message with a critical icon'],
              correct: 1
            },
            {
              question: 'What does InputBox() return?',
              options: ['An integer', 'A Boolean', 'A string', 'A Date'],
              correct: 2
            },
            {
              question: 'If the user clicks \'Yes\' on a MsgBox with Yes/No buttons, what is the return value?',
              options: ['1', '6', '7', '0'],
              correct: 1
            },
            {
              question: 'Which dialog control allows users to browse and select a file to open?',
              options: ['SaveFileDialog', 'OpenFileDialog', 'FontDialog', 'ColorDialog'],
              correct: 1
            }
          ]
        },
        {
          id: 'bit_app_lesson_5',
          title: 'Creating a Windows Desktop Application',
          content: 'Designing an Application\n\n1. Determine processes and functions needed (inputs/outputs)\n2. Decide what tools/functions you need\n3. Design the user interface (consistent with Windows apps)\n4. Write readable, traceable code\n5. Make code user-friendly - anticipate user errors\n6. Debug completely before distributing\n\nGeneral Sub Procedures\n\nA Sub procedure performs an action but does not return a value.\n\nSub ShowMessage()\n  MsgBox("Hello from a procedure!")\nEnd Sub\n\nCalling a Sub: Call ShowMessage() or just ShowMessage()\n\nPassing Arguments:\n\nSub DisplaySum(ByVal x As Integer, ByVal y As Integer)\n  MsgBox(x + y)\nEnd Sub\n\nGeneral Function Procedures\n\nA Function returns a value.\n\nFunction GetArea(ByVal radius As Double) As Double\n  Return Math.PI * radius * radius\nEnd Function\n\nCalling: area = GetArea(5.5)\n\nAdding Menus\n\nUse MenuStrip control to create menus with items like File, Edit, Help. Each menu item has a Click event.',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Creating a Windows Desktop Application"?',
              options: [
                'Understanding the core concepts of Creating a Windows Desktop Application',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Creating a Windows Desktop Application?',
              options: [
                'Determine processes and functions needed (inputs/outputs)',
                'Creating a Windows Desktop Application is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Creating a Windows Desktop Application?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Creating a Windows Desktop Application, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Creating a Windows Desktop Application?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Creating a Windows Desktop Application is accurate?',
              options: [
                'Decide what tools/functions you need',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Creating a Windows Desktop Application relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Creating a Windows Desktop Application?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Creating a Windows Desktop Application, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Creating a Windows Desktop Application, you should be able to:',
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
              question: 'What is the difference between a Sub and a Function in VB?',
              options: ['Sub uses parameters, Function does not', 'Sub does not return a value, Function does', 'Sub is faster than Function', 'There is no difference'],
              correct: 1
            },
            {
              question: 'How do you call a Sub procedure?',
              options: ['Using Call or just the name', 'Using Return', 'Using Function keyword', 'Using Dim'],
              correct: 0
            },
            {
              question: 'What keyword is used to pass an argument by value?',
              options: ['ByRef', 'ByVal', 'Value', 'Copy'],
              correct: 1
            },
            {
              question: 'Which control is used to add menus to a Windows application?',
              options: ['ToolStrip', 'MenuStrip', 'ContextMenuStrip', 'StatusStrip'],
              correct: 1
            },
            {
              question: 'What should you do after writing your code before distributing?',
              options: ['Delete old versions', 'Debug completely', 'Remove comments', 'Change the icon'],
              correct: 1
            }
          ]
        },
        {
          id: 'bit_app_lesson_6',
          title: 'Error-Handling, Debugging and File I/O',
          content: 'Error Types\n\n• Syntax Errors - Code violates language rules (caught at compile time)\n• Runtime Errors - Occur during execution (e.g., division by zero)\n• Logic Errors - Code runs but produces wrong results\n\nStructured Error Handling (Try...Catch...Finally)\n\nTry\n  \' Code that might cause an error\n  result = 10 / divisor\nCatch ex As Exception\n  \' Handle the error\n  MsgBox("Error: " & ex.Message)\nFinally\n  \' Always executes (cleanup)\nEnd Try\n\nDebugging Tools\n\n• Breakpoints - Pause execution at specific lines\n• Watch Expressions - Monitor variable values\n• Call Stack - View the chain of procedure calls\n• Step Into (F8) - Execute line by line\n• Step Over - Execute procedure without stepping into\n• Step Out - Run to end of current procedure\n\nFile I/O\n\n• Sequential files - Read/write text line by line\n• Random access files - Read/write records at any position\n\n\' Writing to a file\nFileOpen(1, "data.txt", OpenMode.Output)\nWriteLine(1, "Hello World")\nFileClose(1)',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Error-Handling, Debugging and File I/O"?',
              options: [
                'Understanding the core concepts of Error-Handling, Debugging and File I/O',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Error-Handling, Debugging and File I/O?',
              options: [
                'Syntax Errors - Code violates language rules (caught at compile time)',
                'Error-Handling, Debugging and File I/O is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Error-Handling, Debugging and File I/O?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Error-Handling, Debugging and File I/O, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Error-Handling, Debugging and File I/O?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Error-Handling, Debugging and File I/O is accurate?',
              options: [
                'Runtime Errors - Occur during execution (e.g., division by zero)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Error-Handling, Debugging and File I/O relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Error-Handling, Debugging and File I/O?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Error-Handling, Debugging and File I/O, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Error-Handling, Debugging and File I/O, you should be able to:',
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
              question: 'Which type of error is caught at compile time?',
              options: ['Runtime error', 'Logic error', 'Syntax error', 'Arithmetic error'],
              correct: 2
            },
            {
              question: 'In Try...Catch...Finally, which block ALWAYS executes?',
              options: ['Try', 'Catch', 'Finally', 'End Try'],
              correct: 2
            },
            {
              question: 'What is a breakpoint used for?',
              options: ['To fix syntax errors automatically', 'To pause execution at a specific line for debugging', 'To break the code into smaller parts', 'To end a loop'],
              correct: 1
            },
            {
              question: 'What debugging tool shows the chain of procedure calls?',
              options: ['Watch Window', 'Call Stack', 'Immediate Window', 'Output Window'],
              correct: 1
            },
            {
              question: 'Which file access mode allows reading/writing at any position?',
              options: ['Sequential', 'Binary', 'Random access', 'Append'],
              correct: 2
            }
          ]
        },
        {
          id: 'bit_app_lesson_7',
          title: 'Flow Control',
          content: 'Three Programming Constructs\n\n1. Sequential - Statements execute one after another in order\n2. Selection (Branching) - Make decisions (If, Select Case)\n3. Iteration (Looping) - Repeat code blocks (For, Do While)\n\nComparison Operators\n\n=   Equal to\n<>  Not equal to\n<   Less than\n>   Greater than\n<=  Less than or equal to\n>=  Greater than or equal to\n\nSelection Constructs\n\nIf-Then-Else:\nIf score >= 50 Then\n  result = "Pass"\nElse\n  result = "Fail"\nEnd If\n\nSelect Case:\nSelect Case grade\n  Case "A"\n    points = 4\n  Case "B"\n    points = 3\n  Case Else\n    points = 0\nEnd Select\n\nIterative Constructs\n\n\' For...Next\nFor i = 1 To 10\n  sum += i\nNext\n\n\' Do While...Loop\nDo While counter < 10\n  counter += 1\nLoop\n\n\' Do Until...Loop\nDo Until counter >= 10\n  counter += 1\nLoop',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Flow Control"?',
              options: [
                'Understanding the core concepts of Flow Control',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Flow Control?',
              options: [
                'Sequential - Statements execute one after another in order',
                'Flow Control is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Flow Control?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Flow Control, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Flow Control?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Flow Control is accurate?',
              options: [
                'Selection (Branching) - Make decisions (If, Select Case)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Flow Control relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Flow Control?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Flow Control, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Flow Control, you should be able to:',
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
              question: 'What is the default flow of execution in VB?',
              options: ['Selection', 'Iteration', 'Sequential', 'Random'],
              correct: 2
            },
            {
              question: 'Which operator means \'not equal to\' in VB?',
              options: ['!=', '<>', '~=', '!=='],
              correct: 1
            },
            {
              question: 'Which construct allows a program to make decisions?',
              options: ['Sequential', 'Iterative', 'Selection', 'Declaration'],
              correct: 2
            },
            {
              question: 'How many times will \'For i = 1 To 5\' execute the loop body?',
              options: ['4', '5', '6', 'It depends'],
              correct: 1
            },
            {
              question: 'What is the difference between Do While and Do Until?',
              options: ['Do While runs if true, Do Until runs if false', 'There is no difference', 'Do Until runs at least once', 'Do While is faster'],
              correct: 0
            }
          ]
        },
        {
          id: 'bit_app_lesson_8',
          title: 'Database Access and Management',
          content: 'Database Terminology\n\n• Database - A collection of information stored in structured tables\n• Table - A matrix of rows and columns\n• Record - A row in a table (describes one item)\n• Field - A column in a table (one characteristic)\n• Primary Key - Unique identifier for each record\n\nData Access Components (ADO.NET)\n\n• DataSet - An in-memory cache of data (disconnected from database)\n• BindingSource - Binds data to controls on a form\n• TableAdapter - Fills a DataTable with data and updates the database\n• Connection - Represents a connection to a database\n• DataAdapter - Bridge between DataSet and database\n\nConnecting to a Database\n\n\' Connection string example\nDim conn As New OleDbConnection(\n  "Provider=Microsoft.ACE.OLEDB.12.0;" &\n  "Data Source=C:\\MyDatabase.accdb")\n\nDim da As New OleDbDataAdapter(\n  "SELECT * FROM Students", conn)\nDim ds As New DataSet()\nda.Fill(ds, "Students")',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Database Access and Management"?',
              options: [
                'Understanding the core concepts of Database Access and Management',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Database Access and Management?',
              options: [
                'Database - A collection of information stored in structured tables',
                'Database Access and Management is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Database Access and Management?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Database Access and Management, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Database Access and Management?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Database Access and Management is accurate?',
              options: [
                'Table - A matrix of rows and columns',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Database Access and Management relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Database Access and Management?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Database Access and Management, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Database Access and Management, you should be able to:',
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
              question: 'In database terminology, what is a \'record\'?',
              options: ['A column in a table', 'A row in a table', 'A type of database', 'A database query'],
              correct: 1
            },
            {
              question: 'What does ADO.NET DataSet represent?',
              options: ['A physical database connection', 'An in-memory cache of data', 'A database table on disk', 'A SQL query'],
              correct: 1
            },
            {
              question: 'What is the role of a TableAdapter?',
              options: ['To display data on a form', 'To fill a DataTable with data and update the database', 'To design table layouts', 'To create database connections'],
              correct: 1
            },
            {
              question: 'What does BindingSource do?',
              options: ['Creates a new database', 'Binds data on a form to a data source', 'Executes SQL queries', 'Manages database security'],
              correct: 1
            },
            {
              question: 'Which file extension is used for Microsoft Access databases?',
              options: ['.xlsx', '.accdb or .mdb', '.sqlite', '.csv'],
              correct: 1
            }
          ]
        },
        {
          id: 'bit_app_lesson_9',
          title: 'Dynamic Link Libraries and the Windows API',
          content: 'What are DLLs?\n\nDynamic Link Libraries (DLLs) are libraries of routines, usually written in C, C++, or Pascal, that you can link to and use at run-time. All Windows applications interact with the computer via DLL calls.\n\nThe Windows API\n\nThe Windows Application Programming Interface (API) consists of hundreds of functions that perform operations like displaying windows, file manipulation, and graphics. By using DLL routines with VB, you can extend your application\'s capabilities.\n\nDeclaring DLL Functions\n\n\' Declare a Windows API function\nPrivate Declare Function Beep _\n  Lib "kernel32" _\n  Alias "Beep" _\n  (ByVal dwFreq As Long, _\n   ByVal dwDuration As Long) As Long\n\n\' Call it\nBeep(500, 1000)  \' 500Hz for 1 second\n\nKey parts of a DLL declaration:\n\n• Lib - The DLL file name (e.g., "kernel32", "user32")\n• Alias - The actual name of the function in the DLL\n• Arguments - Parameters passed to the function',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Dynamic Link Libraries and the Windows API"?',
              options: [
                'Understanding the core concepts of Dynamic Link Libraries and the Windows API',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Dynamic Link Libraries and the Windows API?',
              options: [
                'Lib - The DLL file name (e.g., "kernel32", "user32")',
                'Dynamic Link Libraries and the Windows API is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Dynamic Link Libraries and the Windows API?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Dynamic Link Libraries and the Windows API, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Dynamic Link Libraries and the Windows API?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Dynamic Link Libraries and the Windows API is accurate?',
              options: [
                'Alias - The actual name of the function in the DLL',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Dynamic Link Libraries and the Windows API relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Dynamic Link Libraries and the Windows API?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Dynamic Link Libraries and the Windows API, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Dynamic Link Libraries and the Windows API, you should be able to:',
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
              question: 'What does DLL stand for?',
              options: ['Direct Link Library', 'Dynamic Link Library', 'Digital Load Library', 'Data Link Layer'],
              correct: 1
            },
            {
              question: 'Which DLL contains the Beep function?',
              options: ['user32.dll', 'kernel32.dll', 'gdi32.dll', 'comdlg32.dll'],
              correct: 1
            },
            {
              question: 'What keyword specifies which DLL a function belongs to?',
              options: ['DLL', 'Lib', 'Import', 'From'],
              correct: 1
            },
            {
              question: 'What is the Windows API?',
              options: ['A database management system', 'A collection of functions for Windows operations', 'A programming language', 'An IDE'],
              correct: 1
            },
            {
              question: 'What is the Alias keyword used for in DLL declarations?',
              options: ['To create a shortcut', 'To specify the actual function name in the DLL', 'To rename the DLL', 'To add parameters'],
              correct: 1
            }
          ]
        },
        {
          id: 'bit_app_lesson_10',
          title: 'Other Visual Basic Topics',
          content: 'Custom Controls (ActiveX)\n\nA custom control is an extension to the standard VB toolbox. Also called ActiveX controls (formerly OLE Automation). Examples: Common Dialog, DBList, DBCombo, DBGrid.\n\nTo use: Project → Components → Select the control\n\nPrior to VB 5.0, custom controls required C/C++. Now you can create them using VB itself.\n\nRichTextBox Control\n\nAn enhanced text box that supports rich text formatting (bold, italic, colors, fonts). Methods include LoadFile() and SaveFile() for loading/saving RTF files.\n\nPrinting with VB\n\nUse the PrintDocument control to send output to a printer. Handle the PrintPage event to draw text and graphics.\n\nMultiple Form Applications\n\n• MDI (Multiple Document Interface) - Parent form contains child forms\n• SDI (Single Document Interface) - Each form is independent\n• Use Show() and Hide() to manage forms',
          codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Other Visual Basic Topics"?',
              options: [
                'Understanding the core concepts of Other Visual Basic Topics',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Other Visual Basic Topics?',
              options: [
                'MDI (Multiple Document Interface) - Parent form contains child forms',
                'Other Visual Basic Topics is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Other Visual Basic Topics?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Other Visual Basic Topics, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Other Visual Basic Topics?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Other Visual Basic Topics is accurate?',
              options: [
                'SDI (Single Document Interface) - Each form is independent',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Other Visual Basic Topics relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Other Visual Basic Topics?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Other Visual Basic Topics, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Other Visual Basic Topics, you should be able to:',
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
              question: 'What is a custom control also known as in VB?',
              options: ['Component', 'ActiveX control', 'UserControl', 'Add-in'],
              correct: 1
            },
            {
              question: 'Which control supports rich text formatting (bold, italic, colors)?',
              options: ['TextBox', 'RichTextBox', 'ListBox', 'Label'],
              correct: 1
            },
            {
              question: 'How do you load a custom control into the toolbox?',
              options: ['File → New', 'Project → Components', 'Tools → Options', 'Debug → Start'],
              correct: 1
            },
            {
              question: 'What does MDI stand for?',
              options: ['Multiple Display Interface', 'Multiple Document Interface', 'Main Document Interface', 'Multi-Device Interface'],
              correct: 1
            },
            {
              question: 'Which control is used for printing in VB?',
              options: ['PrintDialog', 'PrintDocument', 'PrintPreview', 'PageSetupDialog'],
              correct: 1
            }
          ]
        }
      ],
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Application Programming I (BIT 2118)"?',
              options: [
                'Understanding the core concepts of Application Programming I (BIT 2118)',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Application Programming I (BIT 2118)?',
              options: [
                'Accessibility - Available at all times, not dependent on internet',
                'Application Programming I (BIT 2118) is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Application Programming I (BIT 2118)?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Application Programming I (BIT 2118), what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Application Programming I (BIT 2118)?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Application Programming I (BIT 2118) is accurate?',
              options: [
                'Security - More secure than web applications',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Application Programming I (BIT 2118) relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Application Programming I (BIT 2118)?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Application Programming I (BIT 2118), what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Application Programming I (BIT 2118), you should be able to:',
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
              question: 'What is the primary focus of "Application Programming I"?',
              options: [
                'Understanding the core concepts of Application Programming I',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Application Programming I?',
              options: [
                'Accessibility - Available at all times, not dependent on internet',
                'Application Programming I is irrelevant to itle: \'Application Programming I',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Application Programming I?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Application Programming I, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Application Programming I?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Application Programming I is accurate?',
              options: [
                'Security - More secure than web applications',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Application Programming I relate to itle: \'Application Programming I?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Application Programming I?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Application Programming I, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Application Programming I, you should be able to:',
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
          question: 'What is the purpose of a function in programming?',
          options: ['Store data', 'Break code into reusable pieces', 'Display output', 'Declare variables'],
          correct: 1
        },
        {
          question: 'Which symbol is used for assignment in most languages?',
          options: ['==', '=', ':=', '->'],
          correct: 1
        }
      ]
    }
  ]
};
