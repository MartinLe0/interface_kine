import { AnatomyMode } from './types';

export interface AnatomyAsset {
    mode: AnatomyMode;
    view: 'front' | 'back';
    url: string;
}

export interface AnatomyCategory {
    id: string; // ex: 'MUSCLE'
    label: string; // ex: 'Musculaire'
    desc: string; // ex: 'Système Myogène'
    color: string; // ex: 'red'
}
