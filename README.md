# BMR & TDEE Calculator

A professional web application for calculating Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE), designed for athletic women over 40. Built with a focus on performance fueling rather than restriction.

## 🎯 Features

- **Accurate BMR calculations** using the Mifflin-St Jeor equation
- **Smart unit conversions** with real-time display (lbs/kg, ft-in/cm)
- **Activity level selection** with detailed descriptions and recommendations
- **Responsive design** optimized for all devices
- **Real-time calculation** as users input data
- **Accessibility compliant** (WCAG 2.1 AA)
- **Performance-focused messaging** aligned with evidence-based nutrition

## 🚀 Live Demo

[View Calculator](https://your-domain.pages.dev) *(Update with your Cloudflare Pages URL)*

## 📱 Screenshots

### Desktop View
Clean, professional interface with two-column layout for optimal user experience.

### Mobile View
Responsive single-column design that maintains full functionality on mobile devices.

## 🧮 Calculation Details

### BMR (Basal Metabolic Rate)
Uses the Mifflin-St Jeor equation for accuracy:
- **Women**: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) - 161
- **Men**: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age) + 5

### TDEE (Total Daily Energy Expenditure)
Calculates total energy needs: **TDEE = BMR × Activity Multiplier**

#### Activity Levels:
- **1.2** - Sedentary (desk job, minimal movement)
- **1.375** - Lightly Active (light exercise 1-3x/week)
- **1.55** - Moderately Active (regular exercise 3-5x/week) *[Recommended]*
- **1.725** - Very Active (hard exercise 6-7x/week)
- **1.9** - Extremely Active (elite athlete level)

## 🎨 Brand Alignment

### Visual Design
- **Colors**: Clean whites, professional grays, warm orange accents
- **Typography**: Modern, clean sans-serif fonts
- **Layout**: Spacious, minimal design with plenty of white space
- **Aesthetic**: Professional, trustworthy, evidence-based feel

### Messaging Philosophy
- Emphasizes **proper fueling for performance**
- Avoids diet culture terminology
- Promotes **eating enough** for athletic performance
- Evidence-based, no-BS approach
- Empowering tone for athletic women

## 🛠️ Technical Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with custom properties and CSS Grid
- **Vanilla JavaScript**: No framework dependencies
- **Progressive Enhancement**: Works without JavaScript
- **Mobile-First**: Responsive design approach

## 📁 Project Structure

```
fuel-your-strength-calculator/
├── index.html                 # Main application file
├── css/
│   └── styles.css            # Main stylesheet with brand colors
├── js/
│   └── calculator.js         # Calculation logic and interactions
├── README.md                 # Project documentation
├── bmr-calculator-srs.md     # Software Requirements Specification
└── .gitignore               # Git ignore file
```

## 🚀 Deployment

### Cloudflare Pages
This project is optimized for Cloudflare Pages deployment:

1. Connect your GitHub repository to Cloudflare Pages
2. Set build command: *None required* (static site)
3. Set output directory: `/` (root)
4. Deploy automatically on git push

### Local Development
```bash
# Clone the repository
git clone [your-repo-url]
cd fuel-your-strength-calculator

# Serve locally (Python 3)
python3 -m http.server 8000

# Or with Node.js
npx serve .

# Open http://localhost:8000
```

## ✅ Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- iOS Safari
- Chrome Mobile

## ♿ Accessibility Features

- **WCAG 2.1 AA compliant**
- Proper semantic HTML structure
- Keyboard navigation support
- Screen reader optimized
- High contrast mode support
- Focus indicators for all interactive elements
- Proper ARIA labels and descriptions

## 🧪 Testing

### Manual Testing Checklist
- [ ] BMR calculations accuracy verified
- [ ] Unit conversions working correctly
- [ ] Form validation functioning
- [ ] Responsive design on all screen sizes
- [ ] Accessibility with screen readers
- [ ] Cross-browser compatibility

### Test Cases
```javascript
// Example BMR calculations for verification:
// Female, 30 years, 70kg, 170cm = 1,452 calories
// Male, 30 years, 80kg, 180cm = 1,780 calories
```

## 🔄 Version History

### v1.0.0 (Current)
- Initial release
- Core BMR/TDEE calculation functionality
- Responsive design implementation
- Brand-aligned styling
- Accessibility compliance

## 📝 License

This project is created for Steph Gaudreau's brand and audience. All rights reserved.

## 🤝 Contributing

This is a brand-specific tool. For suggestions or issues, please contact the development team.

## 📞 Support

For technical issues or questions about the calculator, please refer to the disclaimer information within the application.

---

**Built with ❤️ for athletic women who fuel their strength**