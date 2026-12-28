import type { CaseStudyDocument } from './notionCaseStudyTypes';

export const SCHOOL_ERP_CASE_STUDY: CaseStudyDocument = {
  id: 'school-erp',
  caseNumber: 'CASE STUDY 02',
  eyebrow: 'Habitat — School ERP · Parent & Teacher Mobile Experience',
  title: 'A connected mobile experience for parents and teachers',
  subtitle:
    'Designing an intuitive and visually engaging school ERP application that simplifies academic activities, school communication and everyday responsibilities.',
  accentColor: '#E85D04',
  heroBgTint: '#2A1810',
  coverImage: {
    src: './case-studies/school-erp/cover.png',
    caption: 'Habitat School ERP — Parent & Teacher mobile application cover showcase',
  },
  metadata: [
    { label: 'Client', value: 'Habitat Schools' },
    { label: 'Industry', value: 'Education' },
    { label: 'Platform', value: 'Mobile application' },
    { label: 'Role', value: 'UI/UX Designer' },
    {
      label: 'Scope',
      value: 'Requirement analysis, interface design, interaction design, prototyping and client validation',
    },
    { label: 'Tools', value: 'Figma' },
  ],
  nextProject: { id: 'hastenway', label: 'Next: Hastenway' },
  sections: [
    {
      id: 'erp-01',
      navLabel: '01 About',
      number: '01',
      title: 'About the Project',
      blocks: [
        {
          type: 'paragraph',
          text: 'Habitat School ERP is a mobile-first educational management solution designed for Habitat Schools, bringing together academic activities, school communication and essential services within a unified digital experience.',
        },
        {
          type: 'paragraph',
          text: 'The application caters to two primary user groups — parents and teachers — with experiences tailored to their respective needs and responsibilities.',
        },
        {
          type: 'paragraph',
          text: 'The objective was to move beyond a conventional, functionality-driven ERP interface and create a more approachable, visually pleasing and intuitive mobile experience.',
        },
      ],
    },
    {
      id: 'erp-02',
      navLabel: '02 Requirements',
      number: '02',
      title: 'Understanding the Requirements',
      blocks: [
        {
          type: 'paragraph',
          text: 'The project began with an initial discussion with the client to understand their vision for a school ERP mobile application.',
        },
        {
          type: 'paragraph',
          text: 'During the meeting, the client introduced their basic functional requirements, expectations and the primary activities that the application needed to support.',
        },
        {
          type: 'paragraph',
          text: 'The discussions helped establish an understanding of the different responsibilities of parents and teachers, along with the need for a modern mobile experience.',
        },
        {
          type: 'paragraph',
          text: 'Beyond functionality, the client placed particular emphasis on the visual quality of the application. They wanted an interface that felt modern, engaging and visually pleasing rather than resembling a conventional school management system.',
        },
        {
          type: 'list',
          title: 'Key client expectations',
          items: [
            'A modern and visually appealing mobile application.',
            'Dedicated experiences for parents and teachers.',
            'Easy access to academic information and school services.',
            'Simplified navigation across different functionalities.',
            'A familiar and intuitive interaction experience.',
            'A consistent visual identity aligned with Habitat Schools.',
          ],
        },
      ],
    },
    {
      id: 'erp-03',
      navLabel: '03 Reference',
      number: '03',
      title: 'Competitor Reference & Design Exploration',
      blocks: [
        {
          type: 'paragraph',
          text: 'During the initial discussions, the client introduced Orison School ERP as a competitor reference.',
        },
        {
          type: 'paragraph',
          text: 'The reference helped establish a preliminary understanding of existing school ERP functionalities, interface patterns and the organisation of academic information.',
        },
        {
          type: 'paragraph',
          text: 'Rather than directly replicating the reference, the design approach focused on retaining the essential functionality while exploring a more contemporary and visually engaging experience.',
        },
        {
          type: 'list',
          title: 'Areas considered during the reference study',
          items: [
            'Organisation of academic modules.',
            'Parent and teacher functionalities.',
            'Dashboard structure.',
            'Navigation patterns.',
            'Presentation of student information.',
            'Accessibility of frequently used features.',
          ],
        },
        {
          type: 'callout',
          label: 'Design opportunity',
          tone: 'accent',
          text: 'Create an experience that maintains the functional depth of a school ERP while introducing the simplicity, familiarity and visual appeal of a modern mobile application.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/orison-reference.png',
              caption: 'Orison School ERP competitor reference study',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-04',
      navLabel: '04 Users',
      number: '04',
      title: 'Understanding the Users',
      blocks: [
        {
          type: 'paragraph',
          text: 'The application was designed around two primary user groups, each with different priorities and interaction requirements.',
        },
        { type: 'subheading', title: 'Parents' },
        {
          type: 'paragraph',
          text: "Parents primarily use the application to stay informed about their children's academic activities, school announcements and essential school-related responsibilities.",
        },
        {
          type: 'list',
          title: 'Their experience focuses on',
          items: [
            "Monitoring children's academic activities.",
            'Receiving school announcements and updates.',
            'Tracking assignments and attendance.',
            'Communicating with teachers.',
            'Managing fees and payments.',
            'Accessing information for multiple children.',
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/parent-overview.png',
              caption: 'Parent application overview mockups',
            },
          ],
        },
        {
          type: 'images',
          columns: 3,
          items: [
            {
              src: './case-studies/school-erp/parent-screen-1.png',
              caption: 'Parent mobile experience — screen exploration 01',
            },
            {
              src: './case-studies/school-erp/parent-screen-2.png',
              caption: 'Parent mobile experience — screen exploration 02',
            },
            {
              src: './case-studies/school-erp/parent-screen-3.png',
              caption: 'Parent mobile experience — screen exploration 03',
            },
          ],
        },
        { type: 'subheading', title: 'Teachers' },
        {
          type: 'paragraph',
          text: 'Teachers require an experience that supports their daily academic responsibilities and classroom management activities.',
        },
        {
          type: 'list',
          title: 'Their experience focuses on',
          items: [
            'Managing daily schedules.',
            'Recording student attendance.',
            'Accessing assigned classes.',
            'Managing assignments.',
            'Tracking tasks and responsibilities.',
            'Communicating with parents.',
          ],
        },
        {
          type: 'paragraph',
          text: 'Understanding these different priorities helped establish separate experiences within a consistent product identity.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/teacher-overview.png',
              caption: 'Teacher application overview mockups',
            },
          ],
        },
        {
          type: 'images',
          columns: 3,
          items: [
            {
              src: './case-studies/school-erp/teacher-screen-1.png',
              caption: 'Teacher mobile experience — screen exploration 01',
            },
            {
              src: './case-studies/school-erp/teacher-screen-2.png',
              caption: 'Teacher mobile experience — screen exploration 02',
            },
            {
              src: './case-studies/school-erp/teacher-screen-3.png',
              caption: 'Teacher mobile experience — screen exploration 03',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-05',
      navLabel: '05 Approach',
      number: '05',
      title: 'Design Approach',
      blocks: [
        {
          type: 'paragraph',
          text: 'The design process followed a client-driven and iterative approach, beginning with requirement discussions and progressing through reference exploration, interface design, interactive prototyping and client validation.',
        },
        {
          type: 'flow',
          label: 'Process Workflow',
          steps: [
            'Requirement Gathering',
            'Reference Study',
            'Experience Planning',
            'Visual Design',
            'Prototyping',
            'Client Validation',
          ],
        },
        {
          type: 'cards',
          columns: 2,
          items: [
            {
              title: 'Familiarity over complexity',
              description:
                'The design introduces familiar mobile interaction patterns to make the ERP experience more approachable.',
            },
            {
              title: 'Role-specific experiences',
              description:
                'The parent application focuses on information accessibility and engagement, while the teacher application prioritises daily activities and task management.',
            },
            {
              title: 'Visual engagement',
              description:
                'A contemporary visual language was introduced to create a pleasing experience without compromising usability or functional requirements.',
            },
            {
              title: 'Consistency',
              description:
                'Common interface components, navigation patterns and visual treatments establish a consistent experience across both applications.',
            },
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/design-process.png',
              caption: 'Design process diagram',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-06',
      navLabel: '06 Ecosystem',
      number: '06',
      title: 'Product Ecosystem',
      blocks: [
        {
          type: 'paragraph',
          text: 'The mobile application connects parents and teachers through shared academic information, school communication and essential services.',
        },
        {
          type: 'paragraph',
          text: 'Although both user groups interact with the same school ecosystem, their experiences are organised around their individual responsibilities.',
        },
        {
          type: 'cards',
          columns: 3,
          items: [
            {
              badge: 'PARENT APP',
              title: 'Parent application',
              description:
                'Information accessibility, academic monitoring, communication and school services.',
            },
            {
              badge: 'TEACHER APP',
              title: 'Teacher application',
              description:
                'Academic activities, classroom management, attendance and task completion.',
            },
            {
              badge: 'SHARED CORE',
              title: 'Shared ecosystem',
              description:
                'Student information, assignments, announcements, communication and notifications.',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-07',
      navLabel: '07 Architecture',
      number: '07',
      title: 'Information Architecture',
      blocks: [
        {
          type: 'paragraph',
          text: 'The information architecture was organised according to the functional requirements and priorities of each user group.',
        },
        {
          type: 'paragraph',
          text: 'Frequently accessed functionalities were given greater visibility, while additional services were organised into relevant sections.',
        },
        {
          type: 'cards',
          columns: 2,
          items: [
            {
              badge: '01',
              title: 'Parent application',
              description:
                'Home · Students · Assignments · Attendance · Chats · Payments · School services · Notifications',
            },
            {
              badge: '02',
              title: 'Teacher application',
              description:
                'Home · Classes · Attendance · Assignments · Schedule · Tasks · Chats · Notifications',
            },
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/information-architecture.png',
              caption: 'Information architecture diagrams for Parent and Teacher applications',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-08',
      navLabel: '08 Visual Design',
      number: '08',
      title: 'Visual Design Direction',
      blocks: [
        {
          type: 'paragraph',
          text: "The visual design was developed with the client's preference for a modern and aesthetically pleasing application in mind.",
        },
        {
          type: 'paragraph',
          text: 'The objective was to create an experience that felt welcoming and contemporary while maintaining the clarity and structure required for an educational management platform.',
        },
        {
          type: 'paragraph',
          text: 'The selected colour palette, typography, illustrations, iconography and component styles contribute to a distinctive visual identity across the parent and teacher applications.',
        },
        {
          type: 'list',
          title: 'Visual design principles',
          items: [
            'A welcoming and engaging appearance.',
            'Clear visual hierarchy.',
            'Balanced use of colour.',
            'Readable typography.',
            'Consistent component styling.',
            'Meaningful visual indicators.',
            'Familiar mobile interaction patterns.',
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/visual-design-system.png',
              caption: 'Typography, color tokens, and visual design overview',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-09',
      navLabel: '09 Parent App',
      number: '09',
      title: 'Parent Experience',
      blocks: [
        {
          type: 'paragraph',
          text: "Staying connected with every aspect of a child's school life. The parent application brings together academic information, school updates, communication and essential services within a single mobile experience. The design focuses on making information accessible, relevant and easy to understand.",
        },
        {
          type: 'cards',
          columns: 2,
          items: [
            {
              badge: 'HOME',
              title: 'A familiar, personalised experience',
              description:
                'Rather than relying entirely on a traditional module-based ERP dashboard, the parent home screen introduces a social-style experience. Personalised feeds, child-specific stories, announcements and important alerts allow parents to stay informed about school activities, while frequently accessed services remain available through quick navigation.',
            },
            {
              badge: 'ASSIGNMENTS',
              title: 'Making academic progress easier to understand',
              description:
                "The assignment experience provides parents with a structured overview of their children's academic responsibilities. Clear deadlines, submission statuses and visual progress indicators help parents understand assignment progress without navigating through complex academic records.",
            },
            {
              badge: 'CHATS',
              title: 'Bringing school communication into one place',
              description:
                'The chat experience provides a dedicated space for communication between parents and teachers, adopting familiar messaging patterns within the school ecosystem.',
            },
            {
              badge: 'PAYMENTS',
              title: 'Simplifying school-related financial activities',
              description:
                'The payment experience provides parents with access to fee information, payment breakdowns and essential financial services through a structured mobile experience.',
            },
          ],
        },
        {
          type: 'callout',
          label: 'Students — One application, multiple children',
          tone: 'note',
          text: "Parents with more than one child require access to different academic records, assignments and school activities. A contextual student-switching mechanism allows parents to move between their children's information without requiring separate accounts or repeated navigation. The selected student remains identifiable, helping maintain clarity while accessing child-specific information.",
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/parent-showcase-scene.png',
              caption: 'Parent application showcase',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-10',
      navLabel: '10 Teacher App',
      number: '10',
      title: 'Teacher Experience',
      blocks: [
        {
          type: 'paragraph',
          text: 'Supporting everyday academic responsibilities. The teacher application is designed around the daily activities of educators, with a greater emphasis on task completion, classroom management and academic responsibilities. While maintaining the same visual identity as the parent application, the teacher experience introduces a more task-oriented information hierarchy.',
        },
        {
          type: 'cards',
          columns: 2,
          items: [
            {
              badge: 'HOME',
              title: 'A clear overview of the day',
              description:
                'The teacher home screen provides a contextual overview of daily schedules, pending tasks and relevant academic information. Frequently performed activities are prioritised to help teachers access their responsibilities without unnecessary navigation.',
            },
            {
              badge: 'ATTENDANCE',
              title: 'Simplifying a repetitive daily activity',
              description:
                'The attendance experience is designed to support quick attendance marking and provide visibility into classroom attendance using visual summaries and contextual class selection.',
            },
            {
              badge: 'CLASSES',
              title: 'Managing multiple academic contexts',
              description:
                'Teachers may handle multiple classes and divisions throughout the day. The class management experience provides convenient access to assigned classes and their relevant academic information, allowing quick switching between classroom contexts.',
            },
            {
              badge: 'TASKS',
              title: 'Keeping responsibilities organised',
              description:
                'The task management experience brings assigned duties, pending activities and priorities into a centralised interface so teachers maintain visibility into daily academic and administrative activities.',
            },
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/school-erp/teacher-showcase-scene.png',
              caption: 'Teacher application showcase',
            },
          ],
        },
      ],
    },
    {
      id: 'erp-11',
      navLabel: '11–14 Validation & Reflection',
      number: '11–14',
      title: 'Prototyping, Client Validation & Reflection',
      blocks: [
        { type: 'subheading', title: '11. Interactive Prototyping' },
        {
          type: 'paragraph',
          text: 'Following the interface design phase, interactive prototypes were created to demonstrate the proposed mobile experience, allowing the client to experience navigation, interactions and key user flows beyond static screens.',
        },
        {
          type: 'list',
          title: 'Areas covered through prototyping',
          items: [
            'Parent and teacher navigation.',
            'Home screen interactions.',
            'Student switching.',
            'Academic module navigation.',
            'Attendance and class management.',
            'Communication and other essential services.',
          ],
        },
        { type: 'subheading', title: '12. Client Validation & Refinement' },
        {
          type: 'paragraph',
          text: 'The interactive prototype was presented to the client to review the proposed design and evaluate how well it aligned with their initial requirements and expectations—focusing on navigation, presentation of information, accessibility of key functionalities and overall look and feel.',
        },
        { type: 'subheading', title: '13. Final Design' },
        {
          type: 'paragraph',
          text: "The final design brings together the functional requirements of a school ERP and the visual familiarity of a contemporary mobile application, presenting relevant information and functionality tailored to each user's responsibilities while maintaining a consistent visual identity.",
        },
        { type: 'subheading', title: '14. Project Reflection' },
        {
          type: 'paragraph',
          text: 'The Habitat School ERP project provided an opportunity to explore how a traditionally functionality-driven enterprise product could be transformed into a more approachable and visually engaging mobile experience.',
        },
        {
          type: 'paragraph',
          text: 'One of the key considerations was balancing the extensive functionality of a school ERP with the simplicity expected from a modern mobile application. Designing for two different user groups also highlighted the importance of contextual information hierarchy.',
        },
        {
          type: 'callout',
          label: 'Habitat School ERP',
          tone: 'accent',
          text: 'Connecting school life through a simpler, more engaging digital experience.',
        },
      ],
    },
  ],
};

export const HASTENWAY_CASE_STUDY: CaseStudyDocument = {
  id: 'hastenway',
  caseNumber: 'CASE STUDY 03',
  eyebrow: 'Hastenway · Enterprise Logistics & Supply Chain',
  title: 'Transforming complex logistics operations into a connected digital experience',
  subtitle:
    'An end-to-end enterprise logistics management system designed to simplify freight quotations, shipment planning, container allocation, resource management, and delivery operations.',
  accentColor: '#2157A4',
  heroBgTint: '#173E8A',
  coverImage: {
    src: './case-studies/hastenway/cover.png',
    caption: 'Hastenway enterprise logistics management system overview',
  },
  metadata: [
    { label: 'Industry', value: 'Logistics, Transportation & Supply Chain' },
    { label: 'Client', value: 'Hastenway Shipping LLC' },
    { label: 'Role', value: 'UI/UX Designer' },
    { label: 'Project type', value: 'Enterprise product design' },
    { label: 'Primary users', value: 'Sales teams, operational staff and managers' },
    {
      label: 'Deliverables',
      value: 'Research, workflow mapping, wireframes, interactive prototypes and high-fidelity designs',
    },
  ],
  nextProject: { id: 'ticket-management', label: 'Next: Ticket Management' },
  sections: [
    {
      id: 'hw-01',
      navLabel: '01 Context',
      number: '01',
      title: 'Project Context',
      blocks: [
        { type: 'subheading', title: 'Understanding the business before designing the product' },
        {
          type: 'paragraph',
          text: 'Hastenway Shipping is an international freight forwarding and logistics service provider offering transportation, warehousing, customs clearance, and integrated logistics services.',
        },
        {
          type: 'paragraph',
          text: 'At the beginning of the project, the company relied on a traditional logistics management system supported by manual paperwork and Excel-based operational records. The existing system had a cluttered interface, while several operational activities required additional manual effort.',
        },
        {
          type: 'paragraph',
          text: 'The project aimed to rethink this experience by designing an end-to-end logistics management system that connects the journey from customer quotation to final delivery and empty-container return.',
        },
        {
          type: 'callout',
          label: 'The challenge',
          tone: 'accent',
          text: 'The challenge was not simply to modernize an outdated interface. It was to understand the underlying business processes, identify their complexities, and translate them into a structured digital experience without losing the operational flexibility required by the logistics team.',
        },
      ],
    },
    {
      id: 'hw-02',
      navLabel: '02 Discovery',
      number: '02',
      title: 'Research & Discovery',
      blocks: [
        { type: 'subheading', title: 'Entering an unfamiliar domain' },
        {
          type: 'paragraph',
          text: 'Logistics management was a domain that required considerable learning before meaningful design decisions could be made. Rather than immediately translating requirements into screens, I combined direct stakeholder discussions, existing document analysis, independent domain research, competitor exploration, and visual workflow mapping.',
        },
        { type: 'subheading', title: 'Stakeholder discussions' },
        {
          type: 'paragraph',
          text: 'The initial discovery involved online meetings with approximately four to five representatives from the client organization, including operational staff and managers, alongside internal management and sales stakeholders.',
        },
        {
          type: 'list',
          title: 'Key operational flows established in discovery',
          items: [
            'How customer shipment requests are received and quotations are prepared.',
            'How confirmed jobs are transferred to the operations team.',
            'How FCL and LCL shipments are managed and container occupancy is planned.',
            'How trailers, vehicles, and drivers are allocated.',
            'How shipments are tracked, delivered, and empty containers are returned.',
          ],
        },
        { type: 'subheading', title: 'Understanding existing operational tools & independent research' },
        {
          type: 'paragraph',
          text: 'The client shared their existing TRPT Excel sheet and an actual freight quotation document—revealing shipment details, job references, customer information, vehicle assignments, transporters, container details, CBM dimensions, job statuses, and operational costs.',
        },
        {
          type: 'list',
          title: 'Independent domain concepts studied',
          items: [
            'Freight forwarding, shipment management, Full Container Load (FCL) vs. Less than Container Load (LCL).',
            'Cargo dimensions, volume, CBM calculations, and freight quotation cost components.',
            'Container occupancy allocation, trailers, vehicles, port operations, warehouse movements, and empty-container return.',
          ],
        },
      ],
    },
    {
      id: 'hw-03',
      navLabel: '03 Ecosystem',
      number: '03',
      title: 'Understanding the Operational Ecosystem',
      blocks: [
        {
          type: 'paragraph',
          text: 'Logistics management could not be understood as a simple pickup-and-delivery process. Each shipment connects multiple stakeholders contributing at different stages of the journey.',
        },
        {
          type: 'cards',
          columns: 3,
          items: [
            {
              title: 'Customers',
              description: 'Initiate shipment requests and provide cargo and delivery requirements.',
            },
            {
              title: 'Sales team',
              description: 'Reviews customer requirements, prepares quotations, and coordinates job confirmation.',
            },
            {
              title: 'Operations team',
              description: 'Reviews confirmed jobs, plans container occupancy, and coordinates transportation resources.',
            },
            {
              title: 'Fleet & ops managers',
              description: 'Oversee resource allocation, transportation activities, and shipment progress.',
            },
            {
              title: 'Drivers & partners',
              description: 'Execute assigned transportation and delivery tasks.',
            },
            {
              title: 'Ports, warehouses & receivers',
              description: 'Physical touchpoints involved in movement, storage, handling, and final delivery.',
            },
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/hastenway/end-to-end-workflow.png',
              caption: 'End-to-end Hastenway shipment lifecycle workflow diagram',
            },
          ],
        },
      ],
    },
    {
      id: 'hw-04',
      navLabel: '04 Storytelling',
      number: '04',
      title: 'Storytelling as a Research Method',
      blocks: [
        {
          type: 'paragraph',
          text: 'One of the most valuable activities during the project was translating verbal explanations and research findings into visual stories and rough workflow sketches—mapping how FCL and LCL shipments move between customers, ports, warehouses, and receivers.',
        },
        {
          type: 'paragraph',
          text: 'By representing operational scenarios visually, we created a continuous feedback loop between research, stakeholder clarification, and design exploration before committing to detailed UI designs.',
        },
        {
          type: 'images',
          columns: 5,
          items: [
            { src: './case-studies/hastenway/sketch-1.jpg', caption: 'Workflow sketch 01' },
            { src: './case-studies/hastenway/sketch-2.jpg', caption: 'Workflow sketch 02' },
            { src: './case-studies/hastenway/sketch-3.jpg', caption: 'Workflow sketch 03' },
            { src: './case-studies/hastenway/sketch-4.jpg', caption: 'Workflow sketch 04' },
            { src: './case-studies/hastenway/sketch-5.jpg', caption: 'Workflow sketch 05' },
          ],
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/hastenway/sketch-wide.jpg',
              caption: 'Connected logistics scenario exploration whiteboard',
            },
          ],
        },
        {
          type: 'images',
          columns: 3,
          items: [
            { src: './case-studies/hastenway/sketch-row-1.jpg', caption: 'Route & container allocation sketch' },
            { src: './case-studies/hastenway/sketch-row-2.jpg', caption: 'Multi-stop delivery sequence sketch' },
            { src: './case-studies/hastenway/sketch-row-3.jpg', caption: 'Operational handoff exploration' },
          ],
        },
      ],
    },
    {
      id: 'hw-05',
      navLabel: '05 Challenges & Direction',
      number: '05–06',
      title: 'Core Challenges & Design Direction',
      blocks: [
        {
          type: 'cards',
          columns: 3,
          items: [
            {
              badge: 'CHALLENGE 01',
              title: 'A complex legacy experience',
              description:
                'Cluttered traditional interface created an opportunity to clarify information hierarchy, navigation, and workflows.',
            },
            {
              badge: 'CHALLENGE 02',
              title: 'Manual & Excel activities',
              description:
                'Reliance on paperwork and spreadsheets alongside the system needed structured digital continuity.',
            },
            {
              badge: 'CHALLENGE 03',
              title: 'Freight quotation complexity',
              description:
                'Cargo specs, CBM calculations, shipment types, and charge components required manual verification.',
            },
            {
              badge: 'CHALLENGE 04',
              title: 'Container occupancy planning',
              description:
                'Managing FCL and shared LCL shipments required careful tracking of cargo volume and remaining space.',
            },
            {
              badge: 'CHALLENGE 05',
              title: 'Resource allocation',
              description:
                'Connecting container planning with trailer, vehicle, and driver assignment without overwhelming users.',
            },
            {
              badge: 'CHALLENGE 06',
              title: 'End-to-end visibility',
              description:
                'Supporting varied movement scenarios while maintaining visibility into the full job lifecycle.',
            },
          ],
        },
        {
          type: 'callout',
          label: 'Problem statement',
          tone: 'accent',
          text: 'How might we transform a complex, partly manual logistics workflow into a connected digital experience that helps teams prepare quotations, plan shipments, manage container occupancy, allocate transportation resources, and monitor delivery operations?',
        },
        {
          type: 'list',
          title: 'Design objectives',
          items: [
            'Simplify operational complexity — break complex activities into understandable, manageable steps.',
            'Support informed decisions — present relevant shipment, container, and resource information at the point of decision.',
            'Connect operational stages — maintain continuity from quotation through job management, planning, transport, and delivery.',
            'Accommodate different shipment scenarios — handle FCL and LCL workflows cleanly without adding clutter.',
            'Improve information clarity — organize dense operational data around user tasks and priorities.',
          ],
        },
      ],
    },
    {
      id: 'hw-07',
      navLabel: '07 Iterations',
      number: '07',
      title: 'An Iterative Design Journey',
      blocks: [
        {
          type: 'paragraph',
          text: 'Research and design were not separate phases. As our domain understanding evolved, initial wireframes and low-fidelity prototypes surfaced new questions for stakeholders before progressing into high-fidelity designs.',
        },
        {
          type: 'flow',
          label: 'Continuous Discovery & Design Loop',
          steps: [
            'Research & Domain Learning',
            'Visual Storytelling',
            'Requirement Clarification',
            'Wireframing',
            'Low-Fidelity Prototyping',
            'Stakeholder Refinement',
          ],
        },
        {
          type: 'images',
          columns: 4,
          items: [
            { src: './case-studies/hastenway/wireframe-1.png', caption: 'Early wireframe iteration 01' },
            { src: './case-studies/hastenway/wireframe-3.png', caption: 'Early wireframe iteration 02' },
            { src: './case-studies/hastenway/wireframe-5.png', caption: 'Early wireframe iteration 03' },
            { src: './case-studies/hastenway/research-collanote.jpg', caption: 'CollaNote domain research notes' },
            { src: './case-studies/hastenway/wireframe-2.png', caption: 'Workflow refinement screen 04' },
            { src: './case-studies/hastenway/wireframe-4.png', caption: 'Workflow refinement screen 05' },
            { src: './case-studies/hastenway/wireframe-6.png', caption: 'Workflow refinement screen 06' },
          ],
        },
      ],
    },
    {
      id: 'hw-08',
      navLabel: '08 Stories & Prototype',
      number: '08',
      title: 'Key Problem-Solving Stories',
      blocks: [
        { type: 'subheading', title: 'Story 01 — Understanding freight quotations' },
        {
          type: 'paragraph',
          text: 'Reviewing an actual sales quotation clarified how package dimensions, CBM volume, shipment types, and multi-component freight charges connect. The design organized shipment specifications and calculations directly inside the workflow.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/hastenway/quotation-sales.png',
              caption: 'Actual freight quotation structure analyzed during discovery',
            },
          ],
        },
        { type: 'subheading', title: 'Story 02 — Simplifying container occupancy planning' },
        {
          type: 'paragraph',
          text: 'FCL containers serve a single shipper, whereas LCL shipments consolidate multiple customer cargos inside shared space. Bringing available containers and remaining capacity directly into the allocation workflow replaced off-system calculations.',
        },
        { type: 'subheading', title: 'Story 03 — Breaking down complex job allocation (3-Step Flow)' },
        {
          type: 'paragraph',
          text: 'Instead of crowding every operational choice onto one screen, we separated job allocation into three focused stages that preserve context while lowering cognitive load:',
        },
        {
          type: 'cards',
          columns: 3,
          items: [
            {
              badge: 'STEP 01',
              title: 'Basic details',
              description: 'Review shipment information, origin, destination, and core job requirements.',
            },
            {
              badge: 'STEP 02',
              title: 'Container allocation',
              description: 'Inspect available containers, remaining CBM capacity, and allocate cargo.',
            },
            {
              badge: 'STEP 03',
              title: 'Driver & transport allocation',
              description: 'Assign the appropriate trailer, vehicle, and driver to execute the job.',
            },
          ],
        },
        {
          type: 'prototype',
          title: 'Interactive Three-Step Job Allocation Prototype',
          description:
            'Live HTML prototype attached in the Notion case study demonstrating the three-step job creation & resource allocation flow.',
          src: './case-studies/hastenway/Three-Step-Prototype.html',
        },
        { type: 'subheading', title: 'Story 04 — Designing for different logistics journeys' },
        {
          type: 'paragraph',
          text: 'The system connects job management, container planning, transportation assignment, port/warehouse handoffs, GPS container tracking, and empty-container return into one continuous lifecycle.',
        },
        {
          type: 'images',
          columns: 1,
          items: [
            {
              src: './case-studies/hastenway/storytelling-visual-flow.jpg',
              caption: 'End-to-end visual storytelling route & job lifecycle map',
            },
          ],
        },
      ],
    },
    {
      id: 'hw-09',
      navLabel: '09–12 Outcome & Reflection',
      number: '09–12',
      title: 'High-Fidelity Scope, Refinement & Reflection',
      blocks: [
        {
          type: 'list',
          title: 'Overall high-fidelity product scope',
          items: [
            'Customer requests, freight quotations, and job management.',
            'FCL and LCL shipment planning with container occupancy and allocation.',
            'Trailer, vehicle, and driver assignment with transportation coordination.',
            'GPS-based container tracking and empty-container return.',
          ],
        },
        {
          type: 'paragraph',
          emphasisPrefix: 'Testing & Refinement:',
          text: 'Proposed workflows—especially the three-stage container and transport allocation flow—were reviewed iteratively with stakeholders to verify operational sequence and clarity before high-fidelity completion.',
        },
        {
          type: 'paragraph',
          emphasisPrefix: 'Final Direction:',
          text: 'The Hastenway Logistics Management System connects commercial quotation workflows, operational planning, resource allocation, and delivery tracking into a single structured enterprise platform.',
        },
        {
          type: 'callout',
          label: 'Reflection — Designing for complexity requires understanding before simplification',
          tone: 'muted',
          text: 'In complex enterprise projects, research does not end when wireframing begins. Visual storytelling, domain learning, stakeholder collaboration, and iterative prototyping became tools to uncover requirements, challenge assumptions, and connect people, processes, and technology.',
        },
      ],
    },
  ],
};
