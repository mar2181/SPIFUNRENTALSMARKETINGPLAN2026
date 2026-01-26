export interface Species {
    name: string;
    scientificName: string;
    type: 'freshwater' | 'saltwater' | 'both';
    typicalSize: string; // range
    typicalWeight: string; // range
}

export const SPECIES_DATABASE: Species[] = [
    {
        name: 'Largemouth Bass',
        scientificName: 'Micropterus salmoides',
        type: 'freshwater',
        typicalSize: '12" - 24"',
        typicalWeight: '2 - 12 lbs'
    },
    {
        name: 'Striped Bass',
        scientificName: 'Morone saxatilis',
        type: 'both',
        typicalSize: '20" - 40"',
        typicalWeight: '5 - 40 lbs'
    },
    {
        name: 'Rainbow Trout',
        scientificName: 'Oncorhynchus mykiss',
        type: 'freshwater',
        typicalSize: '8" - 20"',
        typicalWeight: '1 - 8 lbs'
    },
    {
        name: 'Red Drum (Redfish)',
        scientificName: 'Sciaenops ocellatus',
        type: 'saltwater',
        typicalSize: '15" - 35"',
        typicalWeight: '3 - 30 lbs'
    },
    {
        name: 'Snook',
        scientificName: 'Centropomus undecimalis',
        type: 'saltwater',
        typicalSize: '20" - 45"',
        typicalWeight: '5 - 30 lbs'
    },
    {
        name: 'Crappie',
        scientificName: 'Pomoxis',
        type: 'freshwater',
        typicalSize: '5" - 12"',
        typicalWeight: '0.5 - 3 lbs'
    },
    {
        name: 'Bluegill',
        scientificName: 'Lepomis macrochirus',
        type: 'freshwater',
        typicalSize: '4" - 10"',
        typicalWeight: '0.2 - 2 lbs'
    },
    {
        name: 'Yellowtail Snapper',
        scientificName: 'Ocyurus chrysurus',
        type: 'saltwater',
        typicalSize: '12" - 24"',
        typicalWeight: '1 - 5 lbs'
    }
];

export const searchSpecies = (query: string): Species[] => {
    const lowQuery = query.toLowerCase();
    return SPECIES_DATABASE.filter(s =>
        s.name.toLowerCase().includes(lowQuery) ||
        s.scientificName.toLowerCase().includes(lowQuery)
    );
};

export const getSpeciesByName = (name: string): Species | undefined => {
    return SPECIES_DATABASE.find(s => s.name === name);
};
