// Training workbooks: a training's written activities, as pages that open
// lesson by lesson. Private to each murabbi.
import { API } from "@/lib/api";

export interface WorkbookOption { value: string; label: string; labelEn: string }

export interface WorkbookField {
  key: string;
  label: string;
  labelEn: string;
  kind: "text" | "textarea" | "choice";
  options?: WorkbookOption[];
  optional?: boolean;
}

export interface WorkbookPage {
  key: string;
  number: number;
  lessonCode: string;
  title: string;
  titleEn: string;
  intro: string;
  introEn: string;
  fields: WorkbookField[];
  lesson: { _id: string; code: string; title: string } | null;
  open: boolean;
  done: boolean;
  answers: Record<string, string>;
  updatedAt: string | null;
}

export interface WorkbookData {
  course: string;
  assigned: boolean;
  pages: WorkbookPage[];
  progress: { done: number; total: number };
}

export const workbookService = {
  get : (course: string) => API.get(`/course-workbook/${course}`),
  save: (course: string, page: string, answers: Record<string, string>) => API.put(`/course-workbook/${course}/pages/${page}`, { answers }),
};
