export type ColumnStatus = 'To do' | 'Doing' | 'Done';

export const COLUMNS: ColumnStatus[] = ['To do', 'Doing', 'Done'];

export interface Task {
  id: string;
  title: string;
  assignee?: string;
  createdAt: string;
  status: ColumnStatus;
}
