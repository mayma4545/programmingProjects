// Client-side validation for details form before proceeding to photo upload
window.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (!form) return;
    form.addEventListener('submit', function(e) {
        let valid = true;
        let firstInvalid = null;
        // Required fields: start-date, end-date, special-dates, title, venue, personnel, beneficiary, at least one participant
        const startDate = document.getElementById('start-date');
        const endDate = document.getElementById('end-date');
        const specialDates = document.getElementById('special-dates');
        const inputs = form.querySelectorAll('.details-input.details-full');
        const male = document.getElementById('male-participants');
        const female = document.getElementById('female-participants');
        const startFilled = startDate && startDate.value.trim();
        const endFilled = endDate && endDate.value.trim();
        const specialFilled = specialDates && specialDates.value.trim();
        if (!((startFilled && endFilled) || specialFilled)) {
            valid = false;
            startDate.style.borderColor = '#d32f2f';
            endDate.style.borderColor = '#d32f2f';
            specialDates.style.borderColor = '#d32f2f';
            firstInvalid = firstInvalid || startDate;
        } else {
            startDate.style.borderColor = '';
            endDate.style.borderColor = '';
            specialDates.style.borderColor = '';
        }
        inputs.forEach(input => {
            if (
                (input === specialDates && startFilled && endFilled) ||
                ((input === startDate || input === endDate) && specialFilled)
            ) {
                input.style.borderColor = '';
                return; 
            }
            if (!input.value.trim()) {
                valid = false;
                input.style.borderColor = '#d32f2f';
                firstInvalid = firstInvalid || input;
            } else {
                input.style.borderColor = '';
            }
        });

        if ((!male.value.trim() || isNaN(male.value)) && (!female.value.trim() || isNaN(female.value))) {
            valid = false;
            male.style.borderColor = '#d32f2f';
            female.style.borderColor = '#d32f2f';
            firstInvalid = firstInvalid || male;
        } else {
            male.style.borderColor = '';
            female.style.borderColor = '';
        }
        if (!valid) {
            e.preventDefault();
            alert('Please fill out all required fields before proceeding to photo submission.');
            if (firstInvalid) firstInvalid.focus();
        }
    });

    const textInputs = form.querySelectorAll('input[type="text"]');
    textInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (input === document.querySelector('input[placeholder*="P. Dela Cruz"]')) return;
            input.value = input.value.toUpperCase();
        });
    });

    const personnelInput = form.querySelector('input[placeholder*="P. Dela Cruz"]');
    if (personnelInput) {
        const initialsPattern = /^[A-Z]\.\s+[A-Z][a-z]+$/i;
        personnelInput.addEventListener('input', function() {
            let val = personnelInput.value.trim();
            const wordCount = val.split(/\s+/).length;
            if (/^[A-Za-z]+\s+[A-ZaZ]+$/.test(val) && wordCount === 2) {
                const parts = val.split(/\s+/);
                personnelInput.value = parts[0][0].toUpperCase() + '. ' + parts[1][0].toUpperCase() + parts[1].slice(1).toLowerCase();
                personnelInput.placeholder = 'ex. P. Dela Cruz';
            } else if (initialsPattern.test(val) && wordCount === 2) {
                personnelInput.placeholder = 'ex. P. Dela Cruz';
            } else if (val.length > 0) {
                personnelInput.placeholder = 'wrong credentials';
            } else {
                personnelInput.placeholder = 'ex. P. Dela Cruz';
            }
        });
        personnelInput.addEventListener('focus', function() {
            personnelInput.placeholder = 'ex. P. Dela Cruz';
        });
    }
});
