// src/utils/imageHelper.js

/**
 * Resolves a service image path against the environment base URL.
 * Handles full URLs, relative paths, leading slashes, and fallback images.
 *
 * @param {string|null} imagePath - The relative path or full URL of the image.
 * @param {string|null} fallbackUrl - Optional fallback URL if imagePath is empty.
 * @returns {string|null} Resolved image URL.
 */
export const getServiceImageUrl = (imagePath, fallbackUrl = null) => {
    if (!imagePath) {
        return fallbackUrl;
    }

    // Already an absolute URL (e.g. S3, Firebase, external host)
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }

    const baseUrl = process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL || '';

    // Normalize slashes to prevent "url//image.jpg" or "urlimage.jpg"
    const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;

    return `${cleanBase}${cleanPath}`;
};


export const getPostImageUrl = (imagePath, fallbackUrl = null) => {
    if (!imagePath) {
        return fallbackUrl;
    }

    // Already an absolute URL (e.g. S3, Firebase, external host)
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }

    const baseUrl = process.env.EXPO_PUBLIC_IMAGE_POST_URL || '';

    // Normalize slashes to prevent "url//image.jpg" or "urlimage.jpg"
    const cleanBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
    const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;

    return `${cleanBase}${cleanPath}`;
};