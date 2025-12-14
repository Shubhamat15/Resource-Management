// Common utility functions

// Show success message
function showSuccess(message) {
    const alertDiv = $('<div class="alert alert-success"></div>').text(message);
    $('body').append(alertDiv);
    alertDiv.fadeIn();
    setTimeout(function() {
        alertDiv.fadeOut(function() {
            $(this).remove();
        });
    }, APP_CONFIG.alertDisplayDuration);
}

// Show error message
function showError(message) {
    const alertDiv = $('<div class="alert alert-error"></div>').text(message);
    $('body').append(alertDiv);
    alertDiv.fadeIn();
    setTimeout(function() {
        alertDiv.fadeOut(function() {
            $(this).remove();
        });
    }, APP_CONFIG.alertDisplayDuration);
}

// Format date to readable format
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Format date for input fields
function formatDateForInput(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// Calculate days between two dates
function calculateDaysBetween(startDate, endDate) {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// AJAX error handler
function handleAjaxError(xhr, status, error) {
    // Handle different call signatures
    if (typeof xhr === 'object' && xhr.status) {
        const errorMsg = xhr.responseJSON?.message || 
                         xhr.responseJSON?.resultMessage ||
                         xhr.responseText ||
                         `HTTP ${xhr.status}: ${xhr.statusText}` ||
                         'An error occurred. Please try again.';
        console.error('AJAX Error:', xhr.status, xhr.statusText);
        console.error('Response:', errorMsg);
        showError(errorMsg);
    } else {
        console.error('AJAX Error:', error || 'Unknown error');
        showError(error || 'An error occurred. Please try again.');
    }
}

// Confirm action
function confirmAction(message) {
    return confirm(message);
}

// Clear form
function clearForm(formId) {
    $(`#${formId}`)[0].reset();
    $('.error-message').text('');
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Get query parameter
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Show/Hide loader
function showLoader(show) {
    $('#loader').css('display', show ? 'flex' : 'none');
}