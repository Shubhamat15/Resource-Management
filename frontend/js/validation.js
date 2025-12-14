// Form validation functions

// Validate email
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Validate phone
function validatePhone(phone) {
    const regex = /^[0-9]{10}$/;
    return regex.test(phone);
}

// Validate required field
function validateRequired(value) {
    return value && value.trim() !== '';
}

// Validate number range
function validateRange(value, min, max) {
    const num = parseFloat(value);
    return !isNaN(num) && num >= min && num <= max;
}

// Validate date
function validateDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

// Validate date range
function validateDateRange(startDate, endDate) {
    if (!endDate) return true; // End date is optional
    const start = new Date(startDate);
    const end = new Date(endDate);
    return end >= start;
}

// Clear all error messages
function clearErrors() {
    $('.error-message').text('');
}

// Display field error
function showFieldError(fieldId, message) {
    $(`#error${fieldId.charAt(0).toUpperCase() + fieldId.slice(1)}`).text(message);
}

// Validate employee form
function validateEmployeeForm() {
    clearErrors();
    let isValid = true;

    const fullName = $('#fullName').val();
    const email = $('#email').val();
    const phone = $('#phone').val();
    const gender = $('#gender').val();
    const designation = $('#designation').val();
    const experience = $('#experience').val();

    if (!validateRequired(fullName)) {
        showFieldError('fullName', 'Full name is required');
        isValid = false;
    }

    if (!validateRequired(email) || !validateEmail(email)) {
        showFieldError('email', 'Valid email is required');
        isValid = false;
    }

    if (phone && !validatePhone(phone)) {
        showFieldError('phone', 'Phone must be 10 digits');
        isValid = false;
    }

    if (!validateRequired(gender)) {
        showFieldError('gender', 'Gender is required');
        isValid = false;
    }

    if (!validateRequired(designation)) {
        showFieldError('designation', 'Designation is required');
        isValid = false;
    }

    if (!validateRange(experience, 0, 50)) {
        showFieldError('experience', 'Experience must be between 0 and 50');
        isValid = false;
    }

    return isValid;
}

// Validate project form
function validateProjectForm() {
    clearErrors();
    let isValid = true;

    const projectName = $('#projectName').val();
    const clientName = $('#clientName').val();
    const capacity = $('#capacity').val();
    const startDate = $('#startDate').val();
    const endDate = $('#endDate').val();

    if (!validateRequired(projectName)) {
        showFieldError('projectName', 'Project name is required');
        isValid = false;
    }

    if (!validateRequired(clientName)) {
        showFieldError('clientName', 'Client name is required');
        isValid = false;
    }

    if (!validateRange(capacity, 1, 100)) {
        showFieldError('capacity', 'Capacity must be between 1 and 100');
        isValid = false;
    }

    if (!validateRequired(startDate) || !validateDate(startDate)) {
        showFieldError('startDate', 'Valid start date is required');
        isValid = false;
    }

    if (endDate && !validateDateRange(startDate, endDate)) {
        showFieldError('endDate', 'End date must be after start date');
        isValid = false;
    }

    return isValid;
}

// Validate allocation form
function validateAllocationForm() {
    clearErrors();
    let isValid = true;

    const employeeId = $('#employeeId').val();
    const projectId = $('#allocationProjectId').length ? $('#allocationProjectId').val() : $('#projectId').val();
    const startDate = $('#allocationStartDate').val();
    const endDate = $('#allocationEndDate').val();
    const percentage = $('#allocationPercentage').val();

    if (!validateRequired(employeeId)) {
        showFieldError('employeeId', 'Please select an employee');
        isValid = false;
    }

    if (!validateRequired(projectId)) {
        showFieldError('projectId', 'Please select a project');
        isValid = false;
    }

    if (!validateRequired(startDate) || !validateDate(startDate)) {
        showFieldError('allocationStartDate', 'Valid start date is required');
        isValid = false;
    }

    if (endDate && !validateDateRange(startDate, endDate)) {
        showFieldError('allocationEndDate', 'End date must be after start date');
        isValid = false;
    }

    if (!validateRange(percentage, 1, 100)) {
        showFieldError('allocationPercentage', 'Percentage must be between 1 and 100');
        isValid = false;
    }

    return isValid;
}