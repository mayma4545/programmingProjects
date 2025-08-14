function isInt(val) {
    return /^\d+$/.test(val.trim());
}

function formatDateInput(input) {
    let value = input.value.replace(/[^\d]/g, '');
    if (value.length > 8) value = value.slice(0, 8);
    let mm = value.slice(0, 2);
    let dd = value.slice(2, 4);
    let yyyy = value.slice(4, 8);
    let formatted = '';
    if (value.length > 4) {
        formatted = mm + '/' + dd + '/' + yyyy;
    } else if (value.length > 2) {
        formatted = mm + '/' + dd;
    } else {
        formatted = mm;
    }
    input.value = formatted;
}

function parseDate(str) {
    // Expects MM/DD/YYYY
    const parts = str.split('/');
    if (parts.length !== 3) return null;
    const [mm, dd, yyyy] = parts.map(Number);
    if (!mm || !dd || !yyyy) return null;
    return new Date(yyyy, mm - 1, dd);
}

document.addEventListener('DOMContentLoaded', function() {
    const specialDates = document.getElementById('special-dates');
    const maleInput = document.getElementById('male-participants');
    const femaleInput = document.getElementById('female-participants');
    const startDate = document.getElementById('start-date');
    const endDate = document.getElementById('end-date');
    const dateWarning = document.getElementById('date-warning');

    // Store original placeholders
    const placeholders = {
        male: maleInput ? maleInput.placeholder : '',
        female: femaleInput ? femaleInput.placeholder : '',
        start: startDate ? startDate.placeholder : '',
        end: endDate ? endDate.placeholder : '',
        special: specialDates ? specialDates.placeholder : ''
    };

    // Helper to show/hide date warning
    function showDateWarning(msg) {
        if (dateWarning) {
            dateWarning.textContent = msg;
            dateWarning.style.display = msg ? 'block' : 'none';
        }
    }

    // --- Participant integer validation ---
    if (maleInput) {
        maleInput.addEventListener('input', function() {
            if (maleInput.value && !isInt(maleInput.value)) {
                maleInput.value = '';
                maleInput.placeholder = 'Please enter a valid number';
            } else {
                maleInput.placeholder = placeholders.male;
            }
        });
        maleInput.addEventListener('focus', function() {
            maleInput.placeholder = placeholders.male;
        });
    }
    if (femaleInput) {
        femaleInput.addEventListener('input', function() {
            if (femaleInput.value && !isInt(femaleInput.value)) {
                femaleInput.value = '';
                femaleInput.placeholder = 'Please enter a valid number';
            } else {
                femaleInput.placeholder = placeholders.female;
            }
        });
        femaleInput.addEventListener('focus', function() {
            femaleInput.placeholder = placeholders.female;
        });
    }

    // --- Date formatting and validation ---
    function handleDateInput(e) {
        // Only auto-format if type is text (legacy)
        if (e.target.type === 'text') {
            formatDateInput(e.target);
        }
        validateDateOrder();
    }
    function validateDateOrder() {
        if (startDate && endDate) {
            const start = parseDate(startDate.value);
            const end = parseDate(endDate.value);
            if (start && end && end < start) {
                showDateWarning('End date cannot be before start date.');
            } else {
                showDateWarning('');
            }
        }
    }
    if (startDate) {
        startDate.addEventListener('input', handleDateInput);
        startDate.addEventListener('blur', validateDateOrder);
        startDate.addEventListener('focus', function() {
            startDate.placeholder = placeholders.start;
        });
    }
    if (endDate) {
        endDate.addEventListener('input', handleDateInput);
        endDate.addEventListener('blur', validateDateOrder);
        endDate.addEventListener('focus', function() {
            endDate.placeholder = placeholders.end;
        });
    }

    // --- Special Dates free-form input and enable/disable logic ---
    // No validation: allow any text in specialDates
    if (specialDates) {
        specialDates.addEventListener('input', function() {
            updateDateFieldStates();
        });
        specialDates.addEventListener('focus', function() {
            specialDates.placeholder = placeholders.special;
        });
    }

    // --- Disable/enable logic for date and special date fields ---
    function updateDateFieldStates() {
        if (!specialDates || !startDate || !endDate) return;
        if (specialDates.value.trim() !== '') {
            startDate.disabled = true;
            endDate.disabled = true;
            startDate.value = '';
            endDate.value = '';
            showDateWarning('');
        } else {
            startDate.disabled = false;
            endDate.disabled = false;
        }
    }
    if (specialDates) {
        specialDates.addEventListener('input', updateDateFieldStates);
    }
    // Initial state
    updateDateFieldStates();

    // --- DateTime display on all pages ---
    function updateDateTime() {
        const dtElem = document.getElementById('datetime');
        if (!dtElem) return;
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        dtElem.textContent = now.toLocaleString(undefined, options);
    }
    setInterval(updateDateTime, 1000);
    updateDateTime();
});
