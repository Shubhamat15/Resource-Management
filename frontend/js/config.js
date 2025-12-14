// API Configuration
const API_BASE_URL = 'http://localhost:5188';
//http://localhost:5188/api/Allocation/GetAllAllocations
const API_ENDPOINTS = {
    employees: '/api/Employee/GetAllEmployees',
    projects: '/api/Project/GetAll',
    skills: '/api/Skill/GetAll',
    allocations: '/api/Allocation/GetAllAllocations',
    reports: {
        bench: {
            list: '/api/Bench/list',
            percentage: '/api/Bench/percentage',
            skills: '/api/Bench/skills',
            relevantForProject: '/api/Bench/relevant-for-project'
        },
        projectUtilization: '/api/Report/ProjectUtilization',
        skillAvailability: '/api/Report/SkillAvailability',
        allocationHistory: '/api/Allocation/GetAllocationHistory'
    }
};

// Application Constants
const APP_CONFIG = {
    dateFormat: 'YYYY-MM-DD',
    maxAllocationPercentage: 100,
    minAllocationPercentage: 1,
    defaultAllocationPercentage: 100,
    alertDisplayDuration: 3000
};