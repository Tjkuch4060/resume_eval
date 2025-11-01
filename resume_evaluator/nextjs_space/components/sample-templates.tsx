
'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Eye, Copy, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';

const sampleResumes = [
  {
    id: 'sales-manager',
    title: 'Sales Manager',
    industry: 'Sales',
    level: 'Professional',
    description: 'Results-oriented template for sales leaders showcasing revenue growth and team management achievements.',
    content: `ROBERT MARTINEZ
Regional Sales Manager
📧 robert.martinez@email.com | 📱 (555) 789-1234 | 💼 LinkedIn: /in/robertmartinez | 📍 Dallas, TX

PROFESSIONAL SUMMARY
Dynamic Sales Manager with 8+ years of experience driving revenue growth and leading high-performing sales teams. Proven track record of exceeding annual quotas by 25%+ and consistently ranking as top performer in competitive B2B markets. Expertise in building strategic client relationships, coaching sales professionals, and implementing data-driven sales strategies that deliver results.

KEY ACHIEVEMENTS
• Exceeded annual sales targets by average of 32% for 5 consecutive years
• Grew regional revenue from $8M to $15M (87% increase) within 3 years
• Built and led team of 12 sales representatives achieving 95% quota attainment
• Secured largest enterprise deal in company history valued at $2.3M

CORE COMPETENCIES
• Sales Leadership & Strategy      • Account Management            • Revenue Growth
• Team Building & Training         • CRM & Sales Analytics         • Contract Negotiation
• Pipeline Management             • Client Relationship Building   • Forecasting & Planning
• Consultative Selling            • Market Expansion              • Performance Coaching

PROFESSIONAL EXPERIENCE

Regional Sales Manager | TechSolutions Enterprise | Dallas, TX | 2020 - Present
• Lead team of 12 sales representatives covering Southwest region with $15M annual revenue target
• Exceeded regional quota by 35% in 2023, generating $20.2M in new business and renewals
• Implemented structured sales methodology that improved win rate from 18% to 31%
• Developed and executed territory expansion strategy, penetrating 3 new industry verticals
• Reduced sales cycle time by 25% through improved qualification and discovery processes
• Conduct weekly coaching sessions and monthly performance reviews to drive team development
• Manage key enterprise accounts including Fortune 500 clients with contracts exceeding $500K
• Collaborate with marketing to optimize lead generation programs, improving MQL conversion by 40%

Senior Sales Executive | CloudFirst Software | Dallas, TX | 2017 - 2020
• Consistently ranked top 3 sales performer nationally, achieving 125%+ of quota annually
• Generated $3.5M+ in annual recurring revenue through new logo acquisition and account expansion
• Built strategic relationships with C-suite executives at mid-market and enterprise organizations
• Led complex sales cycles ranging from 3-9 months involving multiple stakeholders
• Partnered with solutions engineering team to deliver compelling product demonstrations and POCs
• Negotiated contracts up to $1.2M, ensuring favorable terms while maintaining healthy margins
• Mentored 3 junior sales representatives who advanced to senior positions

Account Executive | Growth Marketing Inc. | Dallas, TX | 2016 - 2017
• Exceeded quarterly sales targets by average of 20% selling B2B marketing automation software
• Managed pipeline of 150+ qualified opportunities using Salesforce CRM
• Conducted needs analysis and delivered tailored solution presentations to decision-makers
• Closed 45+ new accounts with average contract value of $85K
• Achieved fastest ramp to quota in company history (60 days vs. 90-day average)

Sales Development Representative | StartupBoost | Dallas, TX | 2015 - 2016
• Generated 200+ qualified sales opportunities through outbound prospecting and lead nurturing
• Maintained 40% connect rate and 15% meeting conversion rate through strategic outreach
• Collaborated closely with account executives to ensure smooth handoff and deal progression
• Consistently ranked #1 or #2 SDR on team of 8 representatives

EDUCATION
Bachelor of Business Administration - Marketing | University of Texas at Dallas | Dallas, TX | 2015
• Dean's List - 6 consecutive semesters
• President, Sales & Marketing Student Association
• Relevant Coursework: Strategic Selling, Sales Management, Business Development

CERTIFICATIONS & TRAINING
• Certified Sales Leadership Professional (CSLP) - Sales Management Association (2022)
• Salesforce Sales Cloud Consultant Certified (2023)
• Challenger Sale Methodology - Certified Trainer (2021)
• Miller Heiman Strategic Selling (2020)
• Sandler Sales Training - Complete Program (2019)

TECHNICAL SKILLS
CRM & Sales Tools: Salesforce, HubSpot, Outreach.io, LinkedIn Sales Navigator, Gong, ZoomInfo
Analytics: Tableau, Excel (Advanced), Power BI, Sales Performance Dashboards

AWARDS & RECOGNITION
• President's Club - TechSolutions Enterprise (2021, 2022, 2023)
• "Rookie of the Year" - CloudFirst Software (2017)
• "Top Revenue Producer" - Regional Award (2022)
• Sales Excellence Award - 150%+ Club (2019, 2020, 2023)`
  },
  {
    id: 'marketing-manager',
    title: 'Marketing Manager',
    industry: 'Marketing',
    level: 'Professional',
    description: 'Modern template for experienced marketing professionals with emphasis on achievements and metrics.',
    content: `SARAH JOHNSON
Digital Marketing Manager
📧 sarah.johnson@email.com | 📱 (555) 123-4567 | 🌐 LinkedIn: /in/sarahjohnson | 📍 New York, NY

PROFESSIONAL SUMMARY
Results-driven Digital Marketing Manager with 6+ years of experience developing and executing comprehensive marketing campaigns that drive brand awareness and revenue growth. Proven track record of increasing website traffic by 150% and lead generation by 200% through strategic SEO, social media, and content marketing initiatives.

CORE COMPETENCIES
• Digital Campaign Management    • SEO/SEM Optimization        • Marketing Analytics
• Content Strategy               • Social Media Marketing      • Email Marketing
• Lead Generation               • Brand Management            • Project Management
• Google Analytics & Ads        • HubSpot & Salesforce       • A/B Testing

PROFESSIONAL EXPERIENCE

Digital Marketing Manager | TechStart Solutions | New York, NY | 2021 - Present
• Increased organic website traffic by 150% through comprehensive SEO strategy and content optimization
• Managed $500K annual digital advertising budget across Google Ads, Facebook, and LinkedIn platforms
• Developed and executed email marketing campaigns with 25% open rates and 8% CTR (industry avg: 20%/3%)
• Led cross-functional team of 5 marketing specialists to deliver integrated campaigns on time and under budget
• Implemented marketing automation workflows that reduced lead qualification time by 40%

Marketing Specialist | Creative Media Group | New York, NY | 2019 - 2021
• Created and managed social media content strategy across 6 platforms, growing follower base by 300%
• Executed influencer partnership campaigns that generated 50% increase in brand mentions
• Analyzed campaign performance metrics and provided actionable insights to optimize ROI
• Collaborated with design team to produce marketing collateral for product launches

Junior Marketing Coordinator | StartUp Inc. | New York, NY | 2018 - 2019
• Assisted in planning and executing trade show participation, resulting in 150 qualified leads per event
• Managed company blog content calendar and increased monthly page views by 75%
• Conducted market research and competitive analysis to support strategic decision-making

EDUCATION
Bachelor of Science in Marketing | New York University | New York, NY | 2018
• Magna Cum Laude, GPA: 3.7/4.0
• Relevant Coursework: Consumer Behavior, Digital Marketing, Marketing Analytics

CERTIFICATIONS
• Google Analytics Certified (2023)
• Google Ads Certified (2023)
• HubSpot Content Marketing Certified (2022)
• Facebook Blueprint Certified (2022)

ACHIEVEMENTS
• "Marketing Professional of the Year" - Digital Marketing Awards 2023
• Increased company revenue by 35% through strategic marketing initiatives
• Featured speaker at "Digital Marketing Trends" conference 2023`
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    industry: 'Technology',
    level: 'Professional',
    description: 'Clean, technical resume template perfect for software developers and engineers.',
    content: `ALEX CHEN
Senior Software Engineer
📧 alex.chen@email.com | 📱 (555) 987-6543 | 💻 GitHub: /alexchen | 🌐 Portfolio: alexchen.dev | 📍 San Francisco, CA

TECHNICAL SUMMARY
Full-stack software engineer with 7+ years of experience building scalable web applications and microservices. Specialized in React, Node.js, and cloud architecture. Led development teams in delivering mission-critical applications serving 1M+ users with 99.9% uptime.

TECHNICAL SKILLS
Languages:        JavaScript, TypeScript, Python, Java, Go, SQL
Frontend:         React, Vue.js, HTML5, CSS3, Tailwind CSS, Redux
Backend:          Node.js, Express.js, Django, Spring Boot, REST APIs, GraphQL
Databases:        PostgreSQL, MongoDB, Redis, Elasticsearch
Cloud & DevOps:   AWS (EC2, S3, Lambda, RDS), Docker, Kubernetes, Jenkins, Git
Testing:          Jest, Cypress, Mocha, PyTest, Unit/Integration Testing

PROFESSIONAL EXPERIENCE

Senior Software Engineer | CloudTech Solutions | San Francisco, CA | 2021 - Present
• Architected and developed microservices-based e-commerce platform handling 50K+ daily transactions
• Improved application performance by 60% through code optimization and caching strategies
• Led team of 4 developers in migrating legacy monolith to microservices architecture
• Implemented CI/CD pipeline using Jenkins and Docker, reducing deployment time by 80%
• Mentored junior developers and conducted code reviews ensuring high code quality standards

Software Engineer II | InnovateSoft | San Francisco, CA | 2019 - 2021
• Developed responsive web applications using React and Node.js serving 500K+ monthly active users
• Built RESTful APIs and integrated with third-party services including Stripe, Twilio, and SendGrid
• Optimized database queries and implemented caching, reducing average response time by 45%
• Collaborated with UX/UI designers to implement pixel-perfect, user-friendly interfaces
• Participated in agile development process with 2-week sprints and regular retrospectives

Software Engineer | TechStartup Inc. | San Francisco, CA | 2017 - 2019
• Contributed to full-stack development of SaaS platform using React, Express.js, and PostgreSQL
• Implemented automated testing suite achieving 85% code coverage and reducing bugs by 40%
• Developed real-time chat functionality using Socket.io for customer support system
• Created data visualization dashboards using D3.js and Chart.js for business analytics

PROJECTS

Personal Finance Tracker | GitHub: /alexchen/finance-tracker
• Full-stack web application built with React, Node.js, and PostgreSQL
• Features include expense tracking, budgeting, and financial goal setting
• Implemented secure authentication with JWT and bcrypt encryption
• Deployed on AWS with automatic scaling and load balancing

Open Source Contributor | Various Projects
• Contributed to popular open-source libraries including React Router and Express.js
• Fixed bugs and added features for projects with 10K+ GitHub stars
• Actively participate in code reviews and community discussions

EDUCATION
Master of Science in Computer Science | Stanford University | Stanford, CA | 2017
Bachelor of Science in Computer Science | UC Berkeley | Berkeley, CA | 2015
• Relevant Coursework: Data Structures, Algorithms, Database Systems, Software Engineering

CERTIFICATIONS & ACHIEVEMENTS
• AWS Certified Solutions Architect - Associate (2023)
• Winner of "Best Technical Implementation" - HackFest 2022
• Speaker at JavaScript Conference 2023: "Building Scalable React Applications"
• Top 5% contributor on Stack Overflow with 15K+ reputation points`
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    industry: 'Business',
    level: 'Entry Level',
    description: 'Professional template for business analysts focusing on analytical skills and business impact.',
    content: `MICHAEL TORRES
Business Analyst
📧 michael.torres@email.com | 📱 (555) 234-5678 | 💼 LinkedIn: /in/michaeltorres | 📍 Chicago, IL

PROFESSIONAL SUMMARY
Detail-oriented Business Analyst with 3+ years of experience in process improvement, data analysis, and stakeholder management. Proven ability to translate business requirements into technical solutions, resulting in 20% operational efficiency improvements and $500K annual cost savings.

CORE COMPETENCIES
• Business Process Analysis       • Requirements Gathering        • Data Analysis & Visualization
• Stakeholder Management         • Process Improvement           • Project Coordination
• SQL & Database Querying        • Financial Modeling            • Risk Assessment
• Agile/Scrum Methodologies     • Documentation & Reporting     • Change Management

TECHNICAL SKILLS
Analysis Tools:    Excel (Advanced), SQL, Tableau, Power BI, Visio
Project Management: JIRA, Trello, MS Project, Asana
Documentation:     Confluence, SharePoint, MS Office Suite
Methodologies:     Agile, Scrum, Waterfall, Lean Six Sigma (Yellow Belt)

PROFESSIONAL EXPERIENCE

Business Analyst | DataDriven Corp | Chicago, IL | 2022 - Present
• Analyzed business processes and identified optimization opportunities, resulting in 25% efficiency improvement
• Collaborated with cross-functional teams to gather requirements for 3 major system implementations
• Created comprehensive documentation including process flows, user stories, and technical specifications
• Developed interactive dashboards using Tableau, providing real-time insights to executive leadership
• Led UAT sessions with end-users, ensuring 100% requirement satisfaction before go-live

Junior Business Analyst | Solutions Inc. | Chicago, IL | 2021 - 2022
• Supported senior analysts in requirements gathering and process documentation for ERP implementation
• Conducted data analysis using SQL and Excel to identify trends and anomalies in business metrics
• Facilitated stakeholder meetings and workshops to define project scope and objectives
• Created training materials and conducted end-user training sessions for new system rollouts
• Maintained project timelines and status reports, ensuring stakeholder alignment throughout project lifecycle

Business Operations Intern | TechCorp | Chicago, IL | Summer 2021
• Assisted in analyzing customer satisfaction survey data for 10,000+ respondents
• Created PowerPoint presentations for executive review, highlighting key findings and recommendations
• Supported process improvement initiatives that reduced customer service response time by 30%
• Participated in cross-functional project teams to implement new quality assurance procedures

PROJECTS & ACHIEVEMENTS

Customer Journey Mapping Initiative
• Led comprehensive analysis of customer touchpoints across 5 different channels
• Identified 12 friction points and recommended solutions that improved customer satisfaction by 18%
• Collaborated with UX team to redesign key customer interaction processes

Inventory Management System Optimization
• Analyzed inventory data for 2,500+ SKUs to identify slow-moving and obsolete stock
• Recommended inventory reduction strategies that freed up $200K in working capital
• Developed automated reporting dashboard for ongoing inventory monitoring

EDUCATION
Bachelor of Science in Business Administration | University of Illinois Chicago | Chicago, IL | 2021
• Concentration: Information Systems and Analytics
• Magna Cum Laude, GPA: 3.8/4.0
• Relevant Coursework: Business Process Management, Database Systems, Statistics, Financial Analysis

CERTIFICATIONS
• Certified Business Analysis Professional (CBAP) - In Progress
• Lean Six Sigma Yellow Belt (2023)
• Tableau Desktop Specialist (2022)
• Agile Analysis Certification (2022)

AWARDS & RECOGNITION
• Employee of the Month - DataDriven Corp (March 2023)
• Dean's List - University of Illinois Chicago (2019-2021)
• Business Plan Competition Winner - UIC Entrepreneurship Program (2020)`
  },
  {
    id: 'project-manager',
    title: 'Project Manager',
    industry: 'Management',
    level: 'Executive',
    description: 'Executive-level template for senior project managers and program directors.',
    content: `JENNIFER WILLIAMS
Senior Project Manager | PMP Certified
📧 jennifer.williams@email.com | 📱 (555) 345-6789 | 💼 LinkedIn: /in/jenniferwilliams | 📍 Austin, TX

EXECUTIVE SUMMARY
Strategic Project Management executive with 12+ years of experience leading complex, multi-million dollar initiatives across technology, healthcare, and financial services. Proven track record of delivering projects on time and under budget while managing cross-functional teams of up to 50 members. Expertise in digital transformation, process optimization, and organizational change management.

CORE COMPETENCIES
• Strategic Project Planning        • Change Management             • Risk Mitigation
• Stakeholder Engagement          • Budget Management ($50M+)     • Team Leadership
• Agile & Waterfall Methodologies • Vendor Management            • Process Improvement
• Digital Transformation          • Quality Assurance            • Contract Negotiation
• Executive Reporting            • Resource Optimization         • Crisis Management

PROFESSIONAL EXPERIENCE

Senior Project Manager | GlobalTech Enterprises | Austin, TX | 2019 - Present
• Lead portfolio of 8 concurrent projects valued at $35M, consistently delivering within scope, time, and budget
• Spearheaded digital transformation initiative affecting 2,000+ employees across 15 global offices
• Reduced project delivery time by 30% through implementation of agile methodologies and automation tools
• Managed relationships with C-suite executives and external stakeholders including Fortune 500 clients
• Developed and mentored team of 12 junior project managers, with 90% promotion rate within 2 years
• Implemented PMO best practices and governance frameworks, improving project success rate from 70% to 95%

Project Manager | InnovateHealth Solutions | Austin, TX | 2016 - 2019
• Managed healthcare software implementation projects for hospitals and medical centers ($5-15M each)
• Led cross-functional teams of developers, business analysts, and healthcare professionals
• Ensured 100% compliance with HIPAA and healthcare industry regulations across all projects
• Negotiated contracts with vendors and managed external consultants, saving organization $2M annually
• Implemented risk management framework that reduced project delays by 45%
• Delivered EHR system integration serving 500,000+ patients with zero downtime

Senior Project Coordinator | FinanceFirst Bank | Austin, TX | 2013 - 2016
• Coordinated regulatory compliance projects ensuring adherence to federal banking regulations
• Managed budget allocation and resource planning for technology infrastructure upgrades ($20M program)
• Facilitated stakeholder communication across 5 business units and IT department
• Led disaster recovery planning and business continuity initiatives
• Achieved 99.9% system uptime during critical system migrations

Project Coordinator | StartupAccelerator | Austin, TX | 2012 - 2013
• Supported project management for early-stage technology companies in accelerator program
• Coordinated due diligence processes for $50M+ in startup investments
• Managed logistics for investor events and pitch competitions with 200+ attendees
• Developed project tracking systems and reporting templates adopted across entire organization

EDUCATION
Master of Business Administration (MBA) | University of Texas at Austin | Austin, TX | 2012
• Concentration: Operations Management and Strategy
• Capstone: Digital Transformation Strategy for Healthcare Organizations

Bachelor of Science in Industrial Engineering | Texas A&M University | College Station, TX | 2010
• Cum Laude, GPA: 3.6/4.0
• Senior Project: Process Optimization for Manufacturing Supply Chain

CERTIFICATIONS & PROFESSIONAL DEVELOPMENT
• Project Management Professional (PMP) - PMI (2014, Renewed 2023)
• Certified ScrumMaster (CSM) - Scrum Alliance (2018)
• Change Management Practitioner - Prosci (2020)
• Lean Six Sigma Black Belt (2019)
• AWS Cloud Practitioner (2022)

AWARDS & RECOGNITION
• PMI Austin Chapter "Project Manager of the Year" (2022)
• GlobalTech "Excellence in Leadership" Award (2021, 2023)
• Speaker at PMI Global Conference: "Leading Digital Transformation Projects" (2023)
• Featured in PM Network Magazine: "Women Leaders in Project Management" (2022)

PROFESSIONAL AFFILIATIONS
• Project Management Institute (PMI) - Austin Chapter Board Member (2020-Present)
• Women in Technology Leadership Council - Advisory Board Member
• Agile Alliance - Active Member and Local Meetup Organizer`
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    industry: 'Technology',
    level: 'Professional',
    description: 'Technical template for data scientists highlighting machine learning, analytics, and business impact.',
    content: `AMANDA PATEL
Senior Data Scientist
📧 amanda.patel@email.com | 📱 (555) 456-7890 | 💻 GitHub: /amandapatel | 🌐 Portfolio: amandapatel.ai | 📍 Seattle, WA

PROFESSIONAL SUMMARY
Data Scientist with 6+ years of experience building predictive models and machine learning solutions that drive business outcomes. Specialized in natural language processing, computer vision, and recommendation systems. Track record of delivering projects that generated $10M+ in incremental revenue and 40% operational cost reductions through data-driven insights.

TECHNICAL SKILLS
Languages:          Python, R, SQL, Java, Scala
ML/AI Frameworks:   TensorFlow, PyTorch, Scikit-learn, Keras, XGBoost, LightGBM
Big Data:           Spark, Hadoop, Hive, Kafka, Airflow
Cloud Platforms:    AWS (SageMaker, EMR, Redshift), Google Cloud Platform (BigQuery, Vertex AI)
Databases:          PostgreSQL, MongoDB, Redis, Elasticsearch
Visualization:      Tableau, PowerBI, Matplotlib, Seaborn, Plotly
MLOps:              Docker, Kubernetes, MLflow, DVC, CI/CD pipelines

PROFESSIONAL EXPERIENCE

Senior Data Scientist | DataTech Solutions | Seattle, WA | 2021 - Present
• Developed customer churn prediction model with 89% accuracy, enabling proactive retention campaigns that reduced churn by 23%
• Built recommendation engine processing 50M+ user interactions daily, increasing user engagement by 35% and revenue by $8M annually
• Led NLP project to automate customer support ticket categorization, reducing manual effort by 60% and improving response time by 45%
• Designed and deployed real-time fraud detection system using ensemble methods, preventing $3M+ in fraudulent transactions
• Mentored team of 3 junior data scientists and conducted weekly technical workshops on advanced ML techniques
• Collaborated with engineering teams to productionize models using Docker, Kubernetes, and AWS SageMaker

Data Scientist | Innovative Analytics Corp | Seattle, WA | 2019 - 2021
• Created time series forecasting models for inventory optimization, reducing stockout incidents by 40% and excess inventory by 25%
• Developed computer vision model for quality control in manufacturing, achieving 94% defect detection accuracy
• Performed A/B testing and statistical analysis on product features, informing roadmap decisions affecting 2M+ users
• Built ETL pipelines using Apache Spark to process 100TB+ of data for model training and feature engineering
• Implemented MLOps best practices including model versioning, monitoring, and automated retraining pipelines
• Presented insights to C-suite executives through compelling data visualizations and storytelling

Machine Learning Engineer | TechStartup Inc. | Seattle, WA | 2018 - 2019
• Developed sentiment analysis model for social media monitoring with 85% F1 score using BERT and transformer architectures
• Built automated feature engineering pipeline that reduced model development time by 50%
• Optimized model inference latency from 500ms to 50ms through quantization and model compression techniques
• Created dashboards for monitoring model performance in production using Grafana and Prometheus
• Participated in company-wide data science hackathons, winning 1st place for innovative customer segmentation approach

RESEARCH & PUBLICATIONS

"Deep Learning Approaches for Customer Behavior Prediction" | Conference on Machine Learning Applications | 2023
• Presented novel ensemble approach combining LSTM and attention mechanisms for sequential pattern recognition

"Scalable Real-Time Recommendation Systems" | Journal of Data Science | 2022
• Co-authored paper on hybrid collaborative filtering techniques for large-scale production systems

PROJECTS

Open Source Contributions
• Contributor to scikit-learn: Implemented new clustering algorithm adopted in version 1.2
• Created popular Python library for automated feature engineering with 2,500+ GitHub stars
• Active participant in Kaggle competitions: Ranked in top 1% with 2 gold medals and 5 silver medals

Personal Projects
• Developed COVID-19 prediction dashboard using public health data, cited in 3 academic papers
• Built stock market sentiment analyzer using Twitter data and financial news with 72% directional accuracy

EDUCATION
Master of Science in Data Science | University of Washington | Seattle, WA | 2018
• Thesis: "Deep Reinforcement Learning for Personalized Recommendations"
• GPA: 3.9/4.0

Bachelor of Science in Computer Science & Statistics | UC Berkeley | Berkeley, CA | 2016
• Honors Program, Dean's List all semesters
• Relevant Coursework: Machine Learning, Statistical Inference, Algorithms, Database Systems

CERTIFICATIONS
• AWS Certified Machine Learning - Specialty (2023)
• Google Cloud Professional Data Engineer (2022)
• TensorFlow Developer Certificate (2021)
• Deep Learning Specialization - Coursera (Andrew Ng, 2020)

AWARDS & ACHIEVEMENTS
• "Data Scientist of the Year" - Seattle Tech Awards 2023
• Winner: Company-wide ML Innovation Challenge (2022)
• Top 1% Kaggle Competitor - 2 Gold, 5 Silver medals
• Featured in "Women in AI" podcast series (2023)`
  },
  {
    id: 'registered-nurse',
    title: 'Registered Nurse',
    industry: 'Healthcare',
    level: 'Professional',
    description: 'Professional nursing template emphasizing patient care, clinical skills, and certifications.',
    content: `MARIA RODRIGUEZ, RN, BSN
Registered Nurse - Critical Care
📧 maria.rodriguez@email.com | 📱 (555) 678-9012 | 📍 Boston, MA

PROFESSIONAL SUMMARY
Compassionate and dedicated Registered Nurse with 5+ years of critical care experience in high-acuity ICU settings. Proven ability to provide exceptional patient-centered care while maintaining composure in fast-paced, stressful environments. Strong clinical assessment skills with expertise in hemodynamic monitoring, ventilator management, and emergency response.

LICENSES & CERTIFICATIONS
• Registered Nurse (RN) - Massachusetts Board of Registration in Nursing (Active)
• Basic Life Support (BLS) - American Heart Association (Expires: 2025)
• Advanced Cardiovascular Life Support (ACLS) - American Heart Association (Expires: 2025)
• Pediatric Advanced Life Support (PALS) - American Heart Association (Expires: 2024)
• Critical Care Registered Nurse (CCRN) - AACN Certification Corporation (2022)
• Trauma Nursing Core Course (TNCC) - Emergency Nurses Association (2023)

CLINICAL EXPERTISE
Patient Care:        Comprehensive assessments, care planning, patient education, discharge planning
Critical Care:       Hemodynamic monitoring, ventilator management, titration of vasoactive medications
Emergency Response:  Rapid response team, code blue participation, trauma resuscitation
Equipment:          Central lines, arterial lines, chest tubes, feeding tubes, wound vacs
Documentation:      Epic, Cerner, Meditech EMR systems
Specialty Areas:    Cardiac care, respiratory management, post-surgical care, neurological assessment

PROFESSIONAL EXPERIENCE

Critical Care RN | Massachusetts General Hospital | Boston, MA | 2021 - Present
Medical/Surgical/Cardiac ICU - 24-bed unit
• Provide comprehensive nursing care to critically ill patients with complex medical and surgical conditions
• Monitor and interpret hemodynamic parameters including arterial lines, Swan-Ganz catheters, and CVP readings
• Manage patients on mechanical ventilation, including weaning protocols and non-invasive ventilation
• Administer and titrate critical drips including vasopressors, sedatives, and insulin infusions
• Collaborate with multidisciplinary team including physicians, respiratory therapists, and physical therapists
• Serve as charge nurse, managing patient assignments and unit operations for 12-hour shifts
• Precept and mentor new graduate nurses and nursing students during clinical rotations
• Maintain 1:2 or 1:1 nurse-to-patient ratios depending on patient acuity
• Consistently receive excellent patient satisfaction scores and peer recognition for quality care

Staff RN | Boston Medical Center | Boston, MA | 2019 - 2021
Emergency Department - Level I Trauma Center
• Triaged and assessed patients presenting with wide range of emergent and non-emergent conditions
• Provided emergency care for trauma patients, cardiac events, strokes, and respiratory distress
• Performed rapid assessments and initiated life-saving interventions in time-sensitive situations
• Administered medications, IV therapy, blood products, and emergency treatments per protocols
• Operated advanced medical equipment including cardiac monitors, defibrillators, and infusion pumps
• Participated in trauma team activations and mass casualty incident drills
• Communicated effectively with patients, families, and healthcare team in high-stress environments
• Documented patient care accurately and comprehensively in electronic health record (Cerner)

New Graduate Nurse Resident | Beth Israel Deaconess Medical Center | Boston, MA | 2018 - 2019
Medical-Surgical Unit - 32-bed unit
• Completed comprehensive 12-month nurse residency program with focus on evidence-based practice
• Provided direct patient care to diverse patient population with various medical conditions
• Developed time management and prioritization skills managing 5-6 patient assignments
• Performed medication administration, wound care, IV therapy, and catheter care
• Participated in interdisciplinary rounds and care coordination meetings
• Achieved competency in all unit-specific skills including telemetry monitoring and diabetes management
• Received "Excellence in Nursing" recognition for outstanding performance during residency

EDUCATION

Bachelor of Science in Nursing (BSN) | Northeastern University | Boston, MA | 2018
• Summa Cum Laude, GPA: 3.9/4.0
• Sigma Theta Tau International Honor Society of Nursing
• Clinical rotations: Medical-Surgical, Pediatrics, Mental Health, Community Health, Critical Care

PROFESSIONAL DEVELOPMENT
• Critical Care Boot Camp - Advanced Critical Care Training (2021)
• End-of-Life Care and Palliative Medicine Workshop (2022)
• ECMO Fundamentals Training (2023)
• Sepsis Recognition and Management Course (2023)
• Annual competencies in phlebotomy, medication administration, and patient safety

PROFESSIONAL AFFILIATIONS
• American Association of Critical-Care Nurses (AACN) - Active Member
• Emergency Nurses Association (ENA) - Active Member
• Massachusetts Nurses Association - Member

AWARDS & RECOGNITION
• DAISY Award Nominee - Extraordinary Nurse Recognition (2023)
• Employee of the Quarter - Massachusetts General Hospital (Q2 2022)
• Clinical Excellence Award - New Graduate Nurse Residency (2019)

VOLUNTEER EXPERIENCE
• Free Medical Clinic, Boston - Volunteer RN (Monthly)
• American Red Cross Blood Drives - Volunteer (Quarterly)
• Nursing Career Day Speaker - Local High Schools (Annual)`
  },
  {
    id: 'financial-analyst',
    title: 'Financial Analyst',
    industry: 'Finance',
    level: 'Professional',
    description: 'Detailed template for financial professionals highlighting analytical skills and business acumen.',
    content: `DAVID KIM, CFA Level II Candidate
Senior Financial Analyst
📧 david.kim@email.com | 📱 (555) 890-1234 | 💼 LinkedIn: /in/davidkim-cfa | 📍 Chicago, IL

PROFESSIONAL SUMMARY
Results-driven Senior Financial Analyst with 6+ years of experience in financial planning, analysis, and strategic decision support. Expertise in financial modeling, forecasting, and variance analysis. Proven track record of identifying cost-saving opportunities totaling $5M+ and supporting executive decision-making through insightful financial analysis and reporting.

CORE COMPETENCIES
• Financial Modeling & Forecasting    • Budgeting & Planning          • Variance Analysis
• Strategic Planning                  • Investment Analysis           • M&A Due Diligence
• Financial Reporting                 • Cost Reduction Strategies     • Business Intelligence
• Data Analytics & Visualization      • Process Improvement           • Stakeholder Communication

TECHNICAL SKILLS
Financial Software:  SAP, Oracle Financials, Hyperion, Adaptive Insights, BlackLine
Analysis Tools:      Excel (Advanced - VBA, Power Query, Pivot Tables), SQL, Python, R
Visualization:       Tableau, Power BI, Excel Dashboards
Bloomberg Terminal:  Equity analysis, fixed income, portfolio analytics

PROFESSIONAL EXPERIENCE

Senior Financial Analyst | GlobalCorp Industries | Chicago, IL | 2021 - Present
• Lead financial planning and analysis for $500M business unit supporting strategic decision-making
• Developed comprehensive 3-statement financial models for M&A opportunities valued at $100M+
• Conduct monthly variance analysis and provide actionable insights to senior leadership
• Built automated financial reporting dashboards reducing monthly close cycle by 5 days
• Identified and implemented cost optimization initiatives resulting in $3.2M annual savings
• Partner with operations team to improve margins from 15% to 19% through pricing strategy analysis
• Prepare board presentations and investment committee materials for capital allocation decisions
• Manage annual budgeting process for multiple departments totaling $75M in operating expenses
• Mentor team of 2 junior analysts, providing guidance on financial modeling and analysis techniques

Financial Analyst | Investment Advisors Inc. | Chicago, IL | 2019 - 2021
• Performed detailed financial analysis and modeling for private equity investment opportunities
• Conducted industry research and competitive analysis for portfolio companies across various sectors
• Built LBO models and assessed investment returns using DCF, comparable company, and precedent transaction analyses
• Supported due diligence processes including financial statement analysis and quality of earnings reviews
• Monitored portfolio company performance through quarterly reporting and management meetings
• Prepared investment memos and presentations for investment committee review
• Collaborated with portfolio company management to develop strategic plans and financial projections
• Maintained financial models for 12 portfolio companies with combined enterprise value of $800M

Corporate Finance Analyst | Manufacturing Solutions LLC | Chicago, IL | 2018 - 2019
• Supported monthly financial close process and prepared management reporting packages
• Analyzed revenue trends, cost structures, and profitability by product line and customer segment
• Developed rolling 12-month cash flow forecasts and monitored working capital metrics
• Assisted in annual budget preparation and quarterly forecast updates
• Created ad-hoc financial analyses to support business case development for new initiatives
• Implemented process improvements that reduced financial reporting time by 25%
• Collaborated with accounting team to ensure accuracy of financial statements and internal controls

Financial Planning Intern | TechVentures Corp | Chicago, IL | Summer 2017
• Assisted with financial modeling and analysis for technology startup investments
• Conducted market research and prepared industry reports for venture capital team
• Supported portfolio company financial planning and performance tracking
• Participated in investment committee meetings and due diligence discussions

EDUCATION

Master of Business Administration (MBA) - Finance Concentration | Northwestern University - Kellogg School of Management | Evanston, IL | 2018
• Dean's List - Both Years
• Finance Club - VP of Corporate Finance
• Case Competition Winner - Investment Banking Track

Bachelor of Science in Finance | University of Illinois at Urbana-Champaign | Urbana, IL | 2016
• Summa Cum Laude, GPA: 3.9/4.0
• Beta Gamma Sigma Honor Society
• Relevant Coursework: Corporate Finance, Investment Analysis, Financial Modeling, Derivatives

CERTIFICATIONS & PROFESSIONAL DEVELOPMENT
• CFA Level II Candidate - CFA Institute (Exam scheduled June 2024)
• Financial Modeling & Valuation Analyst (FMVA) - CFI (2022)
• Bloomberg Market Concepts (BMC) Certified (2023)
• Advanced Excel & VBA Programming - Completed (2021)
• Python for Finance - Coursera Specialization (2023)

ACHIEVEMENTS & PROJECTS
• Led financial analysis for strategic acquisition that added $50M in annual revenue
• Developed automated monthly reporting system adopted company-wide, saving 100+ hours per month
• Identified pricing optimization opportunity that increased gross margin by 4 percentage points
• Created financial planning tool used by 5 business units for budgeting and forecasting

PROFESSIONAL AFFILIATIONS
• CFA Institute - Member (Candidate)
• Financial Executives International (FEI) - Chicago Chapter Member
• CFA Society Chicago - Associate Member

ADDITIONAL INFORMATION
Languages: English (Native), Korean (Fluent), Spanish (Conversational)
Interests: Financial markets analysis, quantitative investing strategies, economic policy`
  },
  {
    id: 'hr-manager',
    title: 'Human Resources Manager',
    industry: 'Human Resources',
    level: 'Professional',
    description: 'Comprehensive HR template showcasing talent management, employee relations, and organizational development.',
    content: `LISA THOMPSON, PHR
Human Resources Manager
📧 lisa.thompson@email.com | 📱 (555) 321-0987 | 💼 LinkedIn: /in/lisathompson-hr | 📍 Denver, CO

PROFESSIONAL SUMMARY
Strategic Human Resources Manager with 8+ years of progressive HR experience supporting organizations through growth, change, and talent development. Expertise in full-cycle recruiting, employee relations, performance management, and HR compliance. Proven track record of reducing turnover by 35%, improving employee engagement scores by 40%, and building high-performing teams aligned with business objectives.

CORE COMPETENCIES
• Talent Acquisition & Recruitment    • Employee Relations              • Performance Management
• Organizational Development          • HR Policy & Compliance          • Compensation & Benefits
• Learning & Development             • Change Management               • HR Analytics & Metrics
• HRIS Systems                       • Onboarding & Retention          • Conflict Resolution
• Diversity, Equity & Inclusion      • Leadership Development          • Workforce Planning

PROFESSIONAL EXPERIENCE

Human Resources Manager | TechGrowth Solutions | Denver, CO | 2020 - Present
• Lead all HR functions for 250+ employee technology company experiencing rapid growth
• Reduced time-to-hire from 60 days to 35 days by streamlining recruitment process and implementing ATS
• Decreased voluntary turnover from 28% to 18% through enhanced retention programs and stay interviews
• Manage full-cycle recruiting, hiring 80+ employees annually across technical and non-technical roles
• Oversee annual performance review process and implemented continuous feedback culture using 15Five
• Partner with leadership team on organizational design, succession planning, and workforce strategy
• Administer compensation program including annual merit increases, promotions, and equity grants
• Lead employee engagement initiatives resulting in 40% improvement in annual survey scores
• Ensure compliance with federal, state, and local employment laws (FMLA, ADA, FLSA, etc.)
• Manage benefits administration for comprehensive package including health, dental, 401(k), and wellness programs
• Conduct workplace investigations and resolve employee relations issues with professionalism and confidentiality

Senior HR Generalist | RetailCorp America | Denver, CO | 2017 - 2020
• Supported 400+ employees across 10 retail locations providing comprehensive HR generalist services
• Partnered with hiring managers to recruit and onboard 100+ employees annually
• Developed and delivered training programs on topics including harassment prevention, diversity, and management skills
• Administered leave of absence programs (FMLA, disability, workers' compensation) ensuring legal compliance
• Managed employee relations issues including performance concerns, policy violations, and disciplinary actions
• Coordinated annual benefits open enrollment and served as primary point of contact for benefits questions
• Maintained HRIS system (Workday) ensuring data accuracy and generating HR metrics for leadership
• Led initiative to update employee handbook and HR policies aligning with current best practices and legal requirements
• Reduced employee relations issues by 30% through proactive communication and manager coaching

HR Coordinator | HealthCare Partners | Denver, CO | 2016 - 2017
• Coordinated recruitment activities including job postings, resume screening, and interview scheduling
• Processed new hire paperwork and conducted orientation sessions for 15-20 new employees monthly
• Maintained employee records ensuring compliance with record retention requirements
• Assisted with benefits enrollment and responded to routine employee benefits inquiries
• Supported HR Manager with various projects including engagement surveys and policy updates
• Administered background checks, drug screenings, and employment verifications

HR Assistant | Professional Services Group | Denver, CO | 2015 - 2016
• Provided administrative support to HR department for 150-person professional services firm
• Maintained filing systems and ensured confidentiality of sensitive employee information
• Processed employment verifications, unemployment claims, and garnishment orders
• Assisted with event planning for company meetings, training sessions, and employee appreciation events
• Supported recruitment efforts with job postings, candidate tracking, and interview coordination

EDUCATION

Bachelor of Science in Human Resource Management | University of Colorado Denver | Denver, CO | 2015
• Magna Cum Laude, GPA: 3.8/4.0
• SHRM Student Chapter - President (2014-2015)
• Relevant Coursework: Employment Law, Compensation & Benefits, Training & Development, Labor Relations

CERTIFICATIONS
• Professional in Human Resources (PHR) - HR Certification Institute (2018, Recertified 2023)
• SHRM Certified Professional (SHRM-CP) - Society for Human Resource Management (2019)
• Diversity, Equity & Inclusion Certificate - Cornell University (2022)
• HR Analytics Certificate - AIHR Academy (2021)

TECHNICAL SKILLS
HRIS Systems:         Workday, ADP, BambooHR, Greenhouse, JazzHR
Collaboration Tools:  Slack, Microsoft Teams, Zoom, Monday.com
Productivity:         Microsoft Office Suite (Advanced Excel), Google Workspace
Background Screening: Sterling, Checkr, HireRight

PROFESSIONAL DEVELOPMENT
• Conflict Resolution and Mediation Training (2023)
• Advanced Employment Law for HR Professionals (2022)
• Strategic HR Leadership Program - Cornell ILR (2021)
• Interviewing and Selection Best Practices Workshop (2020)

ACHIEVEMENTS
• Implemented employee referral program generating 40% of new hires and saving $150K in recruiting costs
• Led wellness initiative that improved employee participation by 60% and reduced healthcare costs by 12%
• Designed and launched mentorship program connecting 50+ mentor/mentee pairs
• Created HR dashboard providing real-time metrics on turnover, time-to-hire, and engagement scores

PROFESSIONAL AFFILIATIONS
• Society for Human Resource Management (SHRM) - National and Denver Chapter Member
• HR Certification Institute - Member
• Denver HR Leadership Forum - Active Participant

VOLUNTEER EXPERIENCE
• SHRM Foundation - Volunteer HR consultant for small nonprofits
• Junior Achievement - Career Day speaker on HR careers
• Local Community College - Guest lecturer for HR Management courses`
  }
];

export function SampleTemplates() {
  const [selectedTemplate, setSelectedTemplate] = useState<typeof sampleResumes[0] | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleViewTemplate = (template: typeof sampleResumes[0]) => {
    setSelectedTemplate(template);
    setIsDialogOpen(true);
  };

  const handleCopyToClipboard = () => {
    if (selectedTemplate) {
      navigator?.clipboard?.writeText(selectedTemplate.content);
      toast({
        title: "Copied to Clipboard!",
        description: "Template content has been copied. You can now paste it into the evaluator.",
      });
    }
  };

  const getLevelColor = (level: string) => {
    const colors = {
      'Entry Level': 'bg-green-100 text-green-800',
      'Professional': 'bg-blue-100 text-blue-800',
      'Executive': 'bg-purple-100 text-purple-800'
    };
    return colors[level as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
        {sampleResumes?.map((template, index) => (
          <motion.div
            key={template?.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300 h-full">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-xl mb-2">{template?.title}</CardTitle>
                    <div className="flex space-x-2 mb-3">
                      <Badge variant="secondary">{template?.industry}</Badge>
                      <Badge className={getLevelColor(template?.level)}>
                        {template?.level}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-6 line-clamp-3">{template?.description}</p>
                
                <div className="flex space-x-3">
                  <Button 
                    onClick={() => handleViewTemplate(template)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    View Template
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Template Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>{selectedTemplate?.title} Template</span>
              <div className="flex space-x-2">
                <Badge variant="secondary">{selectedTemplate?.industry}</Badge>
                <Badge className={getLevelColor(selectedTemplate?.level ?? '')}>
                  {selectedTemplate?.level}
                </Badge>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-gray-600">{selectedTemplate?.description}</p>
            
            <div className="flex space-x-3">
              <Button onClick={handleCopyToClipboard} className="bg-green-600 hover:bg-green-700">
                <Copy className="w-4 h-4 mr-2" />
                Copy Template
              </Button>
            </div>
            
            <ScrollArea className="h-96 w-full border rounded-md">
              <div className="p-4 font-mono text-sm whitespace-pre-line bg-gray-50">
                {selectedTemplate?.content}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
