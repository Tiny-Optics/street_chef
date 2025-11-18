# Assets Directory Structure

This directory contains all static assets (images, logos, icons, etc.) for the StreetChef Eater app.

## Directory Structure

```
assets/
├── images/
│   ├── logos/              # App logos and branding
│   │   ├── streetchef-logo.png
│   │   ├── streetchef-logo-white.png
│   │   └── streetchef-icon.png
│   │
│   ├── onboarding/        # Onboarding screen images
│   │   ├── onboarding-1.jpg    # "Discover Deliciousness" screen
│   │   ├── onboarding-2.jpg    # "Order with Ease" screen
│   │   └── onboarding-3.jpg    # "Track & Enjoy" screen
│   │
│   ├── food/              # Food-related images
│   │   ├── pizza.jpg
│   │   ├── flatbread.jpg
│   │   └── ...
│   │
│   └── [other images]     # App icons, favicons, etc.
```

## Image Guidelines

### Onboarding Images
- **Format**: JPG or PNG
- **Recommended size**: 1080x1920px (9:16 aspect ratio for mobile)
- **File naming**: `onboarding-1.jpg`, `onboarding-2.jpg`, `onboarding-3.jpg`
- **Content**: High-quality food photography that matches the onboarding screen themes

### Logos
- **Format**: PNG with transparency
- **Recommended sizes**:
  - Logo: 512x512px or higher
  - Icon: 1024x1024px (for app icons)
- **Variants**: Consider creating light and dark versions if needed

### Food Images
- **Format**: JPG (for photos) or PNG (for illustrations)
- **Recommended size**: Varies by use case
- **Optimization**: Compress images for web/mobile to reduce bundle size

## Usage in Code

```typescript
// Import images
import onboardingImage1 from '@/assets/images/onboarding/onboarding-1.jpg';
import logo from '@/assets/images/logos/streetchef-logo.png';

// Use in components
<Image source={onboardingImage1} />
```

## Adding New Images

1. Place images in the appropriate subdirectory
2. Use descriptive, lowercase filenames with hyphens (e.g., `chef-profile.jpg`)
3. Optimize images before adding (use tools like TinyPNG or ImageOptim)
4. Update this README if you add new categories

## Current Placeholders

The onboarding screens currently use gradient placeholders. Replace them with actual food images:
- `onboarding-1.jpg` - Food discovery theme (flatbread, pizza, etc.)
- `onboarding-2.jpg` - Ordering theme (pizza slices, fries, etc.)
- `onboarding-3.jpg` - Tracking theme (pizza slice with cheese pull, etc.)

