export enum AppView {
  HOME = 'HOME',
  LOCALIZE = 'LOCALIZE',
  UNDERSTAND = 'UNDERSTAND',
  MOVE = 'MOVE',
  REPORT = 'REPORT',
  ADMIN_LOGIN = 'ADMIN_LOGIN',
  ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
  IDLE = 'IDLE'
}

export enum BodyZone {
  CERVICAL = 'Cervicales',
  EPAULE = 'Épaule',
  DOS = 'Dos / Lombaires',
  COUDE_MAIN = 'Coude / Main',
  HANCHE = 'Hanche',
  GENOU = 'Genou',
  CHEVILLE_PIED = 'Cheville / Pied',
  GENERAL = 'Général'
}

export enum AnatomyMode {
  SKIN = 'SKIN',
  MUSCLE = 'MUSCLE',
  SKELETON = 'SKELETON'
}

export interface Pathology {
  id: string;
  title: string;
  zone: BodyZone;
  description: string;
  bulletPoints: string[];
  imageUrl?: string; // URL de l'image ou Base64
}

export interface Exercise {
  id: string;
  title: string;
  zone: BodyZone;
  objective: string;
  description: string;
  visualUrl: string; // URL de l'image ou Base64
  duration: string;
}

export interface Point {
  x: number;
  y: number;
}