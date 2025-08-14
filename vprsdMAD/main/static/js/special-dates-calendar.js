// Flatpickr multi-date calendar for special dates
// Requires flatpickr to be loaded in the template

document.addEventListener('DOMContentLoaded', function() {
    if (window.flatpickr) {
        var specialDatesInput = document.getElementById('special-dates');
        function backendToPretty(str) {
            // Converts '2025-01-01,2025-01-02' to 'January 1, 2, 2025'
            if (!str || !/^\d{4}-\d{2}-\d{2}/.test(str)) return str;
            var dates = str.split(',').map(s => new Date(s));
            if (!dates.length) return str;
            const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            const year = dates[0].getFullYear();
            const month = months[dates[0].getMonth()];
            const days = dates.map(d => d.getDate()).sort((a,b)=>a-b);
            const uniqueDays = [...new Set(days)];
            return `${month} ${uniqueDays.join(", ")}, ${year}`;
        }
        // On page load, force pretty string
        if (specialDatesInput && specialDatesInput.value && /^\d{4}-\d{2}-\d{2}/.test(specialDatesInput.value)) {
            specialDatesInput.value = backendToPretty(specialDatesInput.value);
        }
        flatpickr("#special-dates", {
            mode: "multiple",
            dateFormat: "Y-m-d",
            altInput: false,
            allowInput: true,
            onReady: function(selectedDates, dateStr, instance) {
                if (instance.input.value && !instance.selectedDates.length) {
                    instance.input.value = backendToPretty(instance.input.value);
                } else if (selectedDates.length) {
                    instance.input.value = backendToPretty(selectedDates.map(d => d.toISOString().slice(0,10)).join(','));
                }
            },
            onChange: function(selectedDates, dateStr, instance) {
                if (selectedDates.length === 0) {
                    instance.input.value = '';
                    return;
                }
                instance.input.value = backendToPretty(selectedDates.map(d => d.toISOString().slice(0,10)).join(','));
            },
            onValueUpdate: function(selectedDates, dateStr, instance) {
                instance.input.value = backendToPretty(instance.input.value);
            }
        });
        // Before form submit, force pretty string
        var form = specialDatesInput.closest('form');
        if (form) {
            form.addEventListener('submit', function() {
                if (specialDatesInput.value && /^\d{4}-\d{2}-\d{2}/.test(specialDatesInput.value)) {
                    specialDatesInput.value = backendToPretty(specialDatesInput.value);
                }
            });
        }
    }
});
