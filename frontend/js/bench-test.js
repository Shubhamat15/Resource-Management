// Test file for bench report debugging
console.log('=== BENCH REPORT DEBUG ===');

// Test 1: Check if API endpoints are configured correctly
console.log('API_BASE_URL:', API_BASE_URL);
console.log('Bench endpoints:', API_ENDPOINTS.reports.bench);

// Test 2: Make direct API calls to test endpoints
function testBenchAPI() {
    console.log('\n=== Testing Bench API Endpoints ===\n');
    
    // Test /api/Bench/list
    console.log('1. Testing /api/Bench/list...');
    $.ajax({
        url: API_BASE_URL + '/api/Bench/list',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        timeout: 5000,
        success: function(response) {
            console.log('✓ /api/Bench/list SUCCESS:', response);
        },
        error: function(xhr, status, error) {
            console.log('✗ /api/Bench/list ERROR:', status, error, xhr.status, xhr.responseText);
        }
    });

    // Test /api/Bench/percentage
    console.log('2. Testing /api/Bench/percentage...');
    $.ajax({
        url: API_BASE_URL + '/api/Bench/percentage',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        timeout: 5000,
        success: function(response) {
            console.log('✓ /api/Bench/percentage SUCCESS:', response);
        },
        error: function(xhr, status, error) {
            console.log('✗ /api/Bench/percentage ERROR:', status, error, xhr.status, xhr.responseText);
        }
    });

    // Test /api/Bench/skills
    console.log('3. Testing /api/Bench/skills...');
    $.ajax({
        url: API_BASE_URL + '/api/Bench/skills',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        timeout: 5000,
        success: function(response) {
            console.log('✓ /api/Bench/skills SUCCESS:', response);
        },
        error: function(xhr, status, error) {
            console.log('✗ /api/Bench/skills ERROR:', status, error, xhr.status, xhr.responseText);
        }
    });

    // Test /api/Bench/relevant-for-project
    console.log('4. Testing /api/Bench/relevant-for-project...');
    $.ajax({
        url: API_BASE_URL + '/api/Bench/relevant-for-project',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        timeout: 5000,
        success: function(response) {
            console.log('✓ /api/Bench/relevant-for-project SUCCESS:', response);
        },
        error: function(xhr, status, error) {
            console.log('✗ /api/Bench/relevant-for-project ERROR:', status, error, xhr.status, xhr.responseText);
        }
    });
}

// Run tests when page loads
$(document).ready(function() {
    testBenchAPI();
});

// Make test function globally available
window.testBenchAPI = testBenchAPI;
