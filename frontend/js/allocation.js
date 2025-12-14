let allAllocations = [];
let employees = [];
let projects = [];

$(document).ready(function() {
    loadAllocations();
    loadEmployeesForDropdown();
    loadProjectsForDropdown();

    // Only bind Add Allocation button if it exists on the page
    if ($('#btnAddAllocation').length) {
        $('#btnAddAllocation').click(function() {
            openAllocationModal();
        });
    }

    // Open Relevant Employees modal (only if button exists on this page)
    if ($('#btnRelevantEmployees').length) {
        $('#btnRelevantEmployees').click(function() {
            openRelevantEmployeesModal();
        });
    }

    $('.close, #btnCancelAllocation').click(function() {
        closeAllocationModal();
    });

    // Close EndAllocation modal when close button is clicked
    $('#endAllocationModal .close').click(function() {
        closeEndAllocationModal();
    });

    // Close Relevant Employees modal when its close button is clicked
    $('#relevantEmployeesModal .close').click(function() {
        closeRelevantEmployeesModal();
    });

    $('#allocationForm').submit(function(e) {
        e.preventDefault();
        if (validateAllocationForm()) {
            saveAllocation();
        }
    });

    // Search functionality
    $('#searchAllocation').on('keyup', debounce(function() {
        filterAllocations();
    }, 300));

    // Filter by project
    $('#filterProject').change(function() {
        filterAllocations();
    });

    // Show employee info on selection
    $('#employeeId').change(function() {
        showEmployeeInfo($(this).val());
    });

    // Show project info on selection (only if select exists)
    if ($('#projectId').length) {
        $('#projectId').change(function() {
            const pid = $(this).val();
            showProjectInfo(pid);
            if (typeof updateAllocationCapacityInfo === 'function') updateAllocationCapacityInfo(pid);
        });
    }

    // Delegated edit handler for ending allocation
    $('#allocationTableBody').on('click', '.btn-edit', function() {
        const employeeID = parseInt($(this).attr('data-employee-id'));
        const projectID = parseInt($(this).attr('data-project-id'));
        const allocationData = allAllocations.find(a => a.employeeID === employeeID && a.projectID === projectID);
        if (allocationData) {
            openEndAllocationModal(allocationData);
        }
    });

    // Handle EndAllocation form submit
    $('#endAllocationForm').submit(function(e) {
        e.preventDefault();
        endAllocation();
    });

    // Close EndAllocation modal
    $('#btnCancelEndAllocation').click(function() {
        closeEndAllocationModal();
    });

    // Validate dates on change
    $('#allocationStartDate, #allocationEndDate').change(function() {
        validateAllocationDates();
    });
});

function loadAllocations() {
    showLoader(true);
    $.ajax({
        url: API_BASE_URL + API_ENDPOINTS.allocations,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        success: function(response) {
            // Support multiple response shapes and normalize fields so UI shows consistent names
            const rawList = Array.isArray(response) ? response : (response.data || response.allocations || response.list || []);
            const list = Array.isArray(rawList) ? rawList : [];

            allAllocations = list.map(a => {
                // Normalize common field name variants from different API/stored-proc shapes
                const normalized = {
                    allocationID: a.AllocationID || a.allocationID || a.id || a.AllocationId || null,
                    employeeID: a.EmployeeID || a.employeeID || a.employeeId || a.EmployeeId || null,
                    // prefer full name fields, fall back to employeeName or build from first/last
                    employeeName: a.FullName || a.fullName || a.EmployeeName || a.employeeName || (a.FirstName && a.LastName ? `${a.FirstName} ${a.LastName}` : null) || 'Unknown',
                    projectID: a.ProjectID || a.projectID || a.projectId || a.ProjectId || null,
                    projectName: a.ProjectName || a.projectName || a.Project || a.project || '',
                    clientName: a.ClientName || a.clientName || a.Client || a.client || '',
                    allocationStartDate: a.AllocationStartDate || a.allocationStartDate || a.startDate || a.StartDate || null,
                    allocationEndDate: a.AllocationEndDate || a.allocationEndDate || a.endDate || a.EndDate || null,
                    allocationPercentage: a.AllocationPercentage || a.allocationPercentage || a.allocationPercent || a.AllocationPercent || 0,
                    _raw: a
                };
                return normalized;
            });

            displayAllocations(allAllocations);
        },
        error: function(xhr) {
            $('#allocationTableBody').html('<tr><td colspan="9" class="text-center">Error loading allocations</td></tr>');
            handleAjaxError(xhr);
        },
        complete: function() { showLoader(false); }
    });
}

function displayAllocations(allocations) {
    const tbody = $('#allocationTableBody');
    tbody.empty();

    if (allocations.length === 0) {
        tbody.html('<tr><td colspan="9" class="text-center">No allocations found</td></tr>');
        return;
    }

    const rows = [];
    allocations.forEach(allocation => {
        const duration = calculateDaysBetween(allocation.allocationStartDate, allocation.allocationEndDate);
        
        const row = `
            <tr>
                <td>${allocation.allocationID}</td>
                <td>${allocation.employeeName}</td>
                <td>${allocation.projectName}</td>
                <td>${allocation.clientName}</td>
                <td>${formatDate(allocation.allocationStartDate)}</td>
                <td>${formatDate(allocation.allocationEndDate)}</td>
                <td>${allocation.allocationPercentage}%</td>
                <td>${duration} days</td>
                <td class="actions-cell">
                    <div class="table-actions">
                        <button class="btn btn-primary btn-edit" data-employee-id="${allocation.employeeID}" data-project-id="${allocation.projectID}" title="End allocation">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M12 20h9"/>
                                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        rows.push(row);
    });
    
    // Initialize pagination with all rows
    initializePagination('allocationTableBody', rows);
}

function filterAllocations() {
    const searchTerm = $('#searchAllocation').val().toLowerCase();
    const projectId = $('#filterProject').val();

    let filtered = allAllocations;

    if (searchTerm) {
        filtered = filtered.filter(allocation => 
            (allocation.employeeName || '').toString().toLowerCase().includes(searchTerm) ||
            (allocation.projectName || '').toString().toLowerCase().includes(searchTerm)
        );
    }

    if (projectId) {
        filtered = filtered.filter(allocation => 
            (allocation.projectID || allocation.projectId) === parseInt(projectId)
        );
    }

    displayAllocations(filtered);
}

function loadEmployeesForDropdown() {
    $.ajax({
        url: API_BASE_URL + '/api/Employee/GetAllEmployees',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        success: function(response) {
            const list = Array.isArray(response) ? response : (response.employees || response.data || []);
            employees = list.filter(emp => emp.isActive);
            const select = $('#employeeId');
            select.empty().append('<option value="">Choose Employee</option>');
            employees.forEach(emp => {
                select.append(`<option value="${emp.employeeID}">${emp.fullName} - ${emp.designation}</option>`);
            });
        },
        error: handleAjaxError
    });
}

function loadProjectsForDropdown() {
    $.ajax({
        url: API_BASE_URL + API_ENDPOINTS.projects,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        success: function(response) {
            const list = Array.isArray(response) ? response : (response.data || response.projects || []);
            projects = list.filter(proj => (proj.projectStatus || '').toLowerCase() === 'active');

            // Populate allocation form dropdown if it exists on this page
            const allocSelect = $('#projectId');
            if (allocSelect.length) {
                allocSelect.empty().append('<option value="">Choose Project</option>');
                projects.forEach(proj => {
                    allocSelect.append(`<option value="${proj.projectID}">${proj.projectName} - ${proj.clientName}</option>`);
                });
            }

            // Populate filter dropdown
            const filterSelect = $('#filterProject');
            filterSelect.empty().append('<option value="">All Projects</option>');
            projects.forEach(proj => {
                filterSelect.append(`<option value="${proj.projectID}">${proj.projectName}</option>`);
            });
        },
        error: handleAjaxError
    });
}

function showEmployeeInfo(employeeId) {
    const infoBox = $('#employeeInfo');
    
    if (!employeeId) {
        infoBox.removeClass('show').empty();
        return;
    }

    const employee = employees.find(emp => emp.employeeID === parseInt(employeeId));
    
    if (employee) {
        const html = `
            <strong>Employee Details:</strong><br>
            Designation: ${employee.designation}<br>
            Experience: ${employee.experienceInYears} years<br>
            Email: ${employee.email}
        `;
        infoBox.html(html).addClass('show');
    }
}

function showProjectInfo(projectId) {
    const infoBox = $('#projectInfo');
    
    if (!projectId) {
        infoBox.removeClass('show').empty();
        return;
    }

    const project = projects.find(proj => proj.projectID === parseInt(projectId));
    
    if (project) {
        // Fetch all allocations (POST) and compute counts client-side to avoid relying on a non-existent GET route
        $.ajax({
            url: API_BASE_URL + API_ENDPOINTS.allocations,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({}),
            success: function(response) {
                const list = Array.isArray(response) ? response : (response.data || response.allocations || []);
                const today = new Date();
                const projectAllocations = list.filter(a => (a.projectID || a.ProjectID) === parseInt(projectId)).filter(a => {
                    const end = a.allocationEndDate || a.AllocationEndDate || a.endDate || a.EndDate || null;
                    if (!end) return true;
                    const e = new Date(end);
                    // treat allocations with end date >= today as active
                    return e >= today;
                });
                const currentCount = projectAllocations.length;
                const available = (project.capacity || 0) - currentCount;

                const html = `
                    <strong>Project Details:</strong><br>
                    Client: ${project.clientName}<br>
                    Capacity: ${project.capacity}<br>
                    Assigned: ${currentCount}<br>
                    Available: ${available}
                    ${available <= 0 ? '<br><span style="color: red;">⚠️ Project is at full capacity!</span>' : ''}
                `;
                infoBox.html(html).addClass('show');
            },
            error: function() {
                const html = `
                    <strong>Project Details:</strong><br>
                    Client: ${project.clientName}<br>
                    Capacity: ${project.capacity}
                `;
                infoBox.html(html).addClass('show');
            }
        });
    }
}

function validateAllocationDates() {
    const startDate = $('#allocationStartDate').val();
    const endDate = $('#allocationEndDate').val();
    const warningsDiv = $('#allocationWarnings');

    if (startDate && endDate) {
        if (!validateDateRange(startDate, endDate)) {
            warningsDiv.html('⚠️ End date must be after start date').addClass('show');
        } else {
            warningsDiv.removeClass('show').empty();
        }
    }
}

// Update allocation modal capacity info and enable/disable submit accordingly
function updateAllocationCapacityInfo(projectId) {
    const infoEl = $('#allocationCapacityInfo');
    const submitBtn = $('#allocationForm button[type="submit"]');

    if (!projectId) {
        infoEl.removeClass('show').empty();
        submitBtn.prop('disabled', false);
        return;
    }

    const project = projects.find(p => p.projectID === parseInt(projectId));

    function renderInfo(capacity, assigned) {
        if (typeof capacity !== 'number' || isNaN(capacity) || capacity <= 0) {
            infoEl.html('<strong>Capacity:</strong> Not set or unlimited').addClass('show');
            submitBtn.prop('disabled', false);
            return;
        }
        const remaining = capacity - assigned;
        if (remaining <= 0) {
            infoEl.html(`<strong>Capacity:</strong> ${capacity} members<br><span style="color:red;">Assigned: ${assigned}. No slots remaining (project full).</span>`).addClass('show');
            submitBtn.prop('disabled', true);
        } else {
            infoEl.html(`<strong>Capacity:</strong> ${capacity} members<br><strong>Assigned:</strong> ${assigned}<br><strong>Slots remaining:</strong> ${remaining} — employees required `).addClass('show');
            submitBtn.prop('disabled', false);
        }
        // store remaining on form for final check
        $('#allocationForm').data('remainingSlots', remaining);
    }

    if (project) {
        // fetch allocations to compute assigned count
        $.ajax({
            url: API_BASE_URL + API_ENDPOINTS.allocations,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({}),
            success: function(response) {
                const list = Array.isArray(response) ? response : (response.data || response.allocations || []);
                const projectAllocations = list.filter(a => (a.projectID || a.ProjectID) === parseInt(projectId));
                const currentCount = projectAllocations.length;
                renderInfo(Number(project.capacity || 0), currentCount);
            },
            error: function() {
                renderInfo(Number(project.capacity || 0), 0);
            }
        });
    } else {
        // project not found in cached list — try to fetch projects synchronously then compute
        $.ajax({
            url: API_BASE_URL + API_ENDPOINTS.projects,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({}),
            async: false,
            success: function(response) {
                const list = Array.isArray(response) ? response : (response.data || response.projects || []);
                const proj = list.find(p => p.projectID === parseInt(projectId));
                if (proj) {
                    // now get allocations async
                    $.ajax({
                        url: API_BASE_URL + API_ENDPOINTS.allocations,
                        method: 'POST',
                        contentType: 'application/json',
                        data: JSON.stringify({}),
                        success: function(resp) {
                            const alist = Array.isArray(resp) ? resp : (resp.data || resp.allocations || []);
                            const projectAllocations = alist.filter(a => (a.projectID || a.ProjectID) === parseInt(projectId));
                            renderInfo(Number(proj.capacity || 0), projectAllocations.length);
                        },
                        error: function() { renderInfo(Number(proj.capacity || 0), 0); }
                    });
                } else {
                    infoEl.html('Project details not available').addClass('show');
                    submitBtn.prop('disabled', false);
                }
            },
            error: function() {
                infoEl.html('Project details not available').addClass('show');
                submitBtn.prop('disabled', false);
            }
        });
    }
}

function openAllocationModal() {
    clearForm('allocationForm');
    $('#allocationPercentage').val(100);
    $('#allocationStartDate').val(formatDateForInput(new Date()));
    $('#employeeInfo').removeClass('show').empty();
    $('#projectInfo').removeClass('show').empty();
    $('#allocationWarnings').removeClass('show').empty();
    
    // Refresh employee and project lists before opening modal
    loadEmployeesForDropdown();
    loadProjectsForDropdown();
    
    $('#allocationModal').fadeIn();
}

function closeAllocationModal() {
    $('#allocationModal').fadeOut();
    clearForm('allocationForm');
}

function saveAllocation() {
    const projectVal = $('#allocationProjectId').length ? $('#allocationProjectId').val() : $('#projectId').val();
    const projectID = parseInt(projectVal);

    // Validate that project is not inactive
    let allProjectsList = [];
    $.ajax({
        url: API_BASE_URL + API_ENDPOINTS.projects,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        async: false,
        success: function(response) {
            const list = Array.isArray(response) ? response : (response.data || response.projects || []);
            allProjectsList = list;
        }
    });

    const selectedProject = allProjectsList.find(proj => proj.projectID === projectID);
    if (selectedProject && (selectedProject.projectStatus || '').toLowerCase() === 'inactive') {
        showError('Not allowed to assign employees to Inactive project');
        return;
    }

    // Check capacity synchronously to avoid race: fetch current allocations and prevent over-assignment
    if (selectedProject && Number.isInteger(Number(selectedProject.capacity)) && Number(selectedProject.capacity) > 0) {
        let currentCount = 0;
        $.ajax({
            url: API_BASE_URL + API_ENDPOINTS.allocations,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({}),
            async: false,
            success: function(response) {
                const list = Array.isArray(response) ? response : (response.data || response.allocations || []);
                const today = new Date();
                currentCount = list.filter(a => (a.projectID || a.ProjectID) === projectID).filter(a => {
                    const end = a.allocationEndDate || a.AllocationEndDate || a.endDate || a.EndDate || null;
                    if (!end) return true;
                    const e = new Date(end);
                    return e >= today;
                }).length;
            },
            error: function() {
                currentCount = 0;
            }
        });

        const remaining = Number(selectedProject.capacity) - currentCount;
        if (remaining <= 0) {
            $('#allocationWarnings').html('⚠️ Project is at full capacity. Cannot assign more employees.').addClass('show');
            return;
        }
        // store remaining for any further checks
        $('#allocationForm').data('remainingSlots', remaining);
    }

    const allocationData = {
        employeeID: parseInt($('#employeeId').val()),
        projectID: projectID,
        allocationStartDate: $('#allocationStartDate').val(),
        allocationEndDate: $('#allocationEndDate').val() || null,
        allocationPercentage: parseInt($('#allocationPercentage').val())
    };

    $.ajax({
        // Use the Allocate endpoint for creating an allocation; GetAllAllocations is for reads
        url: API_BASE_URL + '/api/Allocation/Allocate',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(allocationData),
        success: function(response) {
            // Support stored-proc style responses: { resultCode, resultMessage }
            if (response && typeof response.resultCode !== 'undefined') {
                if (response.resultCode === 0) {
                    showSuccess(response.resultMessage || 'Employee allocated successfully');
                    closeAllocationModal();
                    loadAllocations();
                } else {
                    $('#allocationWarnings').html(`⚠️ ${response.resultMessage || 'Allocation failed'}`).addClass('show');
                }
                return;
            }

            // Support typical API shape: { success: true/false, message: '' }
            if (response && response.success) {
                showSuccess(response.message || 'Employee allocated successfully');
                closeAllocationModal();
                loadAllocations();
            } else {
                const msg = response?.message || response?.error || 'Allocation failed';
                $('#allocationWarnings').html(`⚠️ ${msg}`).addClass('show');
            }
        },
        error: function(xhr) {
            // Handle stored-proc style error payloads too
            const json = xhr.responseJSON || {};
            const message = json.resultMessage || json.message || xhr.statusText || 'Failed to assign employee to project';
            $('#allocationWarnings').html(`⚠️ ${message}`).addClass('show');
        }
    });
}

function openEndAllocationModal(allocation) {
    // Store current allocation data for use in endAllocation function
    window.currentEndAllocation = {
        employeeID: allocation.employeeID,
        projectID: allocation.projectID,
        employeeName: allocation.employeeName,
        projectName: allocation.projectName,
        currentEndDate: allocation.allocationEndDate,
        startDate: allocation.allocationStartDate
    };

    // Populate modal with allocation info
    $('#endAllocationEmployeeName').text(allocation.employeeName);
    $('#endAllocationProjectName').text(allocation.projectName);
    $('#endAllocationStartDate').text(formatDate(allocation.allocationStartDate));
    $('#endAllocationCurrentEndDate').text(allocation.allocationEndDate ? formatDate(allocation.allocationEndDate) : 'No end date (ongoing)');

    // Clear previous form data and errors
    $('#newEndDate').val('');
    $('#endAllocationWarnings').removeClass('show').empty();

    $('#endAllocationModal').fadeIn();
}

function closeEndAllocationModal() {
    $('#endAllocationModal').fadeOut();
    window.currentEndAllocation = null;
}

function endAllocation() {
    if (!window.currentEndAllocation) {
        showError('Allocation data not found');
        return;
    }

    const newEndDate = $('#newEndDate').val();

    // Validate new end date
    if (!newEndDate) {
        $('#endAllocationWarnings').html('⚠️ Please select a new end date').addClass('show');
        return;
    }

    // Validate date is after start date
    if (newEndDate <= window.currentEndAllocation.startDate) {
        $('#endAllocationWarnings').html('⚠️ New end date must be after allocation start date').addClass('show');
        return;
    }

    showLoader(true);
    const endAllocationData = {
        employeeID: window.currentEndAllocation.employeeID,
        projectID: window.currentEndAllocation.projectID,
        newEndDate: newEndDate
    };

    $.ajax({
        url: API_BASE_URL + '/api/Allocation/EndAllocation',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(endAllocationData),
        success: function(response) {
            showLoader(false);
            // Support stored-proc style responses: { resultCode, resultMessage }
            if (response && typeof response.resultCode !== 'undefined') {
                if (response.resultCode === 0) {
                    showSuccess(response.resultMessage || 'Allocation ended successfully');
                    closeEndAllocationModal();
                    loadAllocations();
                } else {
                    $('#endAllocationWarnings').html(`⚠️ ${response.resultMessage || 'Failed to end allocation'}`).addClass('show');
                }
                return;
            }

            // Support typical API shape: { success: true/false, message: '' }
            if (response && response.success) {
                showSuccess(response.message || 'Allocation ended successfully');
                closeEndAllocationModal();
                loadAllocations();
            } else {
                const msg = response?.message || response?.error || 'Failed to end allocation';
                $('#endAllocationWarnings').html(`⚠️ ${msg}`).addClass('show');
            }
        },
        error: function(xhr) {
            showLoader(false);
            const json = xhr.responseJSON || {};
            const message = json.resultMessage || json.message || xhr.statusText || 'Failed to end allocation';
            $('#endAllocationWarnings').html(`⚠️ ${message}`).addClass('show');
        }
    });
}

function deleteAllocation(id) {
    if (confirmAction('Are you sure you want to remove this allocation?')) {
        $.ajax({
            url: `${API_BASE_URL}${API_ENDPOINTS.allocations}/${id}`,
            method: 'DELETE',
            success: function(response) {
                showSuccess(response.message);
                loadAllocations();
            },
            error: handleAjaxError
        });
    }
}

// --- Relevant Employees feature ---
function openRelevantEmployeesModal() {
    // Ensure projects list is fresh
    loadProjectsForDropdown();

    // Populate the project select inside modal
    const select = $('#relevantProjectSelect');
    select.empty().append('<option value="">Choose Project</option>');
    projects.forEach(proj => {
        select.append(`<option value="${proj.projectID}">${proj.projectName} - ${proj.clientName}</option>`);
    });

    // Clear previous results/warnings
    $('#relevantEmployeesTableBody').html('<tr><td colspan="6" class="text-center">No data</td></tr>');
    $('#relevantEmployeesWarnings').hide().empty();

    $('#relevantEmployeesModal').fadeIn();
}

function closeRelevantEmployeesModal() {
    $('#relevantEmployeesModal').fadeOut();
    $('#relevantEmployeesTableBody').empty();
    $('#relevantEmployeesWarnings').hide().empty();
}

// Called when user clicks Find in the relevant employees modal
function fetchRelevantEmployees() {
    const projectIdVal = $('#relevantProjectSelect').val();
    if (!projectIdVal) {
        $('#relevantEmployeesWarnings').show().html('⚠️ Please select a project');
        return;
    }

    const projectID = parseInt(projectIdVal);
    showLoader(true);

    $.ajax({
        url: API_BASE_URL + '/api/Bench/relevant-for-project',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({ projectID: projectID }),
        success: function(response) {
            showLoader(false);
            const list = Array.isArray(response) ? response : (response.employees || response.data || []);

            if (!Array.isArray(list) || list.length === 0) {
                $('#relevantEmployeesTableBody').html('<tr><td colspan="6" class="text-center">No relevant employees found</td></tr>');
                return;
            }

            displayRelevantEmployees(list);
        },
        error: function(xhr) {
            showLoader(false);
            const json = xhr.responseJSON || {};
            const message = json.resultMessage || json.message || xhr.statusText || 'Failed to fetch relevant employees';
            $('#relevantEmployeesWarnings').show().html(`⚠️ ${message}`);
        }
    });
}

function displayRelevantEmployees(employeesList) {
    const rows = [];
    employeesList.forEach(emp => {
        const experience = ((emp.experienceInYears || 0) + 'y ' + (emp.experienceInMonths || 0) + 'm');
        const matchingSkills = emp.matchingSkills || emp.matchingSkillsString || emp.matchingSkillsList || '';
        const row = `
            <tr>
                <td>${emp.fullName || emp.employeeName || 'Unknown'}</td>
                <td>${emp.designation || ''}</td>
                <td>${experience}</td>
                <td>${matchingSkills}</td>
                <td>${emp.skillMatchPercentage || emp.matchPercent || 0}%</td>
                <td>${emp.availabilityStatus || emp.status || ''}</td>
            </tr>
        `;
        rows.push(row);
    });

    // Use pagination util to render
    initializePagination('relevantEmployeesTableBody', rows);
}

// Wire Find button
$(document).on('click', '#btnFindRelevantEmployees', function(e) {
    e.preventDefault();
    fetchRelevantEmployees();
});

// --- end Relevant Employees feature ---