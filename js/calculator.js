class BMRCalculator {
    constructor() {
        this.form = document.getElementById('calculatorForm');
        this.results = document.getElementById('results');
        this.initializeEventListeners();
        this.initializeUnitToggles();
    }

    initializeEventListeners() {
        this.form.addEventListener('submit', this.handleSubmit.bind(this));
        
        // Real-time calculation updates
        const inputs = this.form.querySelectorAll('input, select');
        inputs.forEach(input => {
            input.addEventListener('input', this.handleInputChange.bind(this));
            input.addEventListener('change', this.handleInputChange.bind(this));
        });

        // Weight input for real-time conversion
        document.getElementById('weight').addEventListener('input', this.updateWeightConversion.bind(this));
        
        // Height inputs for real-time conversion
        document.getElementById('feet').addEventListener('input', this.updateHeightConversion.bind(this));
        document.getElementById('inches').addEventListener('input', this.updateHeightConversion.bind(this));
        document.getElementById('cm').addEventListener('input', this.updateHeightConversion.bind(this));
    }

    initializeUnitToggles() {
        // Weight unit toggle
        const weightToggles = document.querySelectorAll('[data-unit="lbs"], [data-unit="kg"]');
        weightToggles.forEach(toggle => {
            toggle.addEventListener('click', this.handleWeightUnitToggle.bind(this));
        });

        // Height unit toggle
        const heightToggles = document.querySelectorAll('[data-unit="imperial"], [data-unit="metric"]');
        heightToggles.forEach(toggle => {
            toggle.addEventListener('click', this.handleHeightUnitToggle.bind(this));
        });
    }

    handleWeightUnitToggle(e) {
        e.preventDefault();
        const clickedUnit = e.target.dataset.unit;
        const weightInput = document.getElementById('weight');
        const currentValue = parseFloat(weightInput.value);
        
        // Update active states
        document.querySelectorAll('[data-unit="lbs"], [data-unit="kg"]').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        // Convert existing value if present
        if (currentValue && currentValue > 0) {
            if (clickedUnit === 'kg' && !e.target.classList.contains('was-kg')) {
                // Converting from lbs to kg
                weightInput.value = (currentValue / 2.2).toFixed(1);
            } else if (clickedUnit === 'lbs' && !e.target.classList.contains('was-lbs')) {
                // Converting from kg to lbs
                weightInput.value = (currentValue * 2.2).toFixed(1);
            }
        }

        this.updateWeightConversion();
        this.handleInputChange();
    }

    handleHeightUnitToggle(e) {
        e.preventDefault();
        const clickedUnit = e.target.dataset.unit;
        const imperialInputs = document.getElementById('heightImperial');
        const metricInputs = document.getElementById('heightMetric');
        
        // Update active states
        document.querySelectorAll('[data-unit="imperial"], [data-unit="metric"]').forEach(btn => {
            btn.classList.remove('active');
        });
        e.target.classList.add('active');

        // Show/hide appropriate inputs
        if (clickedUnit === 'metric') {
            imperialInputs.style.display = 'none';
            metricInputs.style.display = 'block';
            
            // Convert existing values if present
            const feet = parseInt(document.getElementById('feet').value) || 0;
            const inches = parseInt(document.getElementById('inches').value) || 0;
            if (feet > 0) {
                const totalCm = Math.round((feet * 12 + inches) * 2.54);
                document.getElementById('cm').value = totalCm;
            }
        } else {
            imperialInputs.style.display = 'block';
            metricInputs.style.display = 'none';
            
            // Convert existing values if present
            const cm = parseInt(document.getElementById('cm').value) || 0;
            if (cm > 0) {
                const totalInches = Math.round(cm / 2.54);
                const feet = Math.floor(totalInches / 12);
                const inches = totalInches % 12;
                document.getElementById('feet').value = feet;
                document.getElementById('inches').value = inches;
            }
        }

        this.updateHeightConversion();
        this.handleInputChange();
    }

    updateWeightConversion() {
        const weightInput = document.getElementById('weight');
        const conversionDiv = document.getElementById('weightConversion');
        const activeUnit = document.querySelector('[data-unit="lbs"].active, [data-unit="kg"].active').dataset.unit;
        const value = parseFloat(weightInput.value);

        if (value && value > 0) {
            if (activeUnit === 'lbs') {
                const kg = (value / 2.2).toFixed(1);
                conversionDiv.textContent = `≈ ${kg} kg`;
            } else {
                const lbs = (value * 2.2).toFixed(1);
                conversionDiv.textContent = `≈ ${lbs} lbs`;
            }
        } else {
            conversionDiv.textContent = '';
        }
    }

    updateHeightConversion() {
        const conversionDiv = document.getElementById('heightConversion');
        const activeUnit = document.querySelector('[data-unit="imperial"].active, [data-unit="metric"].active').dataset.unit;

        if (activeUnit === 'imperial') {
            const feet = parseInt(document.getElementById('feet').value) || 0;
            const inches = parseInt(document.getElementById('inches').value) || 0;
            if (feet > 0) {
                const totalCm = Math.round((feet * 12 + inches) * 2.54);
                conversionDiv.textContent = `≈ ${totalCm} cm`;
            } else {
                conversionDiv.textContent = '';
            }
        } else {
            const cm = parseInt(document.getElementById('cm').value) || 0;
            if (cm > 0) {
                const totalInches = Math.round(cm / 2.54);
                const feet = Math.floor(totalInches / 12);
                const inches = totalInches % 12;
                conversionDiv.textContent = `≈ ${feet}'${inches}"`;
            } else {
                conversionDiv.textContent = '';
            }
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        if (this.validateForm()) {
            this.calculateAndDisplayResults();
        }
    }

    handleInputChange() {
        // Auto-calculate if form is complete
        if (this.isFormComplete()) {
            this.calculateAndDisplayResults();
        }
    }

    validateForm() {
        const formData = this.getFormData();
        const errors = [];

        // Validate required fields
        if (!formData.gender) errors.push('Please select your gender');
        if (!formData.age || formData.age < 10 || formData.age > 120) errors.push('Please enter a valid age (10-120 years)');
        if (!formData.weight || formData.weight <= 0) errors.push('Please enter a valid weight');
        if (!formData.heightCm || formData.heightCm < 91 || formData.heightCm > 244) errors.push('Please enter a valid height');
        if (!formData.activityLevel) errors.push('Please select your activity level');

        // Display errors or clear them
        this.displayValidationErrors(errors);
        
        return errors.length === 0;
    }

    displayValidationErrors(errors) {
        // Remove existing error displays
        document.querySelectorAll('.input-error').forEach(el => el.remove());

        if (errors.length > 0) {
            const firstInput = this.form.querySelector('input, select');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'input-error';
            errorDiv.innerHTML = errors.map(error => `<p>${error}</p>`).join('');
            firstInput.parentNode.insertBefore(errorDiv, firstInput);
        }
    }

    isFormComplete() {
        const formData = this.getFormData();
        return formData.gender && formData.age && formData.weight && formData.heightCm && formData.activityLevel;
    }

    getFormData() {
        const gender = document.getElementById('gender').value;
        const age = parseInt(document.getElementById('age').value) || 0;
        const activityLevel = parseFloat(document.querySelector('input[name="activity"]:checked')?.value) || 0;
        
        // Get weight in kg
        const weightValue = parseFloat(document.getElementById('weight').value) || 0;
        const weightUnit = document.querySelector('[data-unit="lbs"].active, [data-unit="kg"].active').dataset.unit;
        const weight = weightUnit === 'lbs' ? weightValue / 2.2 : weightValue;

        // Get height in cm
        let heightCm = 0;
        const heightUnit = document.querySelector('[data-unit="imperial"].active, [data-unit="metric"].active').dataset.unit;
        
        if (heightUnit === 'imperial') {
            const feet = parseInt(document.getElementById('feet').value) || 0;
            const inches = parseInt(document.getElementById('inches').value) || 0;
            heightCm = (feet * 12 + inches) * 2.54;
        } else {
            heightCm = parseInt(document.getElementById('cm').value) || 0;
        }

        return {
            gender,
            age,
            weight,
            heightCm,
            activityLevel
        };
    }

    calculateBMR(gender, weight, height, age) {
        // Mifflin-St Jeor Equation
        // For Women: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) - 161
        // For Men: BMR = (10 × weight in kg) + (6.25 × height in cm) - (5 × age in years) + 5
        
        const baseBMR = (10 * weight) + (6.25 * height) - (5 * age);
        
        if (gender === 'female') {
            return Math.round(baseBMR - 161);
        } else {
            return Math.round(baseBMR + 5);
        }
    }

    calculateTDEE(bmr, activityLevel) {
        return Math.round(bmr * activityLevel);
    }

    calculateAndDisplayResults() {
        const formData = this.getFormData();
        
        if (!this.isFormComplete()) {
            return;
        }

        const bmr = this.calculateBMR(formData.gender, formData.weight, formData.heightCm, formData.age);
        const tdee = this.calculateTDEE(bmr, formData.activityLevel);

        // Display results
        document.getElementById('bmrValue').textContent = bmr.toLocaleString();
        document.getElementById('tdeeValue').textContent = tdee.toLocaleString();
        
        this.results.style.display = 'block';
        this.results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BMRCalculator();
});