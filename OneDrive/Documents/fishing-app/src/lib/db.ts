import Dexie, { type Table } from 'dexie';

export interface Catch {
    id?: number;
    timestamp: number;
    species: string;
    size: number;
    sizeUnit: 'in' | 'cm';
    weight: number;
    weightUnit: 'lb' | 'kg';
    location: {
        lat: number;
        lng: number;
        name: string;
    };
    weather: {
        temp: number;
        conditions: string;
        wind: string;
        pressure: number;
    };
    bait: string;
    technique: string;
    photos: string[];
    notes: string;
    spotId?: number;
}

export interface Spot {
    id?: number;
    name: string;
    location: {
        lat: number;
        lng: number;
    };
    type: 'lake' | 'river' | 'pond' | 'ocean' | 'stream';
    access: 'shore' | 'boat' | 'both';
    rating: number;
    photos: string[];
    notes: string;
    species: string[];
    isFavorite: boolean;
    createdAt: number;
}

export interface Tackle {
    id?: number;
    name: string;
    type: 'lure' | 'bait' | 'rig' | 'other';
    brand: string;
    color: string;
    photo: string;
    notes: string;
    catchIds: number[];
    createdAt: number;
}

export interface Settings {
    id?: number;
    userId: string;
    units: 'imperial' | 'metric';
    defaultSpecies: string[];
    autoLocation: boolean;
    autoWeather: boolean;
    theme: 'light' | 'dark' | 'auto';
}

export class FishingDB extends Dexie {
    catches!: Table<Catch>;
    spots!: Table<Spot>;
    tackle!: Table<Tackle>;
    settings!: Table<Settings>;

    constructor() {
        super('FishingDB');
        this.version(1).stores({
            catches: '++id, timestamp, species, spotId',
            spots: '++id, name, type, isFavorite',
            tackle: '++id, name, type',
            settings: '++id, userId'
        });
    }
}

export const db = new FishingDB();
