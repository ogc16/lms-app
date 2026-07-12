export const networkAdminCourse = {
  id: 'network_admin',
  title: 'Network Systems Administration',
  subtitle: 'BIT 2204 — Network Systems Administration',
  icon: '🌐',
  color: '#0891b2',
  bgColor: '#ECFEFF',
  description:
    'Computer network design, implementation, and management including OSI model, TCP/IP, network services, and security administration.',
  chapters: [
    {
      id: 'network_admin_chapter',
      title: 'Network Systems Administration',
      lessons: [
    {
      id: 'network_admin_1',
      title: 'Network Fundamentals',
      content: `Network systems administration covers the design, implementation, and management of computer networks.

OSI Model (7 layers):
7. Application - HTTP, FTP, SMTP
6. Presentation - Encryption, compression
5. Session - Session management
4. Transport - TCP, UDP
3. Network - IP, routing
2. Data Link - MAC addresses, switching
1. Physical - Cables, signals

TCP/IP Model (4 layers): Application, Transport, Internet, Network Access.

IPv4 addresses are 32-bit, written in dotted decimal notation (e.g., 192.168.1.1).`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Network Fundamentals"?',
              options: [
                'Understanding the core concepts of Network Fundamentals',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Fundamentals?',
              options: [
                'Application - HTTP, FTP, SMTP',
                'Network Fundamentals is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Fundamentals?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Fundamentals, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Fundamentals?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Fundamentals is accurate?',
              options: [
                'Presentation - Encryption, compression',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Fundamentals relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Fundamentals?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Fundamentals, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Fundamentals, you should be able to:',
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
          question: 'Which OSI layer is responsible for encryption and compression?',
          options: ['Application layer', 'Presentation layer', 'Session layer', 'Transport layer'],
          correct: 1,
        },
        {
          question: 'Which layer of the OSI model uses MAC addresses?',
          options: ['Network layer', 'Physical layer', 'Data Link layer', 'Transport layer'],
          correct: 2,
        },
        {
          question: 'How many layers does the TCP/IP model have?',
          options: ['7', '5', '4', '6'],
          correct: 2,
        },
        {
          question: 'What notation is used for IPv4 addresses?',
          options: ['Hexadecimal notation', 'Dotted decimal notation', 'Binary notation', 'Octal notation'],
          correct: 1,
        },
        {
          question: 'Which protocol operates at the Transport layer of the OSI model?',
          options: ['HTTP', 'IP', 'TCP', 'ARP'],
          correct: 2,
        },
      ],
},
    {
      id: 'network_admin_2',
      title: 'Network Administration and Services',
      content: `Network administration involves configuring, maintaining, and troubleshooting network services.

Common network services:
• DHCP - Dynamic IP address assignment
• DNS - Domain name resolution
• HTTP/HTTPS - Web services
• SMTP/IMAP/POP3 - Email services
• FTP/SFTP - File transfer
• SSH - Remote administration

Administration tasks:
• User and group management
• Network monitoring (SNMP)
• Backup and recovery
• Security policy enforcement
• Performance tuning

Tools: Wireshark, nmap, ping, traceroute, netstat, iptables.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Network Administration and Services"?',
              options: [
                'Understanding the core concepts of Network Administration and Services',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Administration and Services?',
              options: [
                'DHCP - Dynamic IP address assignment',
                'Network Administration and Services is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Administration and Services?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Administration and Services, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Administration and Services?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Administration and Services is accurate?',
              options: [
                'DNS - Domain name resolution',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Administration and Services relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Administration and Services?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Administration and Services, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Administration and Services, you should be able to:',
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
          question: 'Which service dynamically assigns IP addresses to devices?',
          options: ['DNS', 'DHCP', 'HTTP', 'SSH'],
          correct: 1,
        },
        {
          question: 'Which protocol is used for secure remote command-line administration?',
          options: ['FTP', 'SMTP', 'SSH', 'SNMP'],
          correct: 2,
        },
        {
          question: 'What is the primary purpose of DNS?',
          options: ['File transfer', 'Email delivery', 'Domain name resolution', 'IP address assignment'],
          correct: 2,
        },
        {
          question: 'Which tool is used for packet capture and network protocol analysis?',
          options: ['nmap', 'ping', 'Wireshark', 'netstat'],
          correct: 2,
        },
        {
          question: 'Which protocol suite is used for email sending?',
          options: ['FTP/SFTP', 'SMTP/IMAP/POP3', 'HTTP/HTTPS', 'DHCP/DNS'],
          correct: 1,
        },
      ],
    },
    {
      id: 'network_admin_3',
      title: 'IP Addressing and Subnetting',
      content: `IP addressing is the process of assigning unique identifiers to devices on a network for communication.

IPv4 Address Classes:
• Class A: 1.0.0.0 – 126.255.255.255 (first octet for network)
• Class B: 128.0.0.0 – 191.255.255.255 (first two octets)
• Class C: 192.0.0.0 – 223.255.255.255 (first three octets)
• Class D: 224.0.0.0 – 239.255.255.255 (multicast)
• Class E: 240.0.0.0 – 255.255.255.255 (reserved)

Subnetting divides a network into smaller sub-networks. A subnet mask determines which portion of an IP address is the network ID and which is the host ID.

Common subnet masks:
• /24 (255.255.255.0) – 256 addresses, 254 usable hosts
• /16 (255.255.0.0) – 65,536 addresses
• /8 (255.0.0.0) – 16,777,216 addresses

Private IP ranges (RFC 1918):
• 10.0.0.0 – 10.255.255.255
• 172.16.0.0 – 172.31.255.255
• 192.168.0.0 – 192.168.255.255

CIDR (Classless Inter-Domain Routing) replaces classful addressing with variable-length subnet masking for more efficient address allocation.`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "IP Addressing and Subnetting"?',
              options: [
                'Understanding the core concepts of IP Addressing and Subnetting',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in IP Addressing and Subnetting?',
              options: [
                'Class A: 1.0.0.0 – 126.255.255.255 (first octet for network)',
                'IP Addressing and Subnetting is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of IP Addressing and Subnetting?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with IP Addressing and Subnetting, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning IP Addressing and Subnetting?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about IP Addressing and Subnetting is accurate?',
              options: [
                'Class B: 128.0.0.0 – 191.255.255.255 (first two octets)',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does IP Addressing and Subnetting relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of IP Addressing and Subnetting?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving IP Addressing and Subnetting, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying IP Addressing and Subnetting, you should be able to:',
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
          question: 'Which IP address class uses the first three octets for the network ID?',
          options: ['Class A', 'Class B', 'Class C', 'Class D'],
          correct: 2,
        },
        {
          question: 'What is the usable host count for a /24 subnet?',
          options: ['256', '254', '255', '252'],
          correct: 1,
        },
        {
          question: 'Which of the following is a valid private IP address range?',
          options: ['128.0.0.0 – 191.255.255.255', '10.0.0.0 – 10.255.255.255', '192.0.0.0 – 192.255.255.255', '224.0.0.0 – 239.255.255.255'],
          correct: 1,
        },
        {
          question: 'What does a subnet mask determine?',
          options: ['The speed of the network', 'Which portion is network ID vs host ID', 'The physical cable type', 'The encryption method'],
          correct: 1,
        },
        {
          question: 'What does CIDR stand for?',
          options: ['Classless Inter-Domain Routing', 'Central IP Domain Registry', 'Classful Internet Domain Resolution', 'Common Internet Data Routing'],
          correct: 0,
        },
      ],
    },
    {
      id: 'network_admin_4',
      title: 'Network Security',
      content: `Network security protects data, devices, and services from unauthorized access, misuse, and attacks.

Firewalls:
• Packet filtering – inspects packets based on rules
• Stateful inspection – tracks active connections
• Application layer – filters specific application traffic
• Next-generation (NGFW) – combines traditional with deep packet inspection

Common network attacks:
• Man-in-the-Middle (MitM) – intercepting communications
• DDoS – overwhelming a target with traffic
• Phishing – deceptive attempts to obtain credentials
• SQL Injection – inserting malicious SQL queries
• Brute Force – guessing passwords through trial and error

Security protocols:
• SSL/TLS – encrypts data in transit
• IPSec – secures IP communications (tunnel and transport modes)
• WPA2/WPA3 – wireless network encryption
• RADIUS/TACACS+ – centralized authentication

Access control models:
• DAC – Discretionary Access Control
• MAC – Mandatory Access Control
• RBAC – Role-Based Access Control
• Zero Trust – never trust, always verify`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Network Security"?',
              options: [
                'Understanding the core concepts of Network Security',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Security?',
              options: [
                'Packet filtering – inspects packets based on rules',
                'Network Security is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Security?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Security, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Security?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Security is accurate?',
              options: [
                'Stateful inspection – tracks active connections',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Security relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Security?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Security, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Security, you should be able to:',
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
          question: 'Which firewall type tracks active connections for stateful filtering?',
          options: ['Packet filtering firewall', 'Stateful inspection firewall', 'Application layer firewall', 'Proxy firewall'],
          correct: 1,
        },
        {
          question: 'What is a Man-in-the-Middle (MitM) attack?',
          options: ['Flooding a server with requests', 'Intercepting communications between two parties', 'Injecting malicious SQL queries', 'Brute-forcing passwords'],
          correct: 1,
        },
        {
          question: 'Which protocol encrypts data in transit for web browsing?',
          options: ['SSH', 'SSL/TLS', 'SNMP', 'ICMP'],
          correct: 1,
        },
        {
          question: 'Which access control model is based on user roles?',
          options: ['DAC', 'MAC', 'RBAC', 'Zero Trust'],
          correct: 2,
        },
        {
          question: 'What is a DDoS attack?',
          options: ['Injecting malicious code into a database', 'Overwhelming a target with massive traffic', 'Stealing data through deception', 'Intercepting network packets'],
          correct: 1,
        },
      ],
    },
    {
      id: 'network_admin_5',
      title: 'Wireless Networks',
      content: `Wireless networking uses radio waves to provide network connectivity without physical cables.

Wi-Fi Standards (IEEE 802.11):
• 802.11b – 11 Mbps, 2.4 GHz
• 802.11g – 54 Mbps, 2.4 GHz
• 802.11n (Wi-Fi 4) – up to 600 Mbps, 2.4/5 GHz
• 802.11ac (Wi-Fi 5) – up to 6.9 Gbps, 5 GHz
• 802.11ax (Wi-Fi 6) – up to 9.6 Gbps, 2.4/5/6 GHz

Wireless components:
• Access Point (AP) – broadcasts wireless signal
• Wireless NIC – enables device connectivity
• Wireless controller – manages multiple APs
• Antenna types – omnidirectional, directional

Wireless security:
• WEP – legacy, insecure (deprecated)
• WPA – improved, uses TKIP
• WPA2 – uses AES encryption, recommended minimum
• WPA3 – latest, enhanced security features

Network topologies:
• Star – all devices connect to a central hub
• Mesh – devices interconnect for redundancy
• Bus – all devices share a single cable
• Ring – devices form a circular topology`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Wireless Networks"?',
              options: [
                'Understanding the core concepts of Wireless Networks',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Wireless Networks?',
              options: [
                '11b – 11 Mbps, 2.4 GHz',
                'Wireless Networks is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Wireless Networks?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Wireless Networks, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Wireless Networks?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Wireless Networks is accurate?',
              options: [
                '11g – 54 Mbps, 2.4 GHz',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Wireless Networks relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Wireless Networks?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Wireless Networks, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Wireless Networks, you should be able to:',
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
          question: 'Which Wi-Fi standard is known as Wi-Fi 6?',
          options: ['802.11ac', '802.11ax', '802.11n', '802.11g'],
          correct: 1,
        },
        {
          question: 'Which wireless security protocol uses AES encryption?',
          options: ['WEP', 'WPA', 'WPA2', 'Open'],
          correct: 2,
        },
        {
          question: 'What is the role of a wireless access point?',
          options: ['Manage multiple APs', 'Broadcast wireless signal to devices', 'Filter internet traffic', 'Assign IP addresses'],
          correct: 1,
        },
        {
          question: 'In which network topology do all devices connect to a central hub?',
          options: ['Mesh', 'Ring', 'Bus', 'Star'],
          correct: 3,
        },
        {
          question: 'Which Wi-Fi standard operates on both 2.4 GHz and 5 GHz frequencies?',
          options: ['802.11b', '802.11g', '802.11n (Wi-Fi 4)', '802.11a'],
          correct: 2,
        },
      ],
    },
    {
      id: 'network_admin_6',
      title: 'Network Troubleshooting',
      content: `Network troubleshooting is the systematic process of identifying and resolving connectivity and performance issues.

Troubleshooting methodology:
1. Identify the problem
2. Establish a theory of probable cause
3. Test the theory
4. Establish a plan of action
5. Verify full system functionality
6. Document findings

Diagnostic tools:
• ping – tests basic connectivity and latency
• traceroute/pathping – traces packet route and identifies hops
• nslookup/dig – queries DNS records
• netstat/ss – displays network connections and listening ports
• ipconfig/ifconfig – shows IP configuration
• arp – displays Address Resolution Protocol table
• wireshark – deep packet analysis

Common network issues:
• IP conflict – two devices share the same IP
• DNS failure – domain name not resolving
• Slow connectivity – bandwidth or latency problems
• Intermittent connection – faulty cables or interference
• Broadcast storms – excessive broadcast traffic

OSI-based troubleshooting approach:
• Physical layer – check cables, ports, LEDs
• Data Link – verify MAC addresses, switch configs
• Network – check IP settings, routing tables
• Transport – verify port availability, firewalls
• Application – check service configurations`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Network Troubleshooting"?',
              options: [
                'Understanding the core concepts of Network Troubleshooting',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Troubleshooting?',
              options: [
                'Identify the problem',
                'Network Troubleshooting is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Troubleshooting?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Troubleshooting, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Troubleshooting?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Troubleshooting is accurate?',
              options: [
                'Establish a theory of probable cause',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Troubleshooting relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Troubleshooting?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Troubleshooting, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Troubleshooting, you should be able to:',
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
          question: 'What is the first step in the network troubleshooting methodology?',
          options: ['Test the theory', 'Identify the problem', 'Document findings', 'Replace hardware'],
          correct: 1,
        },
        {
          question: 'Which command traces the path packets take to a destination?',
          options: ['ping', 'nslookup', 'traceroute', 'arp'],
          correct: 2,
        },
        {
          question: 'What tool provides deep packet-level network analysis?',
          options: ['ipconfig', 'Wireshark', 'ping', 'netstat'],
          correct: 1,
        },
        {
          question: 'What causes an IP conflict on a network?',
          options: ['DNS server failure', 'Two devices sharing the same IP address', 'Faulty Ethernet cable', 'Misconfigured subnet mask'],
          correct: 1,
        },
        {
          question: 'Which OSI layer should be checked first for cable and port issues?',
          options: ['Network layer', 'Data Link layer', 'Physical layer', 'Transport layer'],
          correct: 2,
        },
      ],
    },
    {
      id: 'network_admin_7',
      title: 'Server Administration',
      content: `Server administration involves managing hardware and software resources to provide network services reliably.

Server types:
• Web server – hosts websites (Apache, Nginx, IIS)
• File server – stores and shares files
• Database server – manages databases (MySQL, PostgreSQL, MSSQL)
• Mail server – handles email (Exchange, Postfix)
• DNS server – resolves domain names (BIND)
• Domain controller – manages user authentication (Active Directory)

Operating systems:
• Windows Server – Active Directory, Group Policy, DNS, DHCP
• Linux (Ubuntu, CentOS, RHEL) – Apache, Samba, systemd
• Unix – BSD, Solaris for enterprise environments

Server management concepts:
• Virtualization – VMware, Hyper-V, KVM
• Containerization – Docker, Kubernetes
• Redundancy – RAID, failover clustering
• Patch management – regular updates and security fixes
• Capacity planning – monitoring resource usage for growth

Key configuration files (Linux):
• /etc/hosts – local hostname resolution
• /etc/resolv.conf – DNS resolver configuration
• /etc/fstab – file system mount table
• /etc/ssh/sshd_config – SSH server configuration
• /etc/nginx/nginx.conf – Nginx web server config`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Server Administration"?',
              options: [
                'Understanding the core concepts of Server Administration',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Server Administration?',
              options: [
                'Web server – hosts websites (Apache, Nginx, IIS)',
                'Server Administration is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Server Administration?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Server Administration, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Server Administration?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Server Administration is accurate?',
              options: [
                'File server – stores and shares files',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Server Administration relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Server Administration?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Server Administration, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Server Administration, you should be able to:',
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
          question: 'Which server type is responsible for resolving domain names?',
          options: ['Web server', 'File server', 'DNS server', 'Mail server'],
          correct: 2,
        },
        {
          question: 'Which technology allows running multiple operating systems on one physical server?',
          options: ['RAID', 'Clustering', 'Virtualization', 'Load balancing'],
          correct: 2,
        },
        {
          question: 'Which Linux configuration file stores DNS resolver settings?',
          options: ['/etc/hosts', '/etc/resolv.conf', '/etc/fstab', '/etc/passwd'],
          correct: 1,
        },
        {
          question: 'What does Active Directory primarily manage?',
          options: ['File storage', 'User authentication and domain policies', 'Web hosting', 'Database queries'],
          correct: 1,
        },
        {
          question: 'What is the purpose of RAID?',
          options: ['Load balancing across servers', 'Disk redundancy and performance', 'User authentication', 'DNS resolution'],
          correct: 1,
        },
      ],
    },
    {
      id: 'network_admin_8',
      title: 'Cloud Networking',
      content: `Cloud networking extends traditional networking concepts into cloud environments for scalable and flexible infrastructure.

Cloud service models:
• IaaS (Infrastructure as a Service) – VMs, storage, networking (AWS EC2, Azure VMs)
• PaaS (Platform as a Service) – development platforms (Heroku, Google App Engine)
• SaaS (Software as a Service) – applications (Office 365, Salesforce)

Cloud deployment models:
• Public cloud – shared infrastructure (AWS, Azure, GCP)
• Private cloud – dedicated to one organization
• Hybrid cloud – combination of public and private
• Multi-cloud – using multiple cloud providers

Cloud networking components:
• VPC (Virtual Private Cloud) – isolated network environment
• Subnets – divide VPC into smaller segments
• Security groups – virtual firewall rules
• Load balancers – distribute traffic across instances
• NAT Gateway – enables outbound internet access for private instances
• VPN Gateway – encrypted connection to on-premises

Cloud networking benefits:
• Elasticity – scale resources on demand
• High availability – built-in redundancy and failover
• Global reach – deploy in multiple regions
• Pay-as-you-go – cost-efficient resource usage
• Automation – Infrastructure as Code (Terraform, CloudFormation)`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Cloud Networking"?',
              options: [
                'Understanding the core concepts of Cloud Networking',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Cloud Networking?',
              options: [
                'IaaS (Infrastructure as a Service) – VMs, storage, networking (AWS ...',
                'Cloud Networking is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Cloud Networking?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Cloud Networking, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Cloud Networking?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Cloud Networking is accurate?',
              options: [
                'PaaS (Platform as a Service) – development platforms (Heroku, Googl...',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Cloud Networking relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Cloud Networking?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Cloud Networking, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Cloud Networking, you should be able to:',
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
          question: 'Which cloud service model provides virtual machines and raw computing resources?',
          options: ['SaaS', 'PaaS', 'IaaS', 'FaaS'],
          correct: 2,
        },
        {
          question: 'What is a VPC in cloud networking?',
          options: ['Virtual Private Cloud – isolated network environment', 'Virtual Public Connection – shared access point', 'Volume Partition Configuration – disk setup', 'Verified Protocol Channel – encrypted link'],
          correct: 0,
        },
        {
          question: 'Which component distributes incoming traffic across multiple instances?',
          options: ['NAT Gateway', 'VPN Gateway', 'Load balancer', 'Subnet'],
          correct: 2,
        },
        {
          question: 'What does Infrastructure as Code (IaC) enable?',
          options: ['Manual server configuration', 'Automated provisioning of cloud resources through code', 'Direct hardware access', 'Software development in the cloud'],
          correct: 1,
        },
        {
          question: 'Which cloud model combines public and private cloud environments?',
          options: ['Public cloud', 'Private cloud', 'Multi-cloud', 'Hybrid cloud'],
          correct: 3,
        },
      ],
    },
    {
      id: 'network_admin_9',
      title: 'Network Monitoring and Management',
      content: `Network monitoring ensures network performance, availability, and security through continuous observation and analysis.

Monitoring protocols:
• SNMP (Simple Network Management Protocol) – queries devices for metrics
  - SNMPv1/v2c – community string authentication
  - SNMPv3 – encrypted and authenticated
• NetFlow/sFlow – traffic flow analysis
• Syslog – centralized logging protocol
• ICMP – ping-based health checks

Monitoring metrics:
• Bandwidth utilization – percentage of capacity used
• Latency – time for packets to travel between points
• Packet loss – percentage of lost packets
• Jitter – variation in packet arrival times
• CPU/memory usage – server resource utilization
• Error rates – CRC errors, collisions

Monitoring tools:
• Nagios – open-source monitoring with plugin ecosystem
• Zabbix – enterprise monitoring with graphing
• PRTG – Windows-based network monitoring
• Prometheus + Grafana – metrics collection and visualization
• SolarWinds – commercial network management suite
• CloudWatch (AWS), Azure Monitor – cloud-native monitoring

Management approaches:
• Proactive monitoring – prevent issues before they occur
• Capacity planning – forecast future resource needs
• SLA management – ensure service level agreements are met
• Change management – controlled modification of network configs
• Configuration management – CMDB and version-controlled configs`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Network Monitoring and Management"?',
              options: [
                'Understanding the core concepts of Network Monitoring and Management',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Monitoring and Management?',
              options: [
                'SNMP (Simple Network Management Protocol) – queries devices for met...',
                'Network Monitoring and Management is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Monitoring and Management?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Monitoring and Management, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Monitoring and Management?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Monitoring and Management is accurate?',
              options: [
                'NetFlow/sFlow – traffic flow analysis',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Monitoring and Management relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Monitoring and Management?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Monitoring and Management, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Monitoring and Management, you should be able to:',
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
          question: 'Which protocol is used for centralized logging from network devices?',
          options: ['SNMP', 'NetFlow', 'Syslog', 'ICMP'],
          correct: 2,
        },
        {
          question: 'Which version of SNMP provides encrypted authentication?',
          options: ['SNMPv1', 'SNMPv2c', 'SNMPv3', 'SNMPv4'],
          correct: 2,
        },
        {
          question: 'What does bandwidth utilization measure?',
          options: ['The speed of light in fiber', 'The percentage of network capacity being used', 'The number of connected devices', 'The time for a packet to reach its destination'],
          correct: 1,
        },
        {
          question: 'Which tools combine Prometheus for metrics with Grafana for visualization?',
          options: ['Nagios and Zabbix', 'SolarWinds and PRTG', 'Prometheus and Grafana', 'Wireshark and nmap'],
          correct: 2,
        },
        {
          question: 'What is the purpose of change management in network administration?',
          options: ['Monitoring bandwidth usage', 'Controlled modification of network configurations', 'Analyzing packet flows', 'Encrypting network traffic'],
          correct: 1,
        },
      ],
    },
    {
      id: 'network_admin_10',
      title: 'Network Design and Implementation',
      content: `Network design and implementation involves planning, building, and deploying a network infrastructure that meets organizational requirements.

Network hierarchy model:
• Core layer – high-speed backbone connecting distribution switches
• Distribution layer – aggregates access layer traffic, applies policies
• Access layer – connects end-user devices to the network

Design considerations:
• Scalability – plan for future growth and increased traffic
• Redundancy – eliminate single points of failure with failover
• Security – implement defense-in-depth strategy
• Performance – ensure adequate bandwidth and low latency
• Budget – balance cost with requirements

Network documentation:
• Network topology diagrams (physical and logical)
• IP addressing scheme documentation
• Configuration backup and version control
• Standard operating procedures (SOPs)
• Disaster recovery plans

Implementation checklist:
1. Requirements gathering and analysis
2. Network design and topology planning
3. Equipment procurement and staging
4. Physical installation and cabling
5. Device configuration and testing
6. Integration testing and validation
7. Documentation and handover
8. Post-implementation review

Best practices:
• Use the three-layer hierarchical model
• Implement redundancy for critical paths
• Standardize equipment and configurations
• Document all network changes
• Plan for disaster recovery from day one`,
      codeExamples: [],
          practiceQuestions: [
            {
              question: 'What is the primary focus of "Network Design and Implementation"?',
              options: [
                'Understanding the core concepts of Network Design and Implementation',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Design and Implementation?',
              options: [
                'Core layer – high-speed backbone connecting distribution switches',
                'Network Design and Implementation is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Design and Implementation?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Design and Implementation, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Design and Implementation?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Design and Implementation is accurate?',
              options: [
                'Distribution layer – aggregates access layer traffic, applies policies',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Design and Implementation relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Design and Implementation?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Design and Implementation, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Design and Implementation, you should be able to:',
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
              question: 'What is the primary focus of "Network Systems Administration"?',
              options: [
                'Understanding the core concepts of Network Systems Administration',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Systems Administration?',
              options: [
                'Application - HTTP, FTP, SMTP',
                'Network Systems Administration is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Systems Administration?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Systems Administration, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Systems Administration?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Systems Administration is accurate?',
              options: [
                'Presentation - Encryption, compression',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Systems Administration relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Systems Administration?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Systems Administration, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Systems Administration, you should be able to:',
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
              question: 'What is the primary focus of "Network Systems Administration"?',
              options: [
                'Understanding the core concepts of Network Systems Administration',
                'Installing software dependencies',
                'Debugging production applications',
                'Writing documentation only'
              ],
              correct: 0
            },
            {
              question: 'Which of the following is a key concept in Network Systems Administration?',
              options: [
                'Application - HTTP, FTP, SMTP',
                'Network Systems Administration is irrelevant to itle: \'Network Systems Administration',
                'Only theoretical with no practical use',
                'Deprecated and no longer used'
              ],
              correct: 0
            },
            {
              question: 'What is an important aspect of Network Systems Administration?',
              options: [
                'Understanding the fundamentals and their application',
                'Memorizing without comprehension',
                'Skipping practical exercises',
                'Ignoring error handling'
              ],
              correct: 0
            },
            {
              question: 'When working with Network Systems Administration, what is a recommended practice?',
              options: [
                'Understanding the fundamentals before advancing',
                'Skipping basics for advanced topics',
                'Ignoring documentation',
                'Never testing your work'
              ],
              correct: 0
            },
            {
              question: 'What is a common mistake when learning Network Systems Administration?',
              options: [
                'Not practicing with hands-on examples',
                'Reading too much documentation',
                'Asking questions',
                'Starting with advanced topics'
              ],
              correct: 0
            },
            {
              question: 'Which statement about Network Systems Administration is accurate?',
              options: [
                'Presentation - Encryption, compression',
                'This topic is obsolete',
                'It only applies to legacy systems',
                'It has no real-world use'
              ],
              correct: 0
            },
            {
              question: 'How does Network Systems Administration relate to itle: \'Network Systems Administration?',
              options: [
                'It is a fundamental building block',
                'It is completely unrelated',
                'It was replaced by newer methods',
                'It only applies to theory'
              ],
              correct: 0
            },
            {
              question: 'How can you improve your understanding of Network Systems Administration?',
              options: [
                'Practice regularly with exercises and examples',
                'Only read without hands-on work',
                'Memorize without understanding',
                'Skip to the next topic immediately'
              ],
              correct: 0
            },
            {
              question: 'In a practical scenario involving Network Systems Administration, what is the best approach?',
              options: [
                'Start with basics and gradually build complexity',
                'Jump to the most advanced technique',
                'Avoid using this concept',
                'Copy code without understanding'
              ],
              correct: 0
            },
            {
              question: 'After studying Network Systems Administration, you should be able to:',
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
          question: 'Which layer of the hierarchical model provides the high-speed backbone?',
          options: ['Access layer', 'Distribution layer', 'Core layer', 'Edge layer'],
          correct: 2,
        },
        {
          question: 'What does defense-in-depth mean in network security?',
          options: ['Using a single firewall for protection', 'Applying multiple layers of security controls', 'Encrypting only sensitive data', 'Restricting physical access only'],
          correct: 1,
        },
        {
          question: 'Which step comes immediately after physical installation in implementation?',
          options: ['Requirements gathering', 'Device configuration and testing', 'Documentation and handover', 'Equipment procurement'],
          correct: 1,
        },
        {
          question: 'What is the purpose of network topology diagrams?',
          options: ['To encrypt network traffic', 'To visually represent the physical and logical network layout', 'To assign IP addresses automatically', 'To monitor bandwidth usage'],
          correct: 1,
        },
        {
          question: 'What is the main role of the distribution layer?',
          options: ['Connect end-user devices', 'Provide high-speed backbone connectivity', 'Aggregate access layer traffic and apply policies', 'Manage DNS resolution'],
          correct: 2,
        },
      ],
    },
    ],
  },
  ],
};
