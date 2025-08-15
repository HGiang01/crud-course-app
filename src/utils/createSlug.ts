import slug from 'slug';

const createSlug = (title: string): string => {
    return slug(title, { 
        lower: true,      // Convert to normal characters
        replacement: '-', // Replace whitespace with dash
        remove: /[*+~.()'"!:@]/g // Avoid special characters
    });
};

export { createSlug };