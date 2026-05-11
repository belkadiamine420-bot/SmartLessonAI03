
export enum GradeLevel {
  PRIMARY_2 = 'PRIMARY_2'
}

export interface CurriculumData {
  week: number;
  module?: string;
  subject: string;
  field?: string; // الميدان
  activity: string;
  topic: string;
  targetCompetency?: string; // الكفاءة المستهدفة
  objectives: string[];
}

export interface LessonPlan {
  id: string;
  title: string;
  content: string;
  metadata: {
    grade: GradeLevel;
    week: string;
    subject: string;
    module?: string;
    field?: string; // الميدان
    activity: string;
    topic: string;
    targetCompetency?: string; // الكفاءة المستهدفة
  };
}
