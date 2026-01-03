export type ReviewerType = 'child' | 'parent';

export interface Review {
  id: number;
  userId: number;
  userName: string;
  rating: number;
  comment: string;
  date: Date;
  reviewerType: ReviewerType;
}

export const REVIEWER_TYPE_NAMES: Record<ReviewerType, string> = {
  'child': 'Dete',
  'parent': 'Roditelj'
};
