export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'order' | 'promotion' | 'system' | 'review';
  read: boolean;
  createdAt: string;
  link?: string;
}

