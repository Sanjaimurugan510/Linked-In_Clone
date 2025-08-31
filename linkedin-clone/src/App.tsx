import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Label } from "@/components/ui/label";
import { 
  Search, 
  Home, 
  Users, 
  Briefcase, 
  MessageSquare, 
  Bell, 
  User,
  Plus,
  ThumbsUp,
  MessageCircle,
  Share2,
  Send,
  MoreHorizontal,
  Building2,
  MapPin,
  Calendar,
  Eye,
  TrendingUp,
  BookmarkPlus,
  X,
  Minimize2,
  Phone,
  Video,
  Smile,
  Paperclip,
  Circle,
  ArrowRight,
  CheckCircle,
  Globe,
  Users2,
  Zap
} from "lucide-react";

type Post = {
  id: string;
  author: {
    name: string;
    title: string;
    avatar: string;
    company: string;
  };
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  shares: number;
  image?: string;
};

type Contact = {
  id: string;
  name: string;
  title: string;
  avatar: string;
  isOnline: boolean;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount?: number;
};

type ConnectedProfile = {
  id: string;
  name: string;
  title: string;
  company: string;
  location: string;
  avatar: string;
  isOnline: boolean;
  mutualConnections: number;
  connectionDate: string;
  skills: string[];
  summary: string;
};

type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  isRead: boolean;
};

type ChatConversation = {
  contactId: string;
  messages: Message[];
};

type NavigationPage = 'feed' | 'profile' | 'connections' | 'jobs' | 'messaging' | 'notifications';

type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract' | 'Remote';
  salary?: string;
  postedDate: Date;
  applicants: number;
  description: string;
  requirements: string[];
  benefits: string[];
  isPromoted: boolean;
  isViewed: boolean;
  companyLogo: string;
  tags: string[];
};

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Python Developer Internship',
    company: 'RG',
    location: 'India (Remote)',
    type: 'Internship',
    salary: '₹15,000 - ₹25,000/month',
    postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
    applicants: 143,
    description: 'Join our development team as a Python Developer Intern. You\'ll work on real projects involving web development, data analysis, and automation. This is a great opportunity to learn and grow your programming skills in a supportive environment.',
    requirements: ['Python programming basics', 'Understanding of web frameworks', 'Git version control', 'Problem-solving skills', 'Eagerness to learn'],
    benefits: ['Mentorship program', 'Flexible remote work', 'Learning stipend', 'Certificate upon completion', 'Potential full-time offer'],
    isPromoted: true,
    isViewed: true,
    companyLogo: '',
    tags: ['Remote', 'Internship']
  },
  {
    id: '2',
    title: 'Front-End Developer Internship',
    company: 'RG',
    location: 'India (Remote)',
    type: 'Internship',
    salary: '₹12,000 - ₹20,000/month',
    postedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
    applicants: 89,
    description: 'We are looking for a passionate Front-End Developer Intern to join our UI/UX team. You will work on creating beautiful and responsive web interfaces using modern technologies.',
    requirements: ['HTML, CSS, JavaScript', 'React.js knowledge preferred', 'Responsive design principles', 'Basic understanding of UI/UX', 'Portfolio of projects'],
    benefits: ['Remote flexibility', 'Modern tech stack', 'Team collaboration', 'Skill development', 'Industry exposure'],
    isPromoted: true,
    isViewed: false,
    companyLogo: '',
    tags: ['Remote', 'Internship']
  },
  {
    id: '3',
    title: 'Web Development Intern',
    company: 'EB Softco',
    location: 'Bengaluru, Karnataka, India (On-site)',
    type: 'Internship',
    salary: '₹10,000 - ₹18,000/month',
    postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    applicants: 76,
    description: 'Join our dynamic team as a Web Development Intern. You will work on full-stack development projects and gain hands-on experience with both frontend and backend technologies.',
    requirements: ['Basic web development skills', 'Knowledge of JavaScript', 'Understanding of databases', 'Willingness to learn new technologies', 'Good communication skills'],
    benefits: ['On-site learning experience', 'Mentorship from senior developers', 'Real project exposure', 'Networking opportunities', 'Potential job offer'],
    isPromoted: true,
    isViewed: false,
    companyLogo: '',
    tags: ['On-site', 'Internship']
  },
  {
    id: '4',
    title: 'Senior Full-Stack Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA (Remote)',
    type: 'Full-time',
    salary: '$120k - $180k',
    postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    applicants: 87,
    description: 'We are looking for a Senior Full-Stack Developer to join our growing engineering team. You will work on cutting-edge technologies and help build scalable web applications that serve millions of users.',
    requirements: ['5+ years React experience', 'Node.js expertise', 'AWS knowledge', 'TypeScript proficiency'],
    benefits: ['Health insurance', 'Remote work options', '401k matching', 'Professional development budget'],
    isPromoted: false,
    isViewed: false,
    companyLogo: '',
    tags: ['Remote', 'Full-time']
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: 'CloudScale',
    location: 'Seattle, WA (Hybrid)',
    type: 'Full-time',
    salary: '$130k - $170k',
    postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    applicants: 34,
    description: 'Join our infrastructure team to build and maintain scalable cloud solutions. You\'ll work with cutting-edge DevOps tools and practices.',
    requirements: ['AWS/GCP expertise', 'Docker/Kubernetes', 'CI/CD pipelines', 'Infrastructure as Code'],
    benefits: ['Stock options', 'Hybrid work', 'Conference budget', 'Health & wellness'],
    isPromoted: false,
    isViewed: false,
    companyLogo: '',
    tags: ['Hybrid', 'Full-time']
  },
  {
    id: '6',
    title: 'UX Designer',
    company: 'Design Studio Pro',
    location: 'Los Angeles, CA (Part-time)',
    type: 'Part-time',
    salary: '$60 - $80/hour',
    postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    applicants: 91,
    description: 'We\'re seeking a talented UX Designer to create intuitive and engaging user experiences. Perfect for someone looking for flexible part-time work.',
    requirements: ['3+ years UX experience', 'Figma proficiency', 'User research skills', 'Portfolio required'],
    benefits: ['Flexible schedule', 'Creative freedom', 'Portfolio projects', 'Networking opportunities'],
    isPromoted: false,
    isViewed: true,
    companyLogo: '',
    tags: ['Part-time', 'Hybrid']
  }
];

type NotificationType = 'like' | 'comment' | 'connection_request' | 'connection_accepted' | 'profile_view' | 'mention' | 'share';

type Notification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  avatar: string;
  actorName: string;
  actorTitle?: string;
  postId?: string;
  profileId?: string;
  actionUrl?: string;
};

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    title: 'Post liked',
    message: 'Sarah Johnson liked your post about React development',
    timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
    isRead: false,
    avatar: '',
    actorName: 'Sarah Johnson',
    actorTitle: 'Senior Software Engineer',
    postId: '1'
  },
  {
    id: '2',
    type: 'comment',
    title: 'New comment',
    message: 'Michael Chen commented on your post: "Great insights on API design!"',
    timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    isRead: false,
    avatar: '',
    actorName: 'Michael Chen',
    actorTitle: 'Product Manager',
    postId: '1'
  },
  {
    id: '3',
    type: 'connection_request',
    title: 'Connection request',
    message: 'Emily Rodriguez wants to connect with you',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    isRead: false,
    avatar: '',
    actorName: 'Emily Rodriguez',
    actorTitle: 'UX Designer at Design Studio',
    profileId: '3'
  },
  {
    id: '4',
    type: 'profile_view',
    title: 'Profile view',
    message: 'Alex Thompson viewed your profile',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    isRead: true,
    avatar: '',
    actorName: 'Alex Thompson',
    actorTitle: 'DevOps Engineer',
    profileId: '4'
  },
  {
    id: '5',
    type: 'connection_accepted',
    title: 'Connection accepted',
    message: 'Lisa Wang accepted your connection request',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    isRead: true,
    avatar: '',
    actorName: 'Lisa Wang',
    actorTitle: 'Data Scientist',
    profileId: '5'
  },
  {
    id: '6',
    type: 'like',
    title: 'Post liked',
    message: 'David Kim and 3 others liked your post',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    isRead: true,
    avatar: '',
    actorName: 'David Kim',
    actorTitle: 'Frontend Developer',
    postId: '2'
  },
  {
    id: '7',
    type: 'mention',
    title: 'You were mentioned',
    message: 'Jessica Martinez mentioned you in a post',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    isRead: true,
    avatar: '',
    actorName: 'Jessica Martinez',
    actorTitle: 'Marketing Director',
    postId: '3'
  },
  {
    id: '8',
    type: 'share',
    title: 'Post shared',
    message: 'Robert Singh shared your post with their network',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    isRead: true,
    avatar: '',
    actorName: 'Robert Singh',
    actorTitle: 'CTO',
    postId: '1'
  },
  {
    id: '9',
    type: 'profile_view',
    title: 'Profile view',
    message: 'Amanda Foster and 2 others viewed your profile',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
    isRead: true,
    avatar: '',
    actorName: 'Amanda Foster',
    actorTitle: 'HR Director',
    profileId: '9'
  },
  {
    id: '10',
    type: 'connection_request',
    title: 'Connection request',
    message: 'James Wilson wants to connect with you',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
    isRead: true,
    avatar: '',
    actorName: 'James Wilson',
    actorTitle: 'Sales Manager',
    profileId: '10'
  }
];

const mockConnectedProfiles: ConnectedProfile[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Senior Software Engineer',
    company: 'Tech Corp',
    location: 'San Francisco, CA',
    avatar: '',
    isOnline: true,
    mutualConnections: 12,
    connectionDate: '2 weeks ago',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
    summary: 'Passionate full-stack developer with 8+ years of experience building scalable web applications. Love working with modern JavaScript frameworks and cloud technologies.'
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Product Manager',
    company: 'StartupAI',
    location: 'New York, NY',
    avatar: '',
    isOnline: false,
    mutualConnections: 23,
    connectionDate: '1 month ago',
    skills: ['Product Strategy', 'User Research', 'Agile', 'Data Analysis'],
    summary: 'Product leader focused on AI-powered solutions. Previously launched 3 successful products with over 1M users. Currently working on the future of conversational AI.'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    title: 'UX Designer',
    company: 'Design Studio',
    location: 'Austin, TX',
    avatar: '',
    isOnline: true,
    mutualConnections: 8,
    connectionDate: '3 days ago',
    skills: ['UI/UX Design', 'Figma', 'User Research', 'Prototyping'],
    summary: 'Creative UX designer passionate about creating intuitive and accessible digital experiences. Specialized in design systems and user-centered design methodologies.'
  },
  {
    id: '4',
    name: 'Alex Thompson',
    title: 'DevOps Engineer',
    company: 'CloudTech',
    location: 'Seattle, WA',
    avatar: '',
    isOnline: true,
    mutualConnections: 15,
    connectionDate: '5 days ago',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Terraform'],
    summary: 'DevOps engineer with expertise in cloud infrastructure and automation. Built deployment pipelines serving millions of users. Passionate about infrastructure as code.'
  },
  {
    id: '5',
    name: 'Lisa Wang',
    title: 'Data Scientist',
    company: 'Analytics Pro',
    location: 'Boston, MA',
    avatar: '',
    isOnline: false,
    mutualConnections: 19,
    connectionDate: '2 weeks ago',
    skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'R'],
    summary: 'Data scientist specializing in machine learning and predictive analytics. PhD in Computer Science. Published 15+ papers on ML algorithms and their applications.'
  },
  {
    id: '6',
    name: 'David Kim',
    title: 'Frontend Developer',
    company: 'WebFlow Inc',
    location: 'Los Angeles, CA',
    avatar: '',
    isOnline: true,
    mutualConnections: 7,
    connectionDate: '1 week ago',
    skills: ['Vue.js', 'CSS', 'JavaScript', 'Webpack', 'SASS'],
    summary: 'Frontend developer passionate about creating beautiful and performant web interfaces. Love working with modern CSS and JavaScript frameworks to build amazing user experiences.'
  },
  {
    id: '7',
    name: 'Jessica Martinez',
    title: 'Marketing Director',
    company: 'Growth Labs',
    location: 'Miami, FL',
    avatar: '',
    isOnline: true,
    mutualConnections: 31,
    connectionDate: '1 month ago',
    skills: ['Digital Marketing', 'SEO', 'Content Strategy', 'Analytics', 'Social Media'],
    summary: 'Strategic marketing leader with 10+ years of experience driving growth for B2B and B2C companies. Expert in digital marketing, brand development, and customer acquisition strategies.'
  },
  {
    id: '8',
    name: 'Robert Singh',
    title: 'CTO',
    company: 'InnovateX',
    location: 'San Jose, CA',
    avatar: '',
    isOnline: false,
    mutualConnections: 45,
    connectionDate: '3 weeks ago',
    skills: ['Leadership', 'System Architecture', 'Blockchain', 'AI/ML', 'Strategic Planning'],
    summary: 'Technology executive with 15+ years of experience leading engineering teams and building scalable systems. Currently focused on emerging technologies and digital transformation initiatives.'
  },
  {
    id: '9',
    name: 'Amanda Foster',
    title: 'HR Director',
    company: 'People First',
    location: 'Chicago, IL',
    avatar: '',
    isOnline: true,
    mutualConnections: 28,
    connectionDate: '4 days ago',
    skills: ['Talent Acquisition', 'Employee Relations', 'Performance Management', 'Leadership Development', 'Culture Building'],
    summary: 'People-focused HR leader passionate about creating inclusive workplaces and developing talent. Specialized in building high-performing teams and implementing progressive HR practices.'
  },
  {
    id: '10',
    name: 'James Wilson',
    title: 'Sales Manager',
    company: 'SalesForce Pro',
    location: 'Denver, CO',
    avatar: '',
    isOnline: false,
    mutualConnections: 22,
    connectionDate: '1 week ago',
    skills: ['Sales Strategy', 'CRM', 'Lead Generation', 'Negotiation', 'Team Management'],
    summary: 'Results-driven sales professional with proven track record of exceeding targets. Expert in B2B sales, relationship building, and developing high-performing sales teams.'
  },
  {
    id: '11',
    name: 'Maria Gonzalez',
    title: 'Finance Manager',
    company: 'FinTech Solutions',
    location: 'Phoenix, AZ',
    avatar: '',
    isOnline: true,
    mutualConnections: 16,
    connectionDate: '2 days ago',
    skills: ['Financial Analysis', 'Budget Planning', 'Risk Management', 'Excel', 'SQL'],
    summary: 'Finance professional with expertise in financial planning, analysis, and risk management. CPA with 8+ years of experience in fintech and technology companies.'
  },
  {
    id: '12',
    name: 'Kevin Brown',
    title: 'Cybersecurity Specialist',
    company: 'SecureNet',
    location: 'Washington, DC',
    avatar: '',
    isOnline: true,
    mutualConnections: 11,
    connectionDate: '6 days ago',
    skills: ['Network Security', 'Penetration Testing', 'Risk Assessment', 'Compliance', 'Incident Response'],
    summary: 'Cybersecurity expert focused on protecting organizations from digital threats. CISSP certified with experience in government and private sector security implementations.'
  },
  {
    id: '13',
    name: 'Rachel Adams',
    title: 'Business Analyst',
    company: 'Consulting Plus',
    location: 'Atlanta, GA',
    avatar: '',
    isOnline: false,
    mutualConnections: 18,
    connectionDate: '1 month ago',
    skills: ['Business Analysis', 'Process Improvement', 'Requirements Gathering', 'Stakeholder Management', 'Data Visualization'],
    summary: 'Business analyst with strong analytical skills and experience in process optimization. Specialized in bridging the gap between business needs and technical solutions.'
  },
  {
    id: '14',
    name: 'Tom Anderson',
    title: 'Mobile App Developer',
    company: 'AppCraft',
    location: 'Portland, OR',
    avatar: '',
    isOnline: true,
    mutualConnections: 9,
    connectionDate: '1 week ago',
    skills: ['Swift', 'Kotlin', 'React Native', 'iOS Development', 'Android Development'],
    summary: 'Mobile app developer passionate about creating intuitive and performant mobile experiences. Published 10+ apps with millions of downloads across iOS and Android platforms.'
  },
  {
    id: '15',
    name: 'Sophie Taylor',
    title: 'Content Marketing Specialist',
    company: 'Creative Agency',
    location: 'Nashville, TN',
    avatar: '',
    isOnline: true,
    mutualConnections: 14,
    connectionDate: '3 days ago',
    skills: ['Content Creation', 'Copywriting', 'SEO Writing', 'Social Media', 'Email Marketing'],
    summary: 'Creative content marketer with a passion for storytelling and brand building. Experienced in creating compelling content that drives engagement and converts audiences into customers.'
  }
];

const mockContacts: Contact[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    title: 'Senior Software Engineer',
    avatar: '',
    isOnline: true,
    lastMessage: 'Thanks for the feedback on the API design!',
    lastMessageTime: '2m',
    unreadCount: 2
  },
  {
    id: '2',
    name: 'Michael Chen',
    title: 'Product Manager',
    avatar: '',
    isOnline: true,
    lastMessage: 'The user research findings are really insightful',
    lastMessageTime: '1h'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    title: 'UX Designer',
    avatar: '',
    isOnline: false,
    lastMessage: 'Can we schedule a design review tomorrow?',
    lastMessageTime: '3h'
  },
  {
    id: '4',
    name: 'Alex Thompson',
    title: 'DevOps Engineer',
    avatar: '',
    isOnline: true,
    lastMessage: 'The deployment pipeline is ready for testing',
    lastMessageTime: '5h'
  },
  {
    id: '5',
    name: 'Lisa Wang',
    title: 'Data Scientist',
    avatar: '',
    isOnline: false,
    lastMessage: 'The ML model performance metrics look great!',
    lastMessageTime: '1d'
  },
  {
    id: '6',
    name: 'Jessica Martinez',
    title: 'Marketing Director',
    avatar: '',
    isOnline: true,
    lastMessage: 'Let\'s discuss the Q1 marketing strategy',
    lastMessageTime: '2h',
    unreadCount: 1
  },
  {
    id: '7',
    name: 'Robert Singh',
    title: 'CTO',
    avatar: '',
    isOnline: false,
    lastMessage: 'Great work on the system architecture proposal',
    lastMessageTime: '1d'
  },
  {
    id: '8',
    name: 'Amanda Foster',
    title: 'HR Director',
    avatar: '',
    isOnline: true,
    lastMessage: 'The team feedback session went really well',
    lastMessageTime: '4h'
  }
];

const mockPosts: Post[] = [
  {
    id: '1',
    author: {
      name: 'Sarah Johnson',
      title: 'Senior Software Engineer',
      avatar: '',
      company: 'Tech Corp'
    },
    content: 'Just shipped a major feature update! Working with an amazing team that never fails to deliver. Excited to see how our users respond to the new dashboard analytics.',
    timestamp: '2h',
    likes: 42,
    comments: 8,
    shares: 3,
    image: ''
  },
  {
    id: '2', 
    author: {
      name: 'Michael Chen',
      title: 'Product Manager',
      avatar: '',
      company: 'StartupAI'
    },
    content: 'Reflecting on Q4 goals and planning for 2024. The intersection of AI and user experience continues to fascinate me. What trends are you most excited about in the coming year?',
    timestamp: '4h',
    likes: 127,
    comments: 23,
    shares: 15
  },
  {
    id: '3',
    author: {
      name: 'Emily Rodriguez',
      title: 'UX Designer',
      avatar: '',
      company: 'Design Studio'
    },
    content: 'Just finished a user research session that completely changed my perspective on our checkout flow. Sometimes the best insights come from simply watching users interact with your product.',
    timestamp: '6h',
    likes: 89,
    comments: 12,
    shares: 7
  }
];

function Header({ onNavigationChange, currentPage }: { onNavigationChange: (page: NavigationPage) => void; currentPage: NavigationPage }) {
  const unreadNotifications = mockNotifications.filter(n => !n.isRead).length;
  const unreadMessages = mockContacts.filter(c => c.unreadCount && c.unreadCount > 0).reduce((sum, c) => sum + (c.unreadCount || 0), 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">in</span>
            </div>
            <span className="font-bold text-xl text-blue-600">LinkedIn</span>
          </div>
          
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input 
              placeholder="Search" 
              className="pl-10 bg-gray-50 border-0 focus:bg-white" 
            />
          </div>
        </div>

        <nav className="flex items-center gap-8">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`flex flex-col gap-1 h-auto py-2 ${currentPage === 'feed' ? 'text-blue-600' : ''}`}
            onClick={() => onNavigationChange('feed')}
          >
            <Home className="h-5 w-5" />
            <span className="text-xs">Home</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`flex flex-col gap-1 h-auto py-2 ${currentPage === 'connections' ? 'text-blue-600' : ''}`}
            onClick={() => onNavigationChange('connections')}
          >
            <Users className="h-5 w-5" />
            <span className="text-xs">My Network</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`flex flex-col gap-1 h-auto py-2 ${currentPage === 'jobs' ? 'text-blue-600' : ''}`}
            onClick={() => onNavigationChange('jobs')}
          >
            <Briefcase className="h-5 w-5" />
            <span className="text-xs">Jobs</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`flex flex-col gap-1 h-auto py-2 relative ${currentPage === 'messaging' ? 'text-blue-600' : ''}`}
            onClick={() => onNavigationChange('messaging')}
          >
            <MessageSquare className="h-5 w-5" />
            <span className="text-xs">Messaging</span>
            {unreadMessages > 0 && (
              <div className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">{unreadMessages}</span>
              </div>
            )}
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`flex flex-col gap-1 h-auto py-2 relative ${currentPage === 'notifications' ? 'text-blue-600' : ''}`}
            onClick={() => onNavigationChange('notifications')}
          >
            <Bell className="h-5 w-5" />
            <span className="text-xs">Notifications</span>
            {unreadNotifications > 0 && (
              <div className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">{unreadNotifications}</span>
              </div>
            )}
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={`flex flex-col gap-1 h-auto py-2 ${currentPage === 'profile' ? 'text-blue-600' : ''}`}
            onClick={() => onNavigationChange('profile')}
          >
            <User className="h-5 w-5" />
            <span className="text-xs">Profile</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}

function ProfilePage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-6">
      <div className="space-y-6">
        {/* Cover Photo and Profile Header */}
        <Card>
          <div className="relative">
            {/* Cover Photo */}
            <div className="h-48 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 rounded-t-lg"></div>
            
            {/* Profile Info */}
            <div className="relative px-6 pb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 -mt-16">
                <Avatar className="h-32 w-32 border-4 border-white bg-white">
                  <AvatarFallback className="bg-blue-600 text-white font-bold text-3xl">S</AvatarFallback>
                </Avatar>
                
                <div className="flex-1 sm:mt-16">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold text-gray-900">Sanjai</h1>
                      <p className="text-lg text-gray-600 mb-2">Full-Stack Developer at TechCorp</p>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <MapPin className="h-4 w-4" />
                        <span>San Francisco, CA</span>
                        <span>•</span>
                        <span className="text-blue-600 hover:underline cursor-pointer">{mockConnectedProfiles.length}+ connections</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Add profile section
                      </Button>
                      <Button variant="outline">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* About Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">About</h2>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed">
              Passionate full-stack developer with 8+ years of experience building scalable web applications. 
              Specialized in React, Node.js, and cloud technologies. Love solving complex problems and 
              mentoring junior developers. Currently working on exciting projects involving AI and machine learning 
              integration into modern web applications.
            </p>
          </CardContent>
        </Card>

        {/* Experience Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Experience</h2>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                <Building2 className="h-6 w-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Senior Full-Stack Developer</h3>
                <p className="text-gray-600">TechCorp • Full-time</p>
                <p className="text-sm text-gray-500 mb-2">Jan 2022 - Present • 2 yrs 11 mos</p>
                <p className="text-sm text-gray-500 mb-3">San Francisco, CA</p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Leading a team of 5 developers in building next-generation web applications. 
                  Implemented microservices architecture that improved system performance by 40%. 
                  Mentoring junior developers and establishing best practices for code quality and testing.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">AWS</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                </div>
              </div>
            </div>
            
            <Separator />
            
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
                <Building2 className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">Full-Stack Developer</h3>
                <p className="text-gray-600">StartupXYZ • Full-time</p>
                <p className="text-sm text-gray-500 mb-2">Mar 2019 - Dec 2021 • 2 yrs 10 mos</p>
                <p className="text-sm text-gray-500 mb-3">San Francisco, CA</p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Built and maintained web applications serving 100K+ users. Developed RESTful APIs 
                  and implemented responsive frontend designs. Collaborated with product and design teams 
                  to deliver features on time and within scope.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="secondary">JavaScript</Badge>
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">PostgreSQL</Badge>
                  <Badge variant="secondary">Docker</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Skills</h2>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">React</h3>
                  <span className="text-sm text-gray-500">Advanced</span>
                </div>
                <div className="text-sm text-gray-600 mb-2">5+ years experience</div>
                <p className="text-xs text-gray-500">25 endorsements</p>
              </div>
              
              <Separator />
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">Node.js</h3>
                  <span className="text-sm text-gray-500">Advanced</span>
                </div>
                <div className="text-sm text-gray-600 mb-2">4+ years experience</div>
                <p className="text-xs text-gray-500">18 endorsements</p>
              </div>
              
              <Separator />
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium">TypeScript</h3>
                  <span className="text-sm text-gray-500">Intermediate</span>
                </div>
                <div className="text-sm text-gray-600 mb-2">3+ years experience</div>
                <p className="text-xs text-gray-500">12 endorsements</p>
              </div>
              
              <div className="pt-3">
                {/* Programming Languages */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Programming Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">JavaScript</Badge>
                    <Badge variant="secondary">Python</Badge>
                    <Badge variant="secondary">TypeScript</Badge>
                    <Badge variant="secondary">Java</Badge>
                    <Badge variant="secondary">Go</Badge>
                    <Badge variant="secondary">C++</Badge>
                    <Badge variant="secondary">PHP</Badge>
                    <Badge variant="secondary">Rust</Badge>
                  </div>
                </div>

                {/* Databases */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Databases</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">PostgreSQL</Badge>
                    <Badge variant="outline">MongoDB</Badge>
                    <Badge variant="outline">MySQL</Badge>
                    <Badge variant="outline">Redis</Badge>
                    <Badge variant="outline">Elasticsearch</Badge>
                    <Badge variant="outline">DynamoDB</Badge>
                    <Badge variant="outline">Cassandra</Badge>
                    <Badge variant="outline">InfluxDB</Badge>
                  </div>
                </div>

                {/* Cloud Platforms */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Cloud Platforms</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="default">AWS</Badge>
                    <Badge variant="default">Google Cloud Platform</Badge>
                    <Badge variant="default">Microsoft Azure</Badge>
                    <Badge variant="default">DigitalOcean</Badge>
                    <Badge variant="default">Vercel</Badge>
                    <Badge variant="default">Heroku</Badge>
                    <Badge variant="default">Netlify</Badge>
                  </div>
                </div>

                {/* Frameworks & Libraries */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Frameworks & Libraries</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">React</Badge>
                    <Badge variant="secondary">Next.js</Badge>
                    <Badge variant="secondary">Vue.js</Badge>
                    <Badge variant="secondary">Angular</Badge>
                    <Badge variant="secondary">Express.js</Badge>
                    <Badge variant="secondary">FastAPI</Badge>
                    <Badge variant="secondary">Django</Badge>
                    <Badge variant="secondary">Flask</Badge>
                    <Badge variant="secondary">Spring Boot</Badge>
                    <Badge variant="secondary">GraphQL</Badge>
                    <Badge variant="secondary">Apollo</Badge>
                    <Badge variant="secondary">Prisma</Badge>
                  </div>
                </div>

                {/* DevOps & Tools */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">DevOps & Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Docker</Badge>
                    <Badge variant="outline">Kubernetes</Badge>
                    <Badge variant="outline">Jenkins</Badge>
                    <Badge variant="outline">GitHub Actions</Badge>
                    <Badge variant="outline">Terraform</Badge>
                    <Badge variant="outline">Ansible</Badge>
                    <Badge variant="outline">Nginx</Badge>
                    <Badge variant="outline">Apache Kafka</Badge>
                    <Badge variant="outline">RabbitMQ</Badge>
                    <Badge variant="outline">Prometheus</Badge>
                    <Badge variant="outline">Grafana</Badge>
                    <Badge variant="outline">ELK Stack</Badge>
                  </div>
                </div>

                {/* Development Tools */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Development Tools</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Git</Badge>
                    <Badge variant="secondary">GitHub</Badge>
                    <Badge variant="secondary">GitLab</Badge>
                    <Badge variant="secondary">Jira</Badge>
                    <Badge variant="secondary">Confluence</Badge>
                    <Badge variant="secondary">Figma</Badge>
                    <Badge variant="secondary">Postman</Badge>
                    <Badge variant="secondary">VS Code</Badge>
                    <Badge variant="secondary">IntelliJ IDEA</Badge>
                    <Badge variant="secondary">WebStorm</Badge>
                  </div>
                </div>

                {/* Testing & Quality Assurance */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Testing & Quality Assurance</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">Jest</Badge>
                    <Badge variant="outline">Cypress</Badge>
                    <Badge variant="outline">Selenium</Badge>
                    <Badge variant="outline">Playwright</Badge>
                    <Badge variant="outline">PyTest</Badge>
                    <Badge variant="outline">JUnit</Badge>
                    <Badge variant="outline">ESLint</Badge>
                    <Badge variant="outline">SonarQube</Badge>
                  </div>
                </div>

                {/* Methodologies & Practices */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Methodologies & Practices</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="default">Agile</Badge>
                    <Badge variant="default">Scrum</Badge>
                    <Badge variant="default">Kanban</Badge>
                    <Badge variant="default">TDD</Badge>
                    <Badge variant="default">Microservices</Badge>
                    <Badge variant="default">RESTful APIs</Badge>
                    <Badge variant="default">CI/CD</Badge>
                    <Badge variant="default">DevOps</Badge>
                    <Badge variant="default">Code Review</Badge>
                  </div>
                </div>

                {/* Machine Learning & AI */}
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Machine Learning & AI</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">TensorFlow</Badge>
                    <Badge variant="secondary">PyTorch</Badge>
                    <Badge variant="secondary">Scikit-learn</Badge>
                    <Badge variant="secondary">Pandas</Badge>
                    <Badge variant="secondary">NumPy</Badge>
                    <Badge variant="secondary">OpenAI API</Badge>
                    <Badge variant="secondary">Hugging Face</Badge>
                    <Badge variant="secondary">MLflow</Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Education Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Education</h2>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-indigo-100 rounded flex items-center justify-center flex-shrink-0">
                <Building2 className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">University of California, Berkeley</h3>
                <p className="text-gray-600">Bachelor of Science - Computer Science</p>
                <p className="text-sm text-gray-500">2015 - 2019</p>
                <p className="text-sm text-gray-700 mt-2">
                  Relevant coursework: Data Structures, Algorithms, Database Systems, 
                  Software Engineering, Computer Networks, Machine Learning
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Projects Section */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Projects</h2>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-blue-600 hover:underline cursor-pointer">E-Commerce Platform with AI Recommendations</h3>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mb-2">Jan 2024 - Present</p>
                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  Built a full-stack e-commerce platform with AI-powered product recommendations. 
                  Implemented machine learning algorithms to analyze user behavior and provide personalized 
                  shopping experiences. Achieved 35% increase in user engagement and 28% boost in sales conversion.
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">TensorFlow</Badge>
                  <Badge variant="secondary">AWS</Badge>
                  <Badge variant="secondary">MongoDB</Badge>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-blue-600 hover:underline cursor-pointer flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    Live Demo
                  </span>
                  <span className="text-gray-600 hover:underline cursor-pointer flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    GitHub
                  </span>
                </div>
              </div>
              
              <Separator />
              
              <div className="border-l-4 border-green-500 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-green-600 hover:underline cursor-pointer">Real-Time Chat Application</h3>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mb-2">Sep 2023 - Dec 2023</p>
                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  Developed a scalable real-time messaging application supporting 10,000+ concurrent users. 
                  Implemented WebSocket connections, message encryption, and multimedia file sharing. 
                  Built with microservices architecture and deployed using Docker containers.
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary">Socket.io</Badge>
                  <Badge variant="secondary">Express.js</Badge>
                  <Badge variant="secondary">Redis</Badge>
                  <Badge variant="secondary">PostgreSQL</Badge>
                  <Badge variant="secondary">Docker</Badge>
                  <Badge variant="secondary">Nginx</Badge>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-green-600 hover:underline cursor-pointer flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    Live Demo
                  </span>
                  <span className="text-gray-600 hover:underline cursor-pointer flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    GitHub
                  </span>
                </div>
              </div>
              
              <Separator />
              
              <div className="border-l-4 border-purple-500 pl-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-purple-600 hover:underline cursor-pointer">Data Analytics Dashboard</h3>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-sm text-gray-500 mb-2">Mar 2023 - Aug 2023</p>
                <p className="text-gray-700 text-sm leading-relaxed mb-3">
                  Created an interactive dashboard for business intelligence and data visualization. 
                  Integrated multiple data sources and implemented real-time analytics with custom charts and reports. 
                  Reduced manual reporting time by 80% and improved decision-making efficiency.
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">D3.js</Badge>
                  <Badge variant="secondary">Python</Badge>
                  <Badge variant="secondary">FastAPI</Badge>
                  <Badge variant="secondary">Elasticsearch</Badge>
                  <Badge variant="secondary">Apache Kafka</Badge>
                </div>
                <div className="flex gap-4 text-sm">
                  <span className="text-purple-600 hover:underline cursor-pointer flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    Live Demo
                  </span>
                  <span className="text-gray-600 hover:underline cursor-pointer flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    GitHub
                  </span>
                </div>
              </div>
            </div>
            
            <Button variant="outline" className="w-full">
              Show all projects
            </Button>
          </CardContent>
        </Card>

        {/* Certifications & Licenses */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Licenses & Certifications</h2>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-orange-100 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-orange-600 font-bold text-lg">AWS</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">AWS Certified Solutions Architect - Professional</h3>
                <p className="text-gray-600 text-sm">Amazon Web Services (AWS)</p>
                <p className="text-sm text-gray-500">Issued Feb 2024 • Expires Feb 2027</p>
                <p className="text-xs text-gray-500 mt-1">Credential ID: AWS-PSA-2024-0892</p>
              </div>
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
            
            <Separator />
            
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-sm">CERT</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Certified Kubernetes Administrator (CKA)</h3>
                <p className="text-gray-600 text-sm">Cloud Native Computing Foundation</p>
                <p className="text-sm text-gray-500">Issued Jan 2024 • Expires Jan 2027</p>
                <p className="text-xs text-gray-500 mt-1">Credential ID: CKA-2024-0156</p>
              </div>
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
            
            <Separator />
            
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 font-bold text-sm">SCRUM</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Professional Scrum Master I (PSM I)</h3>
                <p className="text-gray-600 text-sm">Scrum.org</p>
                <p className="text-sm text-gray-500">Issued Aug 2023 • No Expiration Date</p>
                <p className="text-xs text-gray-500 mt-1">Credential ID: PSM-I-2023-5542</p>
              </div>
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
            
            <Separator />
            
            <div className="flex gap-4">
              <div className="h-12 w-12 bg-red-100 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-red-600 font-bold text-sm">ML</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold">Machine Learning Engineering for Production (MLOps)</h3>
                <p className="text-gray-600 text-sm">DeepLearning.AI</p>
                <p className="text-sm text-gray-500">Issued May 2023 • No Expiration Date</p>
                <p className="text-xs text-gray-500 mt-1">Credential ID: MLOPS-2023-7890</p>
              </div>
              <Button variant="ghost" size="sm">
                <Eye className="h-4 w-4" />
              </Button>
            </div>
            
            <Button variant="outline" className="w-full">
              Show all certifications (8)
            </Button>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Recommendations</h2>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-blue-600 text-white">SJ</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-blue-600 hover:underline cursor-pointer">Sarah Johnson</h4>
                    <p className="text-sm text-gray-600">Senior Software Engineer at Google</p>
                    <p className="text-xs text-gray-500">Sarah worked with Sanjai at TechCorp</p>
                  </div>
                </div>
                <blockquote className="text-gray-700 text-sm leading-relaxed italic">
                  "Sanjai is an exceptional full-stack developer with incredible problem-solving abilities. 
                  During our time at TechCorp, he consistently delivered high-quality code and was always 
                  willing to mentor junior developers. His expertise in React and Node.js helped our team 
                  build scalable applications that handled millions of users. I highly recommend Sanjai 
                  for any senior development role."
                </blockquote>
                <p className="text-xs text-gray-500 mt-2">March 15, 2024</p>
              </div>
              
              <Separator />
              
              <div className="border-l-4 border-green-500 pl-4 py-2">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-green-600 text-white">MC</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-green-600 hover:underline cursor-pointer">Michael Chen</h4>
                    <p className="text-sm text-gray-600">Product Manager at Meta</p>
                    <p className="text-xs text-gray-500">Michael managed Sanjai at StartupXYZ</p>
                  </div>
                </div>
                <blockquote className="text-gray-700 text-sm leading-relaxed italic">
                  "I had the pleasure of working with Sanjai for over two years at StartupXYZ. 
                  He was instrumental in architecting our core platform and always found creative 
                  solutions to complex technical challenges. His ability to collaborate across teams 
                  and communicate technical concepts to non-technical stakeholders made him invaluable 
                  to our organization. Any team would be lucky to have him."
                </blockquote>
                <p className="text-xs text-gray-500 mt-2">January 8, 2024</p>
              </div>
              
              <Separator />
              
              <div className="border-l-4 border-purple-500 pl-4 py-2">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-purple-600 text-white">ER</AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-semibold text-purple-600 hover:underline cursor-pointer">Emily Rodriguez</h4>
                    <p className="text-sm text-gray-600">UX Designer at Adobe</p>
                    <p className="text-xs text-gray-500">Emily collaborated with Sanjai on multiple projects</p>
                  </div>
                </div>
                <blockquote className="text-gray-700 text-sm leading-relaxed italic">
                  "Sanjai has an rare combination of technical excellence and design sensibility. 
                  Working with him on user-facing features was always a joy because he understood 
                  the importance of user experience in technical implementation. His attention to 
                  detail and commitment to quality made our collaboration incredibly productive."
                </blockquote>
                <p className="text-xs text-gray-500 mt-2">November 22, 2023</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline">
                Ask for a recommendation
              </Button>
              <Button variant="outline">
                Give recommendation
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Courses & Learning */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Courses</h2>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-orange-100 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold text-xs">AI</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Advanced Machine Learning Specialization</h4>
                  <p className="text-xs text-gray-600">Stanford University • Completed Jan 2024</p>
                </div>
                <Badge variant="outline" className="text-xs">Certificate</Badge>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-blue-100 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold text-xs">K8S</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Kubernetes for Developers</h4>
                  <p className="text-xs text-gray-600">Linux Foundation • Completed Nov 2023</p>
                </div>
                <Badge variant="outline" className="text-xs">Certificate</Badge>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-green-100 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-bold text-xs">GQL</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Full Stack GraphQL with React and Node.js</h4>
                  <p className="text-xs text-gray-600">Udemy • Completed Sep 2023</p>
                </div>
                <Badge variant="outline" className="text-xs">Certificate</Badge>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-purple-100 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 font-bold text-xs">SYS</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">System Design Interview Preparation</h4>
                  <p className="text-xs text-gray-600">Grokking the System Design • Completed Jul 2023</p>
                </div>
                <Badge variant="outline" className="text-xs">Certificate</Badge>
              </div>
            </div>
            
            <Button variant="outline" className="w-full text-sm">
              Show all courses (12)
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ConnectionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfile, setSelectedProfile] = useState<ConnectedProfile | null>(null);

  const filteredProfiles = mockConnectedProfiles.filter(profile =>
    profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    profile.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    profile.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <h3 className="font-semibold">Manage my network</h3>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-gray-600">Connections</span>
                <span className="text-sm font-medium text-blue-600">{mockConnectedProfiles.length}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-gray-600">Following</span>
                <span className="text-sm font-medium">127</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-gray-600">Followers</span>
                <span className="text-sm font-medium">89</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-gray-600">Invitations</span>
                <span className="text-sm font-medium">5</span>
              </div>
            </CardContent>
          </Card>
          
          <Card className="mt-4">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-3">People you may know</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-green-600 text-white">JL</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-sm truncate">John Lopez</h5>
                    <p className="text-xs text-muted-foreground truncate">Software Architect at Meta</p>
                    <p className="text-xs text-gray-500">8 mutual connections</p>
                  </div>
                  <Button size="sm" variant="outline">Connect</Button>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-purple-600 text-white">KB</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-sm truncate">Kate Brown</h5>
                    <p className="text-xs text-muted-foreground truncate">Marketing Director at Adobe</p>
                    <p className="text-xs text-gray-500">12 mutual connections</p>
                  </div>
                  <Button size="sm" variant="outline">Connect</Button>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-orange-600 text-white">NS</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-sm truncate">Nina Shah</h5>
                    <p className="text-xs text-muted-foreground truncate">VP Engineering at Stripe</p>
                    <p className="text-xs text-gray-500">15 mutual connections</p>
                  </div>
                  <Button size="sm" variant="outline">Connect</Button>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-teal-600 text-white">CR</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-sm truncate">Carlos Rivera</h5>
                    <p className="text-xs text-muted-foreground truncate">Design Lead at Airbnb</p>
                    <p className="text-xs text-gray-500">6 mutual connections</p>
                  </div>
                  <Button size="sm" variant="outline">Connect</Button>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-indigo-600 text-white">AL</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h5 className="font-medium text-sm truncate">Anna Lee</h5>
                    <p className="text-xs text-muted-foreground truncate">Product Manager at Netflix</p>
                    <p className="text-xs text-gray-500">20 mutual connections</p>
                  </div>
                  <Button size="sm" variant="outline">Connect</Button>
                </div>
              </div>
              <Button variant="ghost" className="w-full mt-3 text-sm text-blue-600">
                See all recommendations
              </Button>
            </CardContent>
          </Card>
        </div>
        
        {/* Main Content */}
        <div className="lg:col-span-9">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-semibold">My Network</h1>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add connections
              </Button>
            </div>
            
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search connections" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10" 
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredProfiles.map((profile) => (
              <Card key={profile.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedProfile(profile)}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarFallback className="bg-blue-600 text-white font-semibold">
                          {profile.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      {profile.isOnline && (
                        <Circle className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 fill-green-500 text-green-500" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm leading-tight mb-1">{profile.name}</h3>
                      <p className="text-xs text-muted-foreground mb-1 leading-tight">{profile.title}</p>
                      <p className="text-xs text-muted-foreground leading-tight">{profile.company}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <MapPin className="h-3 w-3" />
                    <span>{profile.location}</span>
                    <span>•</span>
                    <span>{profile.mutualConnections} mutual</span>
                  </div>
                  
                  <p className="text-xs text-gray-600 line-clamp-2 mb-3">{profile.summary}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {profile.skills.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs px-2 py-0">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1 text-xs">
                      <MessageSquare className="h-3 w-3 mr-1" />
                      Message
                    </Button>
                    <Button size="sm" variant="outline" className="text-xs">
                      <MoreHorizontal className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredProfiles.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">No connections found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or connect with more people to grow your network.
                </p>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Find connections
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      {/* Profile Detail Modal */}
      {selectedProfile && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="bg-blue-600 text-white font-semibold text-lg">
                        {selectedProfile.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {selectedProfile.isOnline && (
                      <Circle className="absolute -bottom-1 -right-1 h-4 w-4 fill-green-500 text-green-500" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">{selectedProfile.name}</h2>
                    <p className="text-muted-foreground">{selectedProfile.title}</p>
                    <p className="text-sm text-muted-foreground">{selectedProfile.company} • {selectedProfile.location}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedProfile(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">About</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{selectedProfile.summary}</p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-3">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProfile.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold mb-2">Connection Info</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Connected</span>
                    <span>{selectedProfile.connectionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mutual connections</span>
                    <span>{selectedProfile.mutualConnections}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 pt-4 border-t">
                <Button className="flex-1">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Send message
                </Button>
                <Button variant="outline">
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button variant="outline">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

function ProfileSidebar() {
  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="p-0">
          <div className="h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg"></div>
          <div className="relative px-4 pb-4">
            <Avatar className="absolute -top-8 h-16 w-16 border-4 border-white">
              <AvatarFallback className="bg-blue-600 text-white font-semibold text-lg">S</AvatarFallback>
            </Avatar>
            <div className="pt-10">
              <h3 className="font-semibold text-lg">Sanjai</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Full-Stack Developer at TechCorp
              </p>
              <Separator className="my-3" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Profile viewers</span>
                  <span className="text-blue-600 font-medium">247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Post impressions</span>
                  <span className="text-blue-600 font-medium">2,849</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Search appearances</span>
                  <span className="text-blue-600 font-medium">156</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-4">
          <h4 className="font-semibold mb-3">Recent Activity</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-3">
              <ThumbsUp className="h-4 w-4 text-blue-600 mt-0.5" />
              <p><span className="font-medium">Sarah Johnson</span> liked your post about React development</p>
            </div>
            <div className="flex items-start gap-3">
              <MessageCircle className="h-4 w-4 text-green-600 mt-0.5" />
              <p><span className="font-medium">Michael Chen</span> commented on your API design post</p>
            </div>
            <div className="flex items-start gap-3">
              <Eye className="h-4 w-4 text-gray-600 mt-0.5" />
              <p><span className="font-medium">Alex Thompson</span> viewed your profile</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PostCreator() {
  const [postContent, setPostContent] = useState('');

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback className="bg-blue-600 text-white font-semibold">S</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <Textarea 
              placeholder="What's on your mind?" 
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="min-h-[80px] border-0 p-0 resize-none focus:ring-0 text-base placeholder:text-muted-foreground"
            />
          </div>
        </div>
        <div className="flex justify-between items-center mt-4">
          <div className="flex gap-4">
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Building2 className="h-4 w-4 mr-2" />
              Photo
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Calendar className="h-4 w-4 mr-2" />
              Event
            </Button>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Plus className="h-4 w-4 mr-2" />
              More
            </Button>
          </div>
          <Button disabled={!postContent.trim()}>
            Post
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex gap-3">
            <Avatar>
              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold">
                {post.author.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-semibold">{post.author.name}</h4>
              <p className="text-sm text-muted-foreground">{post.author.title}</p>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <span>{post.timestamp}</span>
                <span>•</span>
                <span>{post.author.company}</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
        
        <p className="text-sm leading-relaxed mb-4">{post.content}</p>
        
        {post.image && (
          <div className="mb-4 rounded-lg overflow-hidden">
            <img src={post.image} alt="Post content" className="w-full h-64 object-cover" />
          </div>
        )}
        
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-4">
            <span>{post.likes} likes</span>
            <span>{post.comments} comments</span>
            <span>{post.shares} shares</span>
          </div>
        </div>
        
        <Separator className="mb-3" />
        
        <div className="flex justify-around">
          <Button 
            variant="ghost" 
            size="sm" 
            className={`flex-1 ${liked ? 'text-blue-600' : 'text-muted-foreground'}`}
            onClick={() => setLiked(!liked)}
          >
            <ThumbsUp className={`h-4 w-4 mr-2 ${liked ? 'fill-current' : ''}`} />
            Like
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex-1 text-muted-foreground"
            onClick={() => setShowComments(!showComments)}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            Comment
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 text-muted-foreground">
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
          <Button variant="ghost" size="sm" className="flex-1 text-muted-foreground">
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
        </div>
        
        {showComments && (
          <div className="mt-4 pt-4 border-t">
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-blue-600 text-white text-xs">S</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <Input placeholder="Add a comment..." className="rounded-full" />
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function RightSidebar() {
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold">LinkedIn News</h4>
            <Button variant="ghost" size="icon">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-3 text-sm">
            <div>
              <h5 className="font-medium mb-1">Tech layoffs continue in Q4</h5>
              <p className="text-muted-foreground text-xs">2h ago • 12,487 readers</p>
            </div>
            <div>
              <h5 className="font-medium mb-1">AI adoption in enterprise</h5>
              <p className="text-muted-foreground text-xs">4h ago • 8,932 readers</p>
            </div>
            <div>
              <h5 className="font-medium mb-1">Remote work policies evolve</h5>
              <p className="text-muted-foreground text-xs">6h ago • 15,234 readers</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <h4 className="font-semibold">People you may know</h4>
        </CardHeader>
        <CardContent className="p-4 pt-0">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-green-600 text-white">AM</AvatarFallback>
                </Avatar>
                <div>
                  <h5 className="font-medium text-sm">Alice Martinez</h5>
                  <p className="text-xs text-muted-foreground">UX Designer at Figma</p>
                  <p className="text-xs text-gray-500">5 mutual connections</p>
                </div>
              </div>
              <Button size="sm" variant="outline">Connect</Button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-purple-600 text-white">RK</AvatarFallback>
                </Avatar>
                <div>
                  <h5 className="font-medium text-sm">Robert Kim</h5>
                  <p className="text-xs text-muted-foreground">PM at Google</p>
                  <p className="text-xs text-gray-500">12 mutual connections</p>
                </div>
              </div>
              <Button size="sm" variant="outline">Connect</Button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-blue-600 text-white">ML</AvatarFallback>
                </Avatar>
                <div>
                  <h5 className="font-medium text-sm">Mark Liu</h5>
                  <p className="text-xs text-muted-foreground">Data Engineer at Uber</p>
                  <p className="text-xs text-gray-500">8 mutual connections</p>
                </div>
              </div>
              <Button size="sm" variant="outline">Connect</Button>
            </div>
          </div>
          <Button variant="ghost" className="w-full mt-3 text-sm text-blue-600">
            Show more
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function LinkedInHomePage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="container max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded bg-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">in</span>
              </div>
              <span className="font-bold text-2xl text-blue-600">LinkedIn</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                Articles
              </Button>
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                People
              </Button>
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                Learning
              </Button>
              <Button variant="ghost" className="text-gray-700 hover:text-gray-900">
                Jobs
              </Button>
            </nav>
            
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={() => setIsSignUp(false)}>
                Join now
              </Button>
              <Button onClick={() => setIsSignUp(true)}>
                Sign in
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-50 to-white">
        <div className="container max-w-7xl mx-auto px-4 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Hero Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-light text-gray-900 leading-tight">
                  Welcome to your <br />
                  <span className="text-blue-600 font-normal">professional community</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Connect with professionals, discover opportunities, and build your career.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="text-center space-y-2">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <Users2 className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">Connect</p>
                  <p className="text-xs text-gray-600">Build your network</p>
                </div>
                <div className="text-center space-y-2">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <Zap className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">Learn</p>
                  <p className="text-xs text-gray-600">Advance your skills</p>
                </div>
                <div className="text-center space-y-2">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="text-sm font-medium text-gray-900">Grow</p>
                  <p className="text-xs text-gray-600">Find opportunities</p>
                </div>
              </div>
            </div>

            {/* Right Side - Login/Signup Form */}
            <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-200">
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-semibold text-gray-900">
                    {isSignUp ? 'Sign in to LinkedIn' : 'Join LinkedIn today'}
                  </h2>
                  <p className="text-gray-600 mt-2">
                    {isSignUp ? 'Stay updated on your professional world' : 'Connect with people who can help'}
                  </p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  {!isSignUp && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First name</Label>
                        <Input 
                          id="firstName"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className="mt-1"
                          placeholder="First name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last name</Label>
                        <Input 
                          id="lastName"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className="mt-1"
                          placeholder="Last name"
                        />
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1"
                      placeholder="Email address"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input 
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1"
                      placeholder="Password"
                      required
                    />
                  </div>
                  
                  {!isSignUp && (
                    <div className="text-xs text-gray-600">
                      By clicking "Join LinkedIn", you agree to LinkedIn's{' '}
                      <a href="#" className="text-blue-600 hover:underline">User Agreement</a>,{' '}
                      <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>, and{' '}
                      <a href="#" className="text-blue-600 hover:underline">Cookie Policy</a>.
                    </div>
                  )}
                  
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    {isSignUp ? 'Sign in' : 'Join LinkedIn'}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </form>
                
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">or</span>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full" onClick={onLogin}>
                  <Globe className="mr-2 h-4 w-4" />
                  Continue as Guest
                </Button>
                
                <div className="text-center">
                  <Button 
                    variant="ghost" 
                    onClick={() => setIsSignUp(!isSignUp)}
                    className="text-blue-600 hover:text-blue-700"
                  >
                    {isSignUp ? 'New to LinkedIn? Join now' : 'Already on LinkedIn? Sign in'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">
              Join your professional community
            </h2>
            <p className="text-xl text-gray-600">
              Connect with people and opportunities that matter to your career
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Connect with professionals</h3>
              <p className="text-gray-600">
                Build relationships with colleagues, industry leaders, and people in your field.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <Briefcase className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Discover opportunities</h3>
              <p className="text-gray-600">
                Find jobs, projects, and career opportunities that match your skills and interests.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                <TrendingUp className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Grow your career</h3>
              <p className="text-gray-600">
                Learn new skills, share your expertise, and advance your professional journey.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-6 w-6 rounded bg-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-xs">in</span>
                </div>
                <span className="font-bold text-blue-600">LinkedIn</span>
              </div>
              <p className="text-sm text-gray-600">
                © 2024 LinkedIn Clone
              </p>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">General</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div><a href="#" className="hover:text-blue-600">Sign Up</a></div>
                <div><a href="#" className="hover:text-blue-600">Help Center</a></div>
                <div><a href="#" className="hover:text-blue-600">About</a></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Browse LinkedIn</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div><a href="#" className="hover:text-blue-600">Learning</a></div>
                <div><a href="#" className="hover:text-blue-600">Jobs</a></div>
                <div><a href="#" className="hover:text-blue-600">Salary</a></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Business Solutions</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div><a href="#" className="hover:text-blue-600">Talent</a></div>
                <div><a href="#" className="hover:text-blue-600">Marketing</a></div>
                <div><a href="#" className="hover:text-blue-600">Sales</a></div>
              </div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-900">Directories</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <div><a href="#" className="hover:text-blue-600">Members</a></div>
                <div><a href="#" className="hover:text-blue-600">Jobs</a></div>
                <div><a href="#" className="hover:text-blue-600">Companies</a></div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MessagingInterface({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [messageInput, setMessageInput] = useState('');
  const [conversations, setConversations] = useState<ChatConversation[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filteredContacts = mockContacts.filter(contact => 
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentConversation = selectedContact ? 
    conversations.find(c => c.contactId === selectedContact.id) || 
    { contactId: selectedContact.id, messages: [] }
    : null;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentConversation?.messages]);

  const sendMessage = () => {
    if (!messageInput.trim() || !selectedContact) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'current-user',
      receiverId: selectedContact.id,
      content: messageInput,
      timestamp: new Date(),
      isRead: false
    };

    setConversations(prev => {
      const existing = prev.find(c => c.contactId === selectedContact.id);
      if (existing) {
        return prev.map(c => 
          c.contactId === selectedContact.id 
            ? { ...c, messages: [...c.messages, newMessage] }
            : c
        );
      } else {
        return [...prev, { contactId: selectedContact.id, messages: [newMessage] }];
      }
    });

    setMessageInput('');

    // Simulate response after 2 seconds
    setTimeout(() => {
      const responses = [
        "Thanks for reaching out!",
        "That sounds great, let's discuss it further.",
        "I'll look into that and get back to you.",
        "Absolutely! Let's schedule a call.",
        "Great point, I hadn't thought of that."
      ];
      
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        senderId: selectedContact.id,
        receiverId: 'current-user',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        isRead: false
      };

      setConversations(prev => 
        prev.map(c => 
          c.contactId === selectedContact.id 
            ? { ...c, messages: [...c.messages, responseMessage] }
            : c
        )
      );
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-0 right-4 z-50 w-80 h-96 bg-white border border-gray-200 rounded-t-lg shadow-2xl">
      {!selectedContact ? (
        // Contact List View
        <>
          <div className="flex items-center justify-between p-4 border-b bg-blue-600 text-white rounded-t-lg">
            <h3 className="font-semibold">Messaging</h3>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-blue-700">
                <Minimize2 className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-blue-700" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <div className="p-3 border-b">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input 
                placeholder="Search messages" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-8" 
              />
            </div>
          </div>
          
          <ScrollArea className="h-72">
            <div className="p-2">
              {filteredContacts.map((contact) => (
                <div 
                  key={contact.id}
                  className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer"
                  onClick={() => setSelectedContact(contact)}
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-blue-600 text-white font-semibold">
                        {contact.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    {contact.isOnline && (
                      <Circle className="absolute -bottom-0.5 -right-0.5 h-3 w-3 fill-green-500 text-green-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium text-sm truncate">{contact.name}</h4>
                      {contact.lastMessageTime && (
                        <span className="text-xs text-muted-foreground">{contact.lastMessageTime}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{contact.lastMessage}</p>
                  </div>
                  {contact.unreadCount && (
                    <Badge variant="destructive" className="h-5 min-w-[20px] text-xs">
                      {contact.unreadCount}
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </ScrollArea>
        </>
      ) : (
        // Chat View
        <>
          <div className="flex items-center justify-between p-4 border-b bg-blue-600 text-white">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-6 w-6 text-white hover:bg-blue-700"
                onClick={() => setSelectedContact(null)}
              >
                ←
              </Button>
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-white text-blue-600 font-semibold text-xs">
                      {selectedContact.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  {selectedContact.isOnline && (
                    <Circle className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 fill-green-500 text-green-500" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{selectedContact.name}</h3>
                  <p className="text-xs opacity-80">
                    {selectedContact.isOnline ? 'Active now' : 'Offline'}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-blue-700">
                <Phone className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-blue-700">
                <Video className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-blue-700" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <ScrollArea className="h-72 p-3">
            <div className="space-y-3">
              {currentConversation?.messages.map((message) => (
                <div 
                  key={message.id}
                  className={`flex ${message.senderId === 'current-user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-2 rounded-lg text-sm ${
                    message.senderId === 'current-user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    {message.content}
                    <div className={`text-xs mt-1 opacity-70`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          
          <div className="p-3 border-t">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Paperclip className="h-4 w-4" />
              </Button>
              <div className="flex-1 relative">
                <Input 
                  placeholder="Write a message..."
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  className="pr-20 h-8"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Smile className="h-3 w-3" />
                  </Button>
                  <Button 
                    onClick={sendMessage}
                    disabled={!messageInput.trim()}
                    size="icon" 
                    className="h-6 w-6 bg-blue-600 hover:bg-blue-700"
                  >
                    <Send className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.isRead)
    : notifications;

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === notificationId ? { ...n, isRead: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case 'like':
        return <ThumbsUp className="h-4 w-4 text-blue-600" />;
      case 'comment':
        return <MessageCircle className="h-4 w-4 text-green-600" />;
      case 'connection_request':
        return <Users className="h-4 w-4 text-purple-600" />;
      case 'connection_accepted':
        return <Users className="h-4 w-4 text-green-600" />;
      case 'profile_view':
        return <Eye className="h-4 w-4 text-gray-600" />;
      case 'mention':
        return <User className="h-4 w-4 text-orange-600" />;
      case 'share':
        return <Share2 className="h-4 w-4 text-blue-600" />;
      default:
        return <Bell className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return timestamp.toLocaleDateString();
  };

  const handleNotificationAction = (notification: Notification, action: 'accept' | 'decline' | 'view') => {
    if (action === 'accept' && notification.type === 'connection_request') {
      // Simulate accepting connection request
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    } else if (action === 'decline' && notification.type === 'connection_request') {
      // Simulate declining connection request
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    } else if (action === 'view') {
      markAsRead(notification.id);
    }
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 py-6">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Notifications</h1>
          <div className="flex items-center gap-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <Button 
                variant={filter === 'all' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setFilter('all')}
                className="text-xs"
              >
                All
              </Button>
              <Button 
                variant={filter === 'unread' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setFilter('unread')}
                className="text-xs"
              >
                Unread ({notifications.filter(n => !n.isRead).length})
              </Button>
            </div>
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              Mark all as read
            </Button>
          </div>
        </div>

        {/* Notifications List */}
        <Card>
          <CardContent className="p-0">
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center">
                <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">No notifications</h3>
                <p className="text-gray-600">
                  {filter === 'unread' ? 'You\'re all caught up!' : 'You don\'t have any notifications yet.'}
                </p>
              </div>
            ) : (
              <div className="divide-y">
                {filteredNotifications.map((notification) => (
                  <div 
                    key={notification.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                      !notification.isRead ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                    }`}
                    onClick={() => handleNotificationAction(notification, 'view')}
                  >
                    <div className="flex gap-3">
                      <div className="relative flex-shrink-0">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback className="bg-blue-600 text-white font-semibold">
                            {notification.actorName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-white rounded-full flex items-center justify-center border-2 border-white">
                          {getNotificationIcon(notification.type)}
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="text-sm leading-relaxed">
                              <span className="font-medium">{notification.actorName}</span>
                              {notification.type === 'like' && ' liked your post'}
                              {notification.type === 'comment' && ' commented on your post'}
                              {notification.type === 'connection_request' && ' wants to connect with you'}
                              {notification.type === 'connection_accepted' && ' accepted your connection request'}
                              {notification.type === 'profile_view' && ' viewed your profile'}
                              {notification.type === 'mention' && ' mentioned you in a post'}
                              {notification.type === 'share' && ' shared your post'}
                            </p>
                            {notification.actorTitle && (
                              <p className="text-xs text-gray-500 mt-1">{notification.actorTitle}</p>
                            )}
                            {notification.type === 'comment' && (
                              <p className="text-sm text-gray-700 mt-2 italic">
                                "Great insights on API design!"
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500 whitespace-nowrap">
                              {getTimeAgo(notification.timestamp)}
                            </span>
                            {!notification.isRead && (
                              <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                            )}
                          </div>
                        </div>
                        
                        {/* Action buttons for connection requests */}
                        {notification.type === 'connection_request' && (
                          <div className="flex gap-2 mt-3">
                            <Button 
                              size="sm" 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNotificationAction(notification, 'accept');
                              }}
                            >
                              Accept
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleNotificationAction(notification, 'decline');
                              }}
                            >
                              Decline
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Settings */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold">Notification Settings</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Push notifications</h4>
                <p className="text-sm text-gray-600">Get notified about important updates</p>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Email notifications</h4>
                <p className="text-sm text-gray-600">Receive weekly digest via email</p>
              </div>
              <Button variant="outline" size="sm">Configure</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function JobsPage() {
  const [selectedJobId, setSelectedJobId] = useState<string>(mockJobs[0]?.id || '');
  const [savedJobs, setSavedJobs] = useState<Set<string>>(new Set());
  const [appliedJobs, setAppliedJobs] = useState<Set<string>>(new Set());
  
  const selectedJob = mockJobs.find(job => job.id === selectedJobId) || mockJobs[0];
  
  const formatDaysAgo = (date: Date) => {
    const diffTime = Math.abs(new Date().getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 0 ? 'Today' : `${diffDays} day${diffDays === 1 ? '' : 's'} ago`;
  };
  
  const handleSaveJob = (jobId: string) => {
    setSavedJobs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };
  
  const handleApplyJob = (jobId: string) => {
    setAppliedJobs(prev => new Set([...prev, jobId]));
  };
  
  const getCompanyInitials = (company: string) => {
    return company.split(' ').map(word => word[0]).join('').slice(0, 2).toUpperCase();
  };
  
  return (
    <div className="container max-w-7xl mx-auto px-4 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Sidebar - Job List */}
        <div className="lg:col-span-4">
          <div className="space-y-4">
            <div className="mb-6">
              <h1 className="text-xl font-semibold text-gray-900 mb-2">Top job picks for you</h1>
              <p className="text-sm text-gray-600 mb-3">Based on your profile, preferences, and activity like applies, searches, and saves</p>
              <p className="text-sm text-gray-500">{mockJobs.length * 40} results</p>
            </div>
            
            <div className="space-y-3">
              {mockJobs.map((job) => (
                <Card 
                  key={job.id} 
                  className={`p-4 cursor-pointer transition-colors hover:bg-gray-50 ${
                    selectedJobId === job.id ? 'ring-2 ring-blue-500 bg-blue-50' : ''
                  }`}
                  onClick={() => setSelectedJobId(job.id)}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="flex gap-3 flex-1">
                      {/* Company Logo */}
                      <div className="h-12 w-12 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-600 font-semibold text-sm">
                          {getCompanyInitials(job.company)}
                        </span>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-blue-600 hover:underline cursor-pointer text-sm mb-1">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-900 font-medium mb-1">{job.company}</p>
                        <p className="text-sm text-gray-600 mb-2">{job.location}</p>
                        
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          {job.isViewed && (
                            <>
                              <span>Viewed</span>
                              <span>•</span>
                            </>
                          )}
                          {job.isPromoted && <span>Promoted</span>}
                        </div>
                      </div>
                    </div>
                    
                    {/* Dismiss button */}
                    <Button variant="ghost" size="sm" className="p-1 h-6 w-6 hover:bg-gray-200">
                      <X className="h-4 w-4 text-gray-400" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
        
        {/* Right Panel - Job Details */}
        <div className="lg:col-span-8">
          {selectedJob && (
            <Card className="p-6">
              <div className="space-y-6">
                {/* Job Header */}
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    {/* Company Logo */}
                    <div className="h-16 w-16 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
                      <span className="text-gray-600 font-semibold text-lg">
                        {getCompanyInitials(selectedJob.company)}
                      </span>
                    </div>
                    
                    <div>
                      <h1 className="text-2xl font-semibold text-gray-900 mb-2">{selectedJob.title}</h1>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                        <span>{selectedJob.location}</span>
                        <span>•</span>
                        <span>{formatDaysAgo(selectedJob.postedDate)}</span>
                        <span>•</span>
                        <span>Over {selectedJob.applicants} people clicked apply</span>
                      </div>
                      
                      {selectedJob.isPromoted && (
                        <p className="text-sm text-gray-600 mb-4">
                          Promoted by hirer • Responses managed off LinkedIn
                        </p>
                      )}
                      
                      {/* Job Type Badges */}
                      <div className="flex gap-2 mb-6">
                        {selectedJob.tags.map((tag, index) => (
                          <Badge key={index} variant="outline" className="text-gray-700 border-gray-300">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-3">
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700 px-6"
                      onClick={() => handleApplyJob(selectedJob.id)}
                      disabled={appliedJobs.has(selectedJob.id)}
                    >
                      {appliedJobs.has(selectedJob.id) ? 'Applied' : 'Apply'}
                      {!appliedJobs.has(selectedJob.id) && <ArrowRight className="ml-2 h-4 w-4" />}
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => handleSaveJob(selectedJob.id)}
                    >
                      {savedJobs.has(selectedJob.id) ? 'Saved' : 'Save'}
                    </Button>
                  </div>
                </div>
                
                {/* Job Description */}
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">About the job</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedJob.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Requirements</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {selectedJob.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Benefits</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {selectedJob.benefits.map((benefit, index) => (
                        <li key={index}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <Separator />
                
                {/* Profile Fit Section */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">How your profile and resume fit this job</h3>
                  <p className="text-sm text-gray-600">
                    Get AI-powered advice on this job and more exclusive features with Premium.{' '}
                    <span className="text-blue-600 hover:underline cursor-pointer font-medium">
                      Try Premium for ₹0
                    </span>
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="p-4 border-2 border-dashed border-gray-300 hover:border-blue-500 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-yellow-100 rounded flex items-center justify-center">
                          <Zap className="h-4 w-4 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">Tailor my resume to this job</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </Card>
                    
                    <Card className="p-4 border-2 border-dashed border-gray-300 hover:border-blue-500 cursor-pointer transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 bg-yellow-100 rounded flex items-center justify-center">
                          <Zap className="h-4 w-4 text-yellow-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 text-sm">Am I a good fit for this job?</p>
                        </div>
                        <ArrowRight className="h-4 w-4 text-gray-400" />
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function LinkedInApp() {
  const [isMessagingOpen, setIsMessagingOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<NavigationPage>('feed');

  const handleNavigation = (page: NavigationPage) => {
    if (page === 'messaging') {
      setIsMessagingOpen(!isMessagingOpen);
    } else {
      setCurrentPage(page);
      setIsMessagingOpen(false);
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'feed':
        return (
          <div className="container max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Sidebar */}
              <div className="lg:col-span-3">
                <ProfileSidebar />
              </div>
              
              {/* Main Feed */}
              <div className="lg:col-span-6">
                <div className="space-y-4">
                  <PostCreator />
                  {mockPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
              
              {/* Right Sidebar */}
              <div className="lg:col-span-3">
                <RightSidebar />
              </div>
            </div>
          </div>
        );
      case 'profile':
        return <ProfilePage />;
      case 'connections':
        return <ConnectionsPage />;
      case 'jobs':
        return <JobsPage />;
      case 'notifications':
        return <NotificationsPage />;
      default:
        return (
          <div className="container max-w-7xl mx-auto px-4 py-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Sidebar */}
              <div className="lg:col-span-3">
                <ProfileSidebar />
              </div>
              
              {/* Main Feed */}
              <div className="lg:col-span-6">
                <div className="space-y-4">
                  <PostCreator />
                  {mockPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
              
              {/* Right Sidebar */}
              <div className="lg:col-span-3">
                <RightSidebar />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigationChange={handleNavigation} currentPage={currentPage} />
      
      {renderCurrentPage()}
      
      <MessagingInterface 
        isOpen={isMessagingOpen} 
        onClose={() => setIsMessagingOpen(false)} 
      />
    </div>
  );
}

export default function LinkedIn() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (isLoggedIn) {
    return <LinkedInApp />;
  }

  return <LinkedInHomePage onLogin={() => setIsLoggedIn(true)} />;
}
