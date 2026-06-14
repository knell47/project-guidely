/**
 * api.js
 * Contains mock API functions and logic for fetching places and handling data interactions.
 */

// Mock Data for Guidely AI Engine
const mockPlaces = [
    {
        id: 'p1',
        title: 'Jagannath Temple, Puri',
        rating: 4.9,
        reviews: 4021,
        matchScore: 98,
        imagePrefix: 'img-1',
        tags: ['Wheelchair Accessible', 'Low Crowd (Early)'],
        aiSummary: 'Ideal for senior citizens. Special queue systems are in place for the elderly. Battery-operated vehicles (BOVs) are available from the parking lot to the temple gates.'
    },
    {
        id: 'p2',
        title: 'Chilika Lake',
        rating: 4.8,
        reviews: 2109,
        matchScore: 95,
        imagePrefix: 'img-2',
        tags: ['Very Relaxing', 'Nature'],
        aiSummary: 'Boat rides offer minimum physical strain. Cool morning breezes are very comfortable. Local guides assist with comfortable boarding onto the shaded boats.'
    },
    {
        id: 'p3',
        title: 'Konark Sun Temple',
        rating: 4.7,
        reviews: 5500,
        matchScore: 90,
        imagePrefix: 'img-3',
        tags: ['Govt Scheme Apply', 'Cultural'],
        aiSummary: 'Architectural marvel with very flat, well-maintained stone pathways. Very wheelchair friendly. Covered resting areas are available frequently.'
    }
];

class GuidelyAPI {
    /**
     * Simulates fetching AI recommended places based on filters.
     */
    static async fetchAIRecommendations(filters = {}) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // In a real app, send filters to the backend
                resolve(mockPlaces);
            }, 800); // 800ms natural delay
        });
    }

    /**
     * Simulates fetching Govt Scheme details
     */
    static async fetchGovtSchemes() {
        return Promise.resolve([
            {
                id: 'g1',
                name: 'Baristha Nagarika Tirtha Yatra Yojana',
                eligibility: 'Age 60+ (Odisha Resident)',
                benefits: 'Free travel, boarding, lodging, and medical assistance.'
            },
            {
                id: 'g2',
                name: 'Srimandir Parikrama Accessibility Scheme',
                eligibility: 'Age 60+',
                benefits: 'Free battery-operated vehicles and VIP queue passes.'
            }
        ]);
    }
}

// Make accessible globally
window.GuidelyAPI = GuidelyAPI;
