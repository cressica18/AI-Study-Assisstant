import {
  BookOpen,
  FileText,
  HelpCircle,
  List,
  Briefcase,
  Smile,
  MessagesSquare,
  Layers,
  Languages,
  CalendarCheck,
} from 'lucide-react'

export const FEATURES = [
  {
    id: 'explain_concept',
    label: 'Explain Concept',
    description: 'Get a thorough explanation of any topic',
    icon: BookOpen,
  },
  {
    id: 'summarize_text',
    label: 'Summarize Text',
    description: 'Condense long content into key points',
    icon: FileText,
  },
  {
    id: 'generate_quiz',
    label: 'Generate Quiz',
    description: 'Create multiple-choice questions',
    icon: HelpCircle,
  },
  {
    id: 'bullet_points',
    label: 'Bullet Points',
    description: 'Convert text into organized bullets',
    icon: List,
  },
  {
    id: 'rewrite_professionally',
    label: 'Rewrite Professionally',
    description: 'Polish tone and formality',
    icon: Briefcase,
  },
  {
    id: 'explain_like_im_5',
    label: "Explain Like I'm 5",
    description: 'Simplify complex ideas',
    icon: Smile,
  },
  {
    id: 'generate_interview_questions',
    label: 'Interview Questions',
    description: 'Prepare with relevant Q&A',
    icon: MessagesSquare,
  },
  {
    id: 'generate_flashcards',
    label: 'Generate Flashcards',
    description: 'Create study flashcards',
    icon: Layers,
  },
  {
    id: 'translate_text',
    label: 'Translate Text',
    description: 'Translate into another language',
    icon: Languages,
  },
  {
    id: 'create_study_plan',
    label: 'Create Study Plan',
    description: 'Build a structured learning schedule',
    icon: CalendarCheck,
  },
]

export const getFeatureById = (id) => FEATURES.find((f) => f.id === id)