// Enhanced Bench Report with Mock Data Fallback for Testing
(function() {
    'use strict';

    window.benchDebug = {
        apiResponses: {},
        
        testAllEndpoints: function() {
            console.group('🔍 Testing All Bench API Endpoints');
            
            const endpoints = [
                { name: 'list', url: '/api/Bench/list' },
                { name: 'percentage', url: '/api/Bench/percentage' },
                { name: 'skills', url: '/api/Bench/skills' },
                { name: 'relevant-for-project', url: '/api/Bench/relevant-for-project' }
            ];

            let completed = 0;
            endpoints.forEach(ep => {
                console.log(`Testing ${ep.name}...`);
                $.ajax({
                    url: API_BASE_URL + ep.url,
                    method: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({}),
                    timeout: 3000,
                    success: function(response) {
                        console.log(`✅ ${ep.name} SUCCESS:`, response);
                        benchDebug.apiResponses[ep.name] = { status: 'success', data: response };
                        completed++;
                        if (completed === endpoints.length) {
                            console.groupEnd();
                        }
                    },
                    error: function(xhr, status, error) {
                        console.warn(`❌ ${ep.name} FAILED:`, status, error);
                        benchDebug.apiResponses[ep.name] = { status: 'error', error: error, httpStatus: xhr.status };
                        completed++;
                        if (completed === endpoints.length) {
                            console.groupEnd();
                        }
                    }
                });
            });
        },

        useMockData: function() {
            console.warn('📌 Using Mock Data for Testing');
            const mockBenchData = [
                {
                    empID: 1,
                    fullName: 'John Doe',
                    email: 'john.doe@company.com',
                    designation: 'Senior Developer',
                    experienceInYears: 5,
                    daysOnBench: 45,
                    skills: 'Java, Spring, Microservices',
                    availableFrom: '2025-01-15'
                },
                {
                    empID: 2,
                    fullName: 'Jane Smith',
                    email: 'jane.smith@company.com',
                    designation: 'UI Designer',
                    experienceInYears: 3,
                    daysOnBench: 30,
                    skills: 'Figma, UI/UX, Prototyping',
                    availableFrom: '2025-01-20'
                },
                {
                    empID: 3,
                    fullName: 'Robert Johnson',
                    email: 'robert.johnson@company.com',
                    designation: 'QA Engineer',
                    experienceInYears: 4,
                    daysOnBench: 95,
                    skills: 'Selenium, Manual Testing, Automation',
                    availableFrom: '2024-10-01'
                }
            ];

            if (typeof displayBenchReport === 'function') {
                displayBenchReport(mockBenchData, { benchPercentage: 15 });
            } else {
                console.error('displayBenchReport function not found');
            }
        },

        reloadBench: function() {
            console.log('🔄 Reloading Bench Report...');
            if (typeof loadBenchReport === 'function') {
                loadBenchReport();
            } else {
                console.error('loadBenchReport function not found');
            }
        }
    };

    console.log('✅ Bench Debug Tools Available');
    console.log('Commands:');
    console.log('  benchDebug.testAllEndpoints() - Test all API endpoints');
    console.log('  benchDebug.useMockData() - Load mock data');
    console.log('  benchDebug.reloadBench() - Reload bench report');
    console.log('  benchDebug.apiResponses - View API responses');

})();
