export const apiKey = process.env.REACT_APP_MOVIEDB;

export const data = {
    "excited": {
        "options": ["yes", "no"],
        "yes": {
            "msg": 'I want to relax',
            "genres": "35",
            "keywords": "",
        },
        "no": {
            "msg": 'I want to stay focused',
            "genres": "80",
            "keywords": "",
        },
    },

    "bad": {
        "options": ["yes", "no"],
        "yes": {
            "msg": 'I want to forget',
            "genres": "878",
            "keywords": "",
        },
        "no": {
            "msg": 'Feeling blue',
            "genres": "10749",
            "keywords": "",
        },
    },

    "lazy": {
        "options": ["yes", "no"],
        "yes": {
            "msg": 'I want to cheer up',
            "genres": "53",
            "keywords": "",
        },
        "no": {
            "msg": 'I want to stay lazy',
            "genres": "36",
            "keywords": "",
        },
    },

    "inLove": {
        "options": ["yes", "no"],
        "yes": {
            "msg": 'No more romance',
            "genres": "80",
            "keywords": "",
        },
        "no": {
            "msg": "Let's celebrate love",
            "genres": "10749",
            "keywords": "",
        },
    },

    "angry": {
        "options": ["yes", "no"],
        "yes": {
            "msg": "I don't want to hold a grudge",
            "genres": "9648",
            "keywords": "",
        },
        "no": {
            "msg": "I want to get even",
            "genres": "18",
            "keywords": "",
        },
    }
};

export const genres = {
    '28': 'Action',
    '12': 'Adventure',
    '16': 'Animation',
    '35': 'Comedy',
    '80': 'Crime',
    '18': 'Drama',
    '10751': 'Family',
    '14': 'Fantasy',
    '36': 'History',
    '27': 'Horror',
    '10402': 'Music',
    '9648': 'Mystery',
    '10749': 'Romance',
    '878': 'Science Fiction',
    '10770': 'TV Movie',
    '53': 'Thriller',
    '10752': 'War',
    '37': 'Western',
};
