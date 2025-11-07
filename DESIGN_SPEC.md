# BHW (Barangay Health Worker) System Design Specification

## Overview
A comprehensive, professional medical dashboard system designed for barangay health workers to manage community health data, monitor patient care, and access critical health information.

## Design Philosophy
- **Medical Professionalism**: Clean, clinical aesthetic with medical-grade reliability
- **Accessibility**: Intuitive navigation and clear information hierarchy
- **Data-Driven**: Visual emphasis on health metrics and trends
- **Responsive**: Optimized for tablets and mobile devices used in field work
- **Trustworthy**: Consistent branding and professional medical standards

## Color Palette

### Primary Colors
- **Medical Green**: `#96A78D` (Primary actions, headers, accents)
- **Deep Green**: `#7A8B69` (Secondary elements, borders)
- **Light Green**: `#B6CEB4` (Backgrounds, cards, hover states)
- **Mint Green**: `#D9E9CF` (Highlights, success states)

### Neutral Colors
- **Pure White**: `#FFFFFF` (Card backgrounds, content areas)
- **Off White**: `#F8F9FA` (Page backgrounds)
- **Light Gray**: `#F0F0F0` (Secondary backgrounds)
- **Medium Gray**: `#6C757D` (Secondary text, icons)
- **Dark Gray**: `#343A40` (Primary text, headings)

### Status Colors
- **Success**: `#28A745` (Completed tasks, positive trends)
- **Warning**: `#FFC107` (Alerts, moderate risks)
- **Danger**: `#DC3545` (Critical alerts, high-risk situations)
- **Info**: `#17A2B8` (Information, neutral states)

## Typography

### Font Family
- **Primary**: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- **Fallback**: System UI fonts for optimal performance

### Font Sizes
- **H1 Headers**: 2.2rem (35px) - Page titles
- **H2 Headers**: 1.8rem (29px) - Section headers
- **H3 Headers**: 1.4rem (22px) - Card titles, major subsections
- **H4 Headers**: 1.2rem (19px) - Minor subsections
- **Body Large**: 1.1rem (18px) - Primary content
- **Body Regular**: 1rem (16px) - Standard text
- **Body Small**: 0.9rem (14px) - Secondary information
- **Captions**: 0.8rem (13px) - Metadata, timestamps

### Font Weights
- **Light**: 300 - Secondary text
- **Regular**: 400 - Body text
- **Medium**: 500 - Emphasis
- **Semi-Bold**: 600 - Buttons, labels
- **Bold**: 700 - Headings, important data

## Layout & Grid System

### Container Widths
- **Mobile**: 100% (320px minimum)
- **Tablet**: 768px
- **Desktop**: 1200px maximum
- **Large Desktop**: 1400px maximum

### Grid Columns
- **Mobile**: 1 column
- **Tablet**: 2-3 columns
- **Desktop**: 3-4 columns
- **Large**: 4-6 columns

### Spacing Scale
- **xs**: 0.25rem (4px)
- **sm**: 0.5rem (8px)
- **md**: 1rem (16px)
- **lg**: 1.5rem (24px)
- **xl**: 2rem (32px)
- **xxl**: 3rem (48px)
- **xxxl**: 4rem (64px)

## Component Design

### Navigation Header
```
┌─────────────────────────────────────────────────┐
│ [Logo] Barangay Health Worker Medical Dashboard │
├─────────────────────────────────────────────────┤
│ [🏠] [👥] [💉] [👶] [📊] [⚙️] [🚪] │
└─────────────────────────────────────────────────┘
```
- Fixed header with shadow
- Icon + text navigation items
- Hover effects with green gradient
- Responsive collapse on mobile

### Dashboard Cards
```
┌─────────────────────────────────┐
│         [Icon]                  │
│   Card Title                    │
│   ┌─────────────────┐          │
│   │   Large Value   │          │
│   │   +5% ↑         │          │
│   └─────────────────┘          │
└─────────────────────────────────┘
```
- White background with subtle shadow
- Green accent border on top
- Icon positioned top-left
- Trend indicators with arrows
- Hover lift effect

### Data Analytics Section
```
┌─────────────────────────────────────────────────┐
│ 📊 Data Analytics                              │
├─────────────────────────────────────────────────┤
│ ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ │
│ │ BMI Dist.   │ │ BP Trends   │ │ Vacc. Cov.  │ │
│ │ [Chart]     │ │ [Chart]     │ │ [Chart]     │ │
│ └─────────────┘ └─────────────┘ └─────────────┘ │
└─────────────────────────────────────────────────┘
```

### Tabbed Interface (Patient Enrollment Trends)
```
┌─────────────────────────────────────────────────┐
│ 📈 Patient Enrollment Trends                   │
├─────┬─────┬─────┬───────────────────────────────┤
│Daily│Month│Year│                               │
├─────┴─────┴─────┼───────────────────────────────┤
│                │ [Interactive Chart Area]      │
│                │                               │
│                │                               │
└────────────────┴───────────────────────────────┘
```

### Medical Records Table
```
┌─────────────────────────────────────────────────┐
│ 🏥 Barangay Health Records                      │
├─────────────────────────────────────────────────┤
│ Search: [_________________] Filter: [▼]        │
├─────────────────────────────────────────────────┤
│┌───────────────────────────────────────────────┐│
││ [📋] General Consultation - 2023-10-15        ││
││ Patient: Maria Santos                         ││
││ Chief Complaint: Fever and cough              ││
││ Diagnosis: Upper Respiratory Tract Infection  ││
││ [👁️ View] [✏️ Edit]                           ││
│└───────────────────────────────────────────────┘│
└─────────────────────────────────────────────────┘
```

## Iconography

### Medical Icons (FontAwesome)
- **Dashboard**: `fa-tachometer-alt` (Speedometer)
- **Patients**: `fa-users` (People group)
- **Immunization**: `fa-syringe` (Medical syringe)
- **Prenatal**: `fa-baby` (Baby)
- **Reports**: `fa-chart-line` (Line chart)
- **Settings**: `fa-cog` (Gear)
- **Records**: `fa-file-medical` (Medical file)
- **City Data**: `fa-city` (City skyline)
- **Disease**: `fa-virus` (Virus)
- **Mortality**: `fa-heartbeat` (Heartbeat)
- **AI**: `fa-brain` (Brain)

### Status Icons
- **Active**: `fa-circle` (Green dot)
- **Inactive**: `fa-circle` (Gray dot)
- **Alert**: `fa-exclamation-triangle` (Warning triangle)
- **Success**: `fa-check-circle` (Check circle)
- **Error**: `fa-times-circle` (X circle)

## Interactive Elements

### Buttons
- **Primary**: Green gradient background, white text
- **Secondary**: White background, green border, green text
- **Danger**: Red background, white text
- **Disabled**: Gray background, gray text

### Form Elements
- **Input Fields**: White background, green focus border
- **Select Dropdowns**: White background, green accent
- **Checkboxes**: Green checkmark when selected
- **Radio Buttons**: Green dot when selected

### Hover Effects
- **Cards**: Lift up 5px, enhanced shadow
- **Buttons**: Darken background, scale 1.02x
- **Links**: Green underline animation
- **Icons**: Slight rotation or color change

## Responsive Design

### Mobile (320px - 767px)
- Single column layout
- Collapsible navigation menu
- Stacked cards and charts
- Touch-friendly button sizes (44px minimum)
- Horizontal scrolling for data tables

### Tablet (768px - 1023px)
- 2-column grid for cards
- Side navigation visible
- Compact data tables
- Medium-sized touch targets

### Desktop (1024px+)
- Multi-column layouts
- Full navigation bar
- Expanded data visualizations
- Hover interactions enabled

## Data Visualization

### Chart Types
- **Line Charts**: Patient enrollment trends over time
- **Bar Charts**: Disease distribution, vaccination coverage
- **Pie Charts**: Demographic breakdowns
- **Progress Bars**: Medication adherence, health indicators

### Chart Styling
- **Colors**: Medical green palette
- **Grid Lines**: Light gray, subtle
- **Data Points**: Green circles with hover tooltips
- **Animations**: Smooth transitions on data updates

## Accessibility Features

### WCAG 2.1 AA Compliance
- **Color Contrast**: 4.5:1 minimum for text
- **Focus Indicators**: Visible focus rings on interactive elements
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels and roles
- **Alt Text**: Descriptive alt text for all images

### Medical-Specific Accessibility
- **High Contrast Mode**: Enhanced contrast for visually impaired users
- **Large Text Option**: Scalable text for low vision
- **Color Blind Friendly**: Patterns and shapes supplement color coding
- **Emergency Access**: Quick access to critical alerts

## Performance Considerations

### Loading Optimization
- **Lazy Loading**: Images and charts load as needed
- **Minified Assets**: Compressed CSS and JavaScript
- **CDN Resources**: FontAwesome and other libraries from CDN
- **Caching Strategy**: Appropriate cache headers for static assets

### Mobile Performance
- **Touch Optimization**: 300ms tap delay removal
- **Smooth Scrolling**: Hardware-accelerated animations
- **Battery Friendly**: Efficient JavaScript execution

## Security & Privacy Design

### Data Protection Visual Cues
- **Lock Icons**: Indicate encrypted data
- **Privacy Badges**: HIPAA compliance indicators
- **Access Levels**: Visual indicators for data sensitivity
- **Audit Trails**: Activity logging displays

### User Authentication UI
- **Secure Login Form**: Medical-grade security styling
- **Biometric Options**: Fingerprint/TouchID integration
- **Session Management**: Clear session timeout warnings

## Future Enhancements

### Planned Features
- **Dark Mode**: Low-light medical environments
- **Offline Mode**: Critical data access without internet
- **Multi-language**: Local dialect support
- **Voice Commands**: Hands-free operation
- **Real-time Alerts**: Push notifications for critical events

This design specification provides a comprehensive framework for a professional, medical-grade health management system that prioritizes usability, accessibility, and data security while maintaining the clinical standards expected in healthcare environments.
