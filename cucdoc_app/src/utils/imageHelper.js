const API_ROOT =
    process.env.EXPO_PUBLIC_API_URL ||
    process.env.EXPO_PUBLIC_HOST ||
    'https://vin.cucdoc.com/';
const IMAGE_HOST = API_ROOT
    .replace(/\/index\.php\/?$/i, '')
    .replace(/\/+$/, '');

const resolveFilename = (filename, envUrl, defaultUrl) => {
    if (!filename) return defaultUrl;
    if (/^(https?:\/\/|file:|content:|data:)/i.test(filename)) return filename;

    const baseUrl = envUrl || defaultUrl.substring(0, defaultUrl.lastIndexOf('/') + 1);
    return `${baseUrl.replace(/\/+$/, '')}/${String(filename).replace(/^\/+/, '')}`;
};

export const getServiceImageUrl = (filename, fallbackUrl = null) =>
    resolveFilename(
        filename,
        process.env.EXPO_PUBLIC_IMAGE_SERVICE_URL,
        fallbackUrl || `${IMAGE_HOST}/assets/images/service/service_noimage.png`
    );

export const getPostImageUrl = (filename, fallbackUrl = null) =>
    resolveFilename(
        filename,
        process.env.EXPO_PUBLIC_IMAGE_NEWS_URL ||
            process.env.EXPO_PUBLIC_IMAGE_POST_URL,
        fallbackUrl || `${IMAGE_HOST}/assets/images/service/service_noimage.png`
    );
