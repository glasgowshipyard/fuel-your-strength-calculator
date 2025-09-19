# BMR/TDEE Calculator - Software Requirements Specification

## 1. Project Overview

### 1.1 Purpose
Create a standalone web application for calculating Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) for Steph Gaudreau's audience of athletic women over 40.

### 1.2 Scope
A single-page web application that provides accurate BMR and TDEE calculations using the Mifflin-St Jeor equation, with educational content aligned to Steph's brand philosophy.

### 1.3 Target Audience
- Primary: Athletic women over 40
- Secondary: Anyone interested in evidence-based metabolic calculations
- User knowledge level: Basic to intermediate understanding of fitness and nutrition

## 2. Brand Requirements

### 2.1 Brand Alignment
- **Message**: Emphasize proper fueling for strength and performance (not restriction/weight loss)
- **Tone**: Evidence-based, empowering, no-BS approach
- **Philosophy**: Challenge diet culture, promote eating enough for athletic performance

### 2.2 Visual Design Considerations
Based on actual analysis of stephgaudreau.com:

- **Current Issue**: Header gradient (blue to red) doesn't match Steph's actual brand aesthetic
- **Actual Brand Colors** (from her website):
  - Primary: Clean whites and soft neutrals
  - Text: Deep charcoal/dark gray (#2c2c2c or similar)
  - Accent: Likely warm, muted tones (appears to use subtle oranges/corals)
  - Background: Clean white with subtle neutral sections
- **Brand Aesthetic**: 
  - Clean, minimal, professional
  - Sophisticated rather than flashy
  - Evidence-based and trustworthy feeling
  - Warm but not overpowering
- **Typography**: Modern, clean sans-serif (appears to be a premium font family)
- **Layout**: Spacious, clean, professional layout with plenty of white space

### 2.3 Content Voice
- Professional but approachable
- Emphasize "fueling for performance" language
- Avoid diet culture terminology
- Include educational context about proper nutrition

## 3. Functional Requirements

### 3.1 Core Calculations

#### 3.1.1 BMR Calculation (Mifflin-St Jeor Equation)
- **For Women**: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
- **For Men**: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5
- **Accuracy**: Round to nearest whole number
- **Validation**: All inputs must be positive numbers within reasonable ranges

#### 3.1.2 TDEE Calculation
- **Formula**: TDEE = BMR × Activity Multiplier
- **Activity Levels**:
  - 1.2: Sedentary
  - 1.375: Lightly Active  
  - 1.55: Moderately Active (default/recommended)
  - 1.725: Very Active
  - 1.9: Extremely Active

### 3.2 Input Requirements

#### 3.2.1 Personal Information Form
- **Gender**: Dropdown (Female, Male)
- **Age**: Numeric input (10-120 years)
- **Weight**: Numeric input with unit toggle (lbs/kg)
- **Height**: Dual input system (feet/inches OR cm)

#### 3.2.2 Unit Conversion Support
- **Weight Conversion**: 
  - Pounds to kg: divide by 2.2
  - Display conversion help
- **Height Conversion**: 
  - Feet/inches to cm: (feet × 12 + inches) × 2.54
  - Display conversion examples

#### 3.2.3 Input Validation
- All fields required before calculation
- Numeric validation with appropriate ranges
- Real-time feedback for invalid inputs
- Clear error messages

### 3.3 Activity Level Selection

#### 3.3.1 Detailed Activity Descriptions
Each activity level must include:
- **Multiplier value**
- **Descriptive title**
- **Detailed explanation**
- **Step count ranges**
- **Real-world examples**

#### 3.3.2 Activity Level Details
```
1.2 - Sedentary
- Desk job with minimal movement
- No regular exercise or very light activity only
- Less than 3,000 steps per day
- Example: Office worker who doesn't exercise

1.375 - Lightly Active
- Light exercise 1-3 days per week
- Some walking or light recreational activities
- 3,000-7,500 steps per day
- Example: Occasional yoga class, weekend walks

1.55 - Moderately Active (HIGHLIGHTED as most common)
- Most recreational athletes fall here
- Moderate exercise 3-5 days per week
- Strength training 2-3x/week + some cardio
- 7,500-10,000 steps per day
- Example: Regular gym-goer, recreational runner

1.725 - Very Active
- Hard exercise 6-7 days per week
- Daily structured training sessions
- High intensity or long duration workouts
- 10,000+ steps per day
- Example: Competitive athlete, training 6+ hours/week

1.9 - Extremely Active
- Very hard exercise 2+ times per day
- Professional or elite athlete training
- Physical job + intense training
- Example: Marathon training, CrossFit competitor
```

## 4. User Interface Requirements

### 4.1 Layout Structure
- **Header Section**: Title, subtitle, branding
- **Input Section**: Two-column grid (personal info + activity level)
- **Results Section**: Prominent display of BMR and TDEE
- **Educational Section**: Activity level explanations
- **Footer Section**: Disclaimers and additional info

### 4.2 Responsive Design
- **Desktop**: Two-column layout for inputs
- **Tablet**: Maintain two-column where space allows
- **Mobile**: Single column, stacked layout
- **Breakpoint**: 768px for mobile transition

### 4.3 Interactive Elements
- **Unit toggles**: Active state visual feedback
- **Calculate buttons**: Clear call-to-action styling
- **Results display**: Prominent, easy-to-read values
- **Auto-calculation**: TDEE updates when activity level changes

### 4.4 Visual Feedback
- **Input focus states**: Clear visual indication
- **Validation errors**: Non-intrusive error display
- **Loading states**: If needed for calculations
- **Success states**: Highlighted results

## 5. Content Requirements

### 5.1 Educational Content

#### 5.1.1 Results Interpretation
Include explanation box with results:
- "Your TDEE represents the calories you need to maintain your current weight and energy levels"
- "For athletic women focused on strength and performance, this is your starting point for proper fueling"
- "Remember: eating enough is crucial for building muscle, maintaining energy, and supporting recovery"

#### 5.1.2 Disclaimer Content
- Acknowledge individual variation in metabolic rates
- Note factors affecting metabolism (genetics, muscle mass, hormones, medical conditions)
- Recommend consultation with qualified professionals
- Emphasize results are estimates and starting points

### 5.2 Conversion Helpers
- Real-time conversion assistance
- Example calculations
- Clear formatting and explanations

## 6. Technical Requirements

### 6.1 Frontend Technology
- **HTML5**: Semantic markup, accessibility compliant
- **CSS3**: Modern styling, CSS Grid/Flexbox, custom properties
- **JavaScript (ES6+)**: Vanilla JS, no framework dependencies
- **Icons**: Font Awesome or similar icon library

### 6.2 Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement approach

### 6.3 Performance Requirements
- **Load time**: Under 2 seconds on 3G connection
- **File size**: Optimized assets, minimal external dependencies
- **Responsiveness**: Smooth interactions, no lag

### 6.4 Deployment Requirements
- **Static site**: No server-side dependencies
- **Git-compatible**: Version control ready
- **Cloudflare-ready**: Optimized for CDN deployment
- **SEO-friendly**: Proper meta tags, semantic HTML

## 7. Accessibility Requirements

### 7.1 WCAG 2.1 Compliance
- **Level AA compliance** minimum
- **Keyboard navigation**: All interactive elements accessible
- **Screen reader support**: Proper ARIA labels and structure
- **Color contrast**: Minimum 4.5:1 ratio for normal text

### 7.2 Usability Features
- **Clear focus indicators**
- **Error handling**: Descriptive error messages
- **Form labels**: Properly associated with inputs
- **Semantic HTML**: Proper heading hierarchy

## 8. Testing Requirements

### 8.1 Calculation Accuracy
- **Test cases**: Verify against known BMR/TDEE calculations
- **Edge cases**: Test boundary values and invalid inputs
- **Unit conversions**: Verify accuracy of conversion formulas

### 8.2 User Experience Testing
- **Mobile testing**: Various screen sizes and orientations
- **Browser testing**: Cross-browser compatibility
- **Accessibility testing**: Screen reader and keyboard navigation

## 9. Success Criteria

### 9.1 Functional Success
- [ ] Accurate BMR calculations using Mifflin-St Jeor equation
- [ ] Proper TDEE calculation with activity multipliers
- [ ] Reliable unit conversions (lbs/kg, ft-in/cm)
- [ ] Input validation and error handling
- [ ] Responsive design across all devices

### 9.2 User Experience Success
- [ ] Intuitive, single-page workflow
- [ ] Clear, educational content aligned with brand
- [ ] Fast loading and smooth interactions
- [ ] Accessible to users with disabilities
- [ ] Professional appearance matching brand standards

### 9.3 Brand Alignment Success
- [ ] Messaging emphasizes performance fueling (not restriction)
- [ ] Visual design reflects professional fitness brand
- [ ] Content tone matches Steph's evidence-based approach
- [ ] Educational value adds to user understanding

## 10. Future Enhancement Considerations

### 10.1 Potential Additions
- **Body composition factors**: Adjustments for muscle mass
- **Goal-specific recommendations**: Cutting, maintenance, gaining
- **Macro calculations**: Protein, carb, fat breakdowns
- **Progress tracking**: Save and compare calculations over time

### 10.2 Integration Possibilities
- **Email capture**: Newsletter signup integration
- **Social sharing**: Share results functionality
- **Analytics**: Usage tracking and optimization
- **Mobile app**: Native app version

## 11. File Structure

```
bmr-calculator/
├── index.html              # Main application file
├── assets/
│   ├── css/
│   │   └── styles.css      # Main stylesheet
│   ├── js/
│   │   └── calculator.js   # JavaScript functionality
│   └── images/             # Any required images/icons
├── README.md               # Project documentation
└── .gitignore             # Git ignore file
```

## 12. Development Notes for Claude Code

### 12.1 Implementation Priorities
1. **Core calculation accuracy** - Most critical requirement
2. **Mobile responsiveness** - Primary user experience need
3. **Brand alignment** - Visual and content consistency
4. **Accessibility** - Legal and ethical requirement
5. **Performance** - User satisfaction factor

### 12.2 Code Quality Standards
- **Clean, commented code** for maintainability
- **Modular JavaScript functions** for testability
- **CSS custom properties** for easy brand updates
- **Semantic HTML** for accessibility and SEO
- **Progressive enhancement** for broad compatibility

### 12.3 Testing Checklist
Based on stephgaudreau.com analysis:

**Recommended Color Palette:**
```css
:root {
  --primary-color: #2c2c2c;        /* Dark charcoal for text/headers */
  --secondary-color: #e67e22;       /* Warm orange/coral for accents */
  --background-color: #ffffff;      /* Clean white background */
  --card-background: #fafafa;       /* Very light gray for cards */
  --border-color: #e1e8ed;         /* Light gray for borders */
  --success-color: #27ae60;         /* Green for positive feedback */
  --text-light: #7f8c8d;          /* Gray for secondary text */
}
```

**Header Design:**
- Replace gradient with clean, minimal design
- Use white background with subtle shadow/border
- Incorporate warm accent color sparingly
- Focus on typography hierarchy over color
- [ ] Calculate example BMR/TDEE manually and verify results
- [ ] Test all unit conversion calculations
- [ ] Verify responsive breakpoints
- [ ] Test form validation edge cases
- [ ] Check accessibility with screen reader
- [ ] Validate HTML and CSS
- [ ] Test in multiple browsers

This specification provides a comprehensive foundation for implementing the BMR/TDEE calculator with Claude Code while ensuring brand alignment and technical excellence.