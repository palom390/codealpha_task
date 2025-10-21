// Calculate age in years, months and days between birthDate and now
function calculateAge(birthDate, now) {
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
        // borrow days from previous month
        const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += prevMonthLastDay;
        months -= 1;
    }

    if (months < 0) {
        months += 12;
        years -= 1;
    }

    return { years, months, days };
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('ageForm');
    const birthInput = document.getElementById('birthdate');
    const result = document.getElementById('result');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const value = birthInput.value;
        if (!value) {
            result.textContent = 'Please enter a valid birthdate.';
            return;
        }

        const birth = new Date(value + 'T00:00:00');
        const now = new Date();

        if (birth > now) {
            result.textContent = 'Birthdate cannot be in the future.';
            return;
        }

        const age = calculateAge(birth, now);
        result.innerHTML = `You are ${age.years} year${age.years !== 1 ? 's' : ''}, ` +
                           `${age.months} month${age.months !== 1 ? 's' : ''} and ` +
                           `${age.days} day${age.days !== 1 ? 's' : ''} old.`;
    });
});