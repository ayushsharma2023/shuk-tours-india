import { clsx } from "clsx";
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// ImageKit utility functions
export function getImageKitUrl(imagePath, transformations = {}) {
  if (!imagePath) return null;

  // If it's already a full ImageKit URL, return as is
  if (imagePath.includes('imagekit.io')) {
    return imagePath;
  }

  // Get ImageKit endpoint from environment variables
  const endpoint = process.env.NEXT_PUBLIC_IMAGEKIT_ENDPOINT;

  if (!endpoint) {
    console.warn('ImageKit endpoint not configured');
    return imagePath; // Return original path as fallback
  }

  // Build transformation string
  const transformParams = buildTransformationString(transformations);

  // Construct full URL
  const baseUrl = endpoint.replace(/\/$/, ''); // Remove trailing slash
  const cleanPath = imagePath.replace(/^\//, ''); // Remove leading slash

  return `${baseUrl}/${transformParams}${cleanPath}`;
}

export function buildTransformationString(transformations) {
  if (!transformations || Object.keys(transformations).length === 0) {
    return '';
  }

  const params = [];

  // Width
  if (transformations.width) {
    params.push(`w-${transformations.width}`);
  }

  // Height
  if (transformations.height) {
    params.push(`h-${transformations.height}`);
  }

  // Quality
  if (transformations.quality) {
    params.push(`q-${transformations.quality}`);
  }

  // Format
  if (transformations.format) {
    params.push(`f-${transformations.format}`);
  }

  // Crop
  if (transformations.crop) {
    params.push(`c-${transformations.crop}`);
  }

  // Focus
  if (transformations.focus) {
    params.push(`fo-${transformations.focus}`);
  }

  // Blur
  if (transformations.blur) {
    params.push(`bl-${transformations.blur}`);
  }

  return params.length > 0 ? `tr:${params.join(',')}/` : '';
}

// Predefined transformation helpers
export function getOptimizedImageUrl(imagePath, width = 800, quality = 80) {
  return getImageKitUrl(imagePath, {
    width,
    quality,
    format: 'auto'
  });
}

export function getThumbnailUrl(imagePath, width = 300, height = 200) {
  return getImageKitUrl(imagePath, {
    width,
    height,
    crop: 'at_max',
    quality: 80
  });
}
