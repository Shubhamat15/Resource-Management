let allEmployees = []; // Cache for employee skills
let currentEmployeeSkills = []; // Store current employee's skills in Assign modal
 
$(document).ready(function () {
    // Initial load
    getAllEmployees();
 
    // API Navbar buttons
    $('#btnAddEmployee').click(() => openEmployeeModal('add'));
    $('#btnUpdateEmployee').click(() => openEmployeeModal('update'));
    $('#btnGetAllEmployees').click(() => getAllEmployees());
    $('#btnGetEmployeeById').click(() => getEmployeeByIdPrompt());
    $('#btnDeleteEmployee').click(() => deleteEmployeeByIdPrompt());
 
    // Modal close buttons
    $('.close, #btnCancelEmployee').click(() => closeEmployeeModal());
 
    // Employee form submit
    $('#employeeForm').submit(function (e) {
        e.preventDefault();
        const validator = $("#employeeForm").validate();
        if (validator) saveEmployee();
    });
 
    // Form validation - dynamic based on create/update mode
    $("#employeeForm").validate({
        rules: {
            fullName: { required: true, minlength: 3 },
            email: { required: true, email: true },
            phone: { minlength: 10, maxlength: 10 },
            experience: { number: true, min: 0 }
        },
        messages: {
            fullName: "Please enter a valid name (min 3 characters)",
            email: "Enter a valid email",
            phone: "Enter a valid 10-digit phone number",
            experience: "Enter valid experience in years"
        }
    });
 
    // Search & filters
    $('#searchEmployee').on('keyup', debounce(filterEmployees, 300));
    $('#filterDesignation, #filterStatus').change(filterEmployees);

    // Edit Employee Skills button
    $('#btnEditEmployeeSkills').click(function() {
        openEditEmployeeSkillsModal();
    });

    // Show Skills modal - autocomplete employee name
    $('#btnShowSkills').click(() => {
        $('#showSkillEmployeeNameInput').val('');
        $('#employeeAutocompleteDropdown').html('').hide();
        $('#skillList').html('');
        $('#showSkillError').text('');
        $('#showSkillModal').fadeIn();
    });

    // Autocomplete input listener
    $('#showSkillEmployeeNameInput').on('input', function() {
        const query = $(this).val().toLowerCase().trim();
        const dropdown = $('#employeeAutocompleteDropdown');
        
        if (query.length < 1) {
            dropdown.hide();
            return;
        }
        
        const filtered = allEmployees.filter(emp => 
            emp.fullName.toLowerCase().includes(query)
        );
        
        if (filtered.length === 0) {
            dropdown.html('<div style="padding: 10px; color: #999;">No employees found</div>').show();
            return;
        }
        
        const options = filtered.map(emp => 
            `<div class="autocomplete-option" data-id="${emp.employeeID}" data-name="${emp.fullName}" style="padding: 10px; border-bottom: 1px solid #eee; cursor: pointer; hover: background: #f0f0f0;">
                <strong>${emp.fullName}</strong> (ID: ${emp.employeeID})
            </div>`
        ).join('');
        dropdown.html(options).show();
    });

    // Autocomplete option click
    $(document).on('click', '.autocomplete-option', function() {
        const empId = $(this).data('id');
        const empName = $(this).data('name');
        $('#showSkillEmployeeNameInput').val(empName);
        $('#employeeAutocompleteDropdown').hide();
        getEmployeeSkills(empId);
    });

    // Multi-select dropdown toggle
    $('#skillsMultiSelectButton').click(function(e) {
        e.preventDefault();
        const dropdown = $('#skillsMultiSelectDropdown');
        const button = $(this);
        
        dropdown.toggleClass('active');
        button.toggleClass('active');
        
        // Close dropdown when clicking outside
        $(document).on('click.multiselect', function(e) {
            if (!$(e.target).closest('.multi-select-container').length) {
                dropdown.removeClass('active');
                button.removeClass('active');
                $(document).off('click.multiselect');
            }
        });
    });

    // Prevent dropdown from closing when clicking inside it
    $('#skillsMultiSelectDropdown').on('click', function(e) {
        e.stopPropagation();
    });
});
 
// ---------------------------
// API Functions
// ---------------------------
 
// Get all employees
 
function getAllEmployees() {
    // Clear any previous inline errors
    $('.error-message').text('');
    showLoader(true);
    $.ajax({
        url: API_BASE_URL + '/api/Employee/GetAllEmployees',
        method: 'POST',
        contentType: 'application/json',
        data: '{}',
        success: function (res) {
            console.log("API Response:", res); // Debug
            if (res.employees && res.employees.length > 0) {
                allEmployees = res.employees;
                // Enrich employees with skills before displaying
                enrichEmployeesWithSkills(allEmployees);
            } else {
                showError(res.resultMessage || 'No employees found.');
                $('#employeeTableBody').html('<tr><td colspan="11" class="text-center">No employees found</td></tr>');
                showLoader(false);
            }
        },
        error: function (xhr) {
            console.error("Error:", xhr);
            showError('Error loading employees: ' + (xhr.responseText || xhr.statusText));
            $('#employeeTableBody').html('<tr><td colspan="11" class="text-center">Error loading employees</td></tr>');
            showLoader(false);
        }
    });
}

// Enrich employees with their skills via separate API calls
function enrichEmployeesWithSkills(employees) {
    let skillsFetchedCount = 0;
    const totalEmployees = employees.length;
    
    console.log(`Starting skill enrichment for ${totalEmployees} employees`);
    
    // Initialize skills for all employees
    employees.forEach(emp => {
        emp.skills = '';
    });
    
    // If no employees, display immediately
    if (totalEmployees === 0) {
        displayEmployees(allEmployees);
        showLoader(false);
        return;
    }
    
    // Fetch skills for each employee in parallel
    employees.forEach(emp => {
        $.ajax({
            url: API_BASE_URL + '/api/employee-skill/get-skills?employeeId=' + emp.employeeID,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({}),
            success: function (response) {
                console.log(`Skills API response for employee ${emp.employeeID} (${emp.fullName}):`, response);
                
                if (response && response.resultCode === 0 && response.employeeSkills) {
                    const skillsData = response.employeeSkills.skills;
                    
                    // If it's a string, use it directly
                    if (typeof skillsData === 'string' && skillsData.trim()) {
                        emp.skills = skillsData.trim();
                        console.log(`✓ Set skills (string) for ${emp.fullName}: "${emp.skills}"`);
                    }
                    // If it's an array, join the skill names
                    else if (Array.isArray(skillsData) && skillsData.length > 0) {
                        emp.skills = skillsData.map(s => {
                            if (typeof s === 'string') return s;
                            if (s.skillName) return s.skillName;
                            return JSON.stringify(s);
                        }).join(', ');
                        console.log(`✓ Set skills (array) for ${emp.fullName}: "${emp.skills}"`);
                    } else {
                        console.log(`! No skills found for ${emp.fullName}`);
                    }
                } else {
                    console.log(`! Invalid response format for ${emp.fullName}: resultCode=${response?.resultCode}`);
                }
                
                skillsFetchedCount++;
                console.log(`Skills fetch progress: ${skillsFetchedCount}/${totalEmployees}`);
                
                // When all skills are fetched, display the table
                if (skillsFetchedCount === totalEmployees) {
                    console.log('All skills fetched, displaying employees...');
                    displayEmployees(allEmployees);
                    showLoader(false);
                }
            },
            error: function (xhr) {
                console.error(`✗ Error fetching skills for employee ${emp.employeeID} (${emp.fullName}):`, xhr.status, xhr.statusText, xhr.responseText);
                skillsFetchedCount++;
                
                // Continue anyway - don't block the display
                if (skillsFetchedCount === totalEmployees) {
                    console.log('All skills fetched (with errors), displaying employees...');
                    displayEmployees(allEmployees);
                    showLoader(false);
                }
            }
        });
    });
}
 
 
// Get employee by ID
function getEmployeeByIdPrompt() {
    const id = prompt('Enter Employee ID:');
    if (!id) return;
    showLoader(true);
    $.ajax({
        url: API_BASE_URL + '/api/Employee/GetById/' + id,
        method: 'POST',
        contentType: 'application/json',
        data: '{}',
        success: function (res) {
            if (res.employee) openEmployeeModal('update', res.employee);
            else showError(res.resultMessage || 'Employee not found.');
        },
        error: function () { showError('Failed to fetch employee details.'); },
        complete: function () { showLoader(false); }
    });
}
 
// Delete employee by ID
function deleteEmployeeByIdPrompt() {
    const id = prompt('Enter Employee ID to delete:');
    if (!id || !confirm('Are you sure you want to delete this employee?')) return;
    showLoader(true);
    $.ajax({
        url: API_BASE_URL + '/api/Employee/Delete/' + id,
        method: 'POST',
        contentType: 'application/json',
        data: '{}',
        success: function (res) {
            if (res.resultCode === 0) {
                showSuccess(res.resultMessage || 'Employee deleted successfully!');
                getAllEmployees();
            } else {
                showError(res.resultMessage || 'Failed to delete employee.');
            }
        },
        error: function () { showError('Failed to delete employee.'); },
        complete: function () { showLoader(false); }
    });
}
 
// ---------------------------
// Modal & Form
// ---------------------------
 
// Open modal
function openEmployeeModal(mode, employee = null) {
    $('#employeeModal').fadeIn();
    $('#modalTitle').text(mode === 'add' ? 'Add Employee' : 'Update Employee');
    clearForm('employeeForm');
   
    // Show/hide Edit Skills button based on mode
    if (mode === 'update') {
        $('#btnEditEmployeeSkills').show();
    } else {
        $('#btnEditEmployeeSkills').hide();
    }
   
    // Update validation rules based on mode
    const validator = $("#employeeForm").validate();
    if (mode === 'add') {
        // Create mode - all fields required
        $('#fullName').prop('required', true);
        $('#email').prop('required', true);
        $('#gender').prop('required', true);
        $('#dateOfJoining').prop('required', true);
        $('#designation').prop('required', true);
        $('#experience').prop('required', true);
    } else {
        // Update mode - only ID is internally required
        $('#fullName').prop('required', false);
        $('#email').prop('required', false);
        $('#gender').prop('required', false);
        $('#dateOfJoining').prop('required', false);
        $('#designation').prop('required', false);
        $('#experience').prop('required', false);
    }
   
    if (employee) {
        $('#employeeId').val(employee.employeeID);
        $('#fullName').val(employee.fullName);
        $('#email').val(employee.email);
        $('#phone').val(employee.phone || '');
        $('#gender').val(employee.gender);
        $('#dateOfJoining').val(formatDateForInput(employee.dateOfJoining));
        $('#designation').val(employee.designation);
        $('#experience').val(employee.experienceInYears);
        $('#experienceMonths').val(employee.experienceInMonths || 0);
        // Set checkbox based on isActive status
        $('#isActive').prop('checked', employee.isActive === true);
        // Store current employee for skills modal
        window.currentEmployeeForSkills = employee;
    } else {
        $('#employeeId').val('');
        $('#dateOfJoining').val(formatDateForInput(new Date()));
        $('#experienceMonths').val(0);
        // Default to active for new employees
        $('#isActive').prop('checked', true);
        window.currentEmployeeForSkills = null;
    }
}
 
// Close modal
function closeEmployeeModal() {
    $('#employeeModal').fadeOut();
    clearForm('employeeForm');
}
 
// Save employee (Create/Update)
function saveEmployee() {
    const employeeId = $('#employeeId').val();
    const isEdit = employeeId !== '';
   
    const data = {};
   
    if (isEdit) {
        // Update mode - add employeeID and only changed fields
        data.employeeID = parseInt(employeeId);
       
        const fullName = $('#fullName').val();
        if (fullName) data.fullName = fullName;
       
        const email = $('#email').val();
        if (email) data.email = email;
       
        const phone = $('#phone').val();
        if (phone) data.phone = phone;
       
        const gender = $('#gender').val();
        if (gender) data.gender = gender.charAt(0).toUpperCase();
       
        const dateOfJoining = $('#dateOfJoining').val();
        if (dateOfJoining) data.dateOfJoining = dateOfJoining;
       
        const designation = $('#designation').val();
        if (designation) data.designation = designation;
       
        const experience = $('#experience').val();
        if (experience) data.experienceInYears = parseInt(experience);
       
        const experienceMonths = $('#experienceMonths').val();
        if (experienceMonths) data.experienceInMonths = parseInt(experienceMonths);
       
        // Always include isActive status
        data.isActive = $('#isActive').prop('checked');
    } else {
        // Create mode - all fields are required
        const genderVal = $('#gender').val();
        data.fullName = $('#fullName').val();
        data.email = $('#email').val();
        data.phone = $('#phone').val() || null;
        data.gender = genderVal ? genderVal.charAt(0).toUpperCase() : 'M';
        data.dateOfJoining = $('#dateOfJoining').val();
        data.designation = $('#designation').val();
        data.experienceInYears = parseInt($('#experience').val()) || 0;
        data.experienceInMonths = parseInt($('#experienceMonths').val()) || 0;
        // Set isActive based on checkbox
        data.isActive = $('#isActive').prop('checked');
    }
 
    const url = isEdit
        ? API_BASE_URL + '/api/Employee/UpdateEmployee'
        : API_BASE_URL + '/api/Employee/Create';
 
    showLoader(true);
    $.ajax({
        url: url,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(data),
        success: function (res) {
            if (res.resultCode === 0) {
                showSuccess(res.resultMessage || 'Employee saved successfully!');
                closeEmployeeModal();
                getAllEmployees();
            } else {
                showError(res.resultMessage || 'Error saving employee.');
            }
        },
        error: function (xhr) {
            // Attempt to parse server validation errors and show them inline
            $('.error-message').text('');
            let handled = false;
            try {
                const resp = xhr.responseJSON || (xhr.responseText ? JSON.parse(xhr.responseText) : null);
                if (resp) {
                    // If ASP.NET-style validation errors object exists
                    const errors = resp.errors || resp.Errors || resp.ModelState || null;
                    if (errors && typeof errors === 'object') {
                        // Map server field keys to our input spans (case-insensitive)
                        const fieldMap = {
                            'fullname': 'FullName',
                            'fullName': 'FullName',
                            'email': 'Email',
                            'phone': 'Phone',
                            'designation': 'Designation',
                            'dateofjoining': 'DateOfJoining',
                            'experience': 'Experience',
                            'experienceinyears': 'Experience',
                            'isactive': 'IsActive',
                            'gender': 'Gender'
                        };

                        Object.keys(errors).forEach(key => {
                            const messages = Array.isArray(errors[key]) ? errors[key] : [errors[key]];
                            // Try to find a matching input span by normalized name
                            const normalized = key.replace(/\s+/g, '').toLowerCase();
                            let serverKey = null;
                            // If key is like "FullName" or "Model.FullName"
                            const simpleKey = key.split('.').pop();
                            const simpleNorm = simpleKey.replace(/\s+/g, '').toLowerCase();
                            if (fieldMap[simpleNorm]) serverKey = fieldMap[simpleNorm];
                            else if (fieldMap[normalized]) serverKey = fieldMap[normalized];
                            else serverKey = simpleKey;

                            // Determine the span id we use: error<FieldName>
                            const spanId = '#error' + serverKey.charAt(0).toUpperCase() + serverKey.slice(1);
                            const msg = messages.join(' ');
                            if ($(spanId).length) {
                                $(spanId).text(msg);
                                handled = true;
                            } else {
                                // fallback: try lowercased field id like errorfullName
                                const altSpan = '#error' + simpleKey.charAt(0).toUpperCase() + simpleKey.slice(1);
                                if ($(altSpan).length) {
                                    $(altSpan).text(msg);
                                    handled = true;
                                }
                            }
                        });
                    }

                    // If there's a top-level message/resultMessage, show it too
                    if (resp.resultMessage && !handled) {
                        showError(resp.resultMessage);
                        handled = true;
                    }
                }
            } catch (e) {
                // parsing failed
                console.warn('Failed to parse validation errors', e);
            }

            if (!handled) {
                const text = xhr.responseText || xhr.statusText || 'Unknown error';
                // Try to avoid showing raw JSON; show brief message
                showError('Error saving employee: ' + (typeof text === 'string' && text.length > 200 ? text.slice(0,200) + '...' : text));
            }
        },
        complete: function () { showLoader(false); }
    });
}
 
// ---------------------------
// Table Display
function formatEmployeeSkills(skillsString) {
    if (!skillsString || typeof skillsString !== 'string' || skillsString.trim() === '') {
        return '<span style="color: #999; font-size: 12px;">—</span>';
    }
    
    const skills = skillsString.trim().split(',').map(s => s.trim()).filter(s => s && s.length > 0);
    
    if (skills.length === 0) {
        return '<span style="color: #999; font-size: 12px;">—</span>';
    }
    
    // Create short form text with comma separation
    const shortForms = skills.map(skill => {
        const shortForm = getSkillShortForm(skill);
        return `<span title="${skill}" style="cursor: pointer; color: #1976d2; font-weight: 500;">${shortForm}</span>`;
    }).join('<span style="color: #666; margin: 0 4px;">,</span> ');
    
    return shortForms;
}

// Generate short form for skill name
function getSkillShortForm(skillName) {
    const skillLower = skillName.toLowerCase().trim();
    
    // Common skill abbreviations
    const abbreviations = {
        'java': 'JAV',
        'javascript': 'JS',
        'python': 'PYT',
        'react': 'RCT',
        'angular': 'ANG',
        'vue': 'VUE',
        'node': 'NOD',
        'express': 'EXP',
        'mongodb': 'MDB',
        'sql': 'SQL',
        'mysql': 'SQL',
        'postgres': 'PSG',
        'postgresql': 'PSG',
        'html': 'HTML',
        'css': 'CSS',
        'aws': 'AWS',
        'azure': 'AZU',
        'docker': 'DKR',
        'kubernetes': 'K8S',
        'git': 'GIT',
        'cloud computing': 'CC',
        'machine learning': 'ML',
        'artificial intelligence': 'AI',
        'data science': 'DS',
        'react native': 'RN',
        'asp.net': 'ASP',
        'c#': 'C#',
        'typescript': 'TS',
        'spring': 'SPR',
        'hibernate': 'HBN',
        'rest api': 'API',
        'graphql': 'GQL',
        'typescript': 'TS',
        'webpack': 'WBP',
        'gulp': 'GLP',
        'jenkins': 'JKN',
        'git': 'GIT',
        'agile': 'AGI',
        'scrum': 'SCR'
    };
    
    // Check if exact match exists
    if (abbreviations[skillLower]) {
        return abbreviations[skillLower];
    }
    
    // Generate short form from first letters or first 3 characters
    const words = skillName.trim().split(/[\s\-\/\.]+/);
    if (words.length > 1) {
        // Multiple words - use first letter of each
        return words.map(w => w.charAt(0).toUpperCase()).join('').substring(0, 3);
    } else {
        // Single word - use first 3 characters
        return skillName.substring(0, 3).toUpperCase();
    }
}

// ---------------------------
 
function displayEmployees(employees) {
    const tbody = $('#employeeTableBody');
    tbody.empty();
    if (!employees || employees.length === 0) {
        tbody.html('<tr><td colspan="11" class="text-center">No employees found</td></tr>');
        return;
    }
 
    console.log(`=== DISPLAYING ${employees.length} EMPLOYEES ===`);
    const rows = [];
    employees.forEach((emp, idx) => {
        const empJson = JSON.stringify(emp).replace(/"/g, '&quot;');
        
        // Format skills as short text
        const skillsHtml = formatEmployeeSkills(emp.skills || emp.Skills || '');
        console.log(`[${idx}] Employee: ${emp.fullName}, Skills: "${emp.skills || emp.Skills || ''}", Formatted: ${skillsHtml}`);
        
        const row = `
            <tr>
                <td>${emp.employeeID}</td>
                <td>${emp.fullName}</td>
                <td>${emp.email}</td>
                <td>${emp.phone || '-'}</td>
                <td>${emp.gender === 'M' ? 'Male' : emp.gender === 'F' ? 'Female' : 'Other'}</td>
                <td>${emp.designation}</td>
                <td>${emp.experienceInYears} years</td>
                <td>${skillsHtml}</td>
                <td>${formatDate(emp.dateOfJoining)}</td>
                <td><span class="badge ${emp.isActive ? 'badge-success' : 'badge-danger'}">${emp.isActive ? 'Active' : 'Inactive'}</span></td>
                <td class="actions-cell">
                    <div class="table-actions">
                        <button class="btn btn-sm btn-edit" onclick="editEmployee('${empJson}')" title="Edit">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M12 20h9"/>
                                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
                            </svg>
                        </button>
                        <button class="btn btn-sm btn-delete" onclick="deleteEmployee(${emp.employeeID})" title="Delete">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <path d="M10 11v6" />
                                <path d="M14 11v6" />
                                <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                            </svg>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        rows.push(row);
    });
    
    // Initialize pagination with all rows
    initializePagination('employeeTableBody', rows);

     updateActiveEmployeeCount();
     
 
}
 
// Edit employee - helper function to parse JSON and open modal
function editEmployee(empJson) {
    const emp = JSON.parse(empJson.replace(/&quot;/g, '"'));
    openEmployeeModal('update', emp);
}
 
// Delete employee - helper function
function deleteEmployee(id) {
    if (!id || !confirm('Are you sure you want to delete this employee?')) return;
    showLoader(true);
    $.ajax({
        url: API_BASE_URL + '/api/Employee/Delete/' + id,
        method: 'POST',
        contentType: 'application/json',
        data: '{}',
        success: function (res) {
            if (res.resultCode === 0) {
                showSuccess(res.resultMessage || 'Employee deleted successfully!');
                getAllEmployees();
            } else {
                showError(res.resultMessage || 'Failed to delete employee.');
            }
        },
        error: function () { showError('Failed to delete employee.'); },
        complete: function () { showLoader(false); }
    });
}
 
// ---------------------------
// Helpers
// ---------------------------
 
function showLoader(show) { $('#loader').css('display', show ? 'flex' : 'none'); }
function showSuccess(msg) { $('#messageBox').removeClass().addClass('alert alert-success').text(msg).fadeIn().delay(3000).fadeOut(); }
function showError(msg) { $('#messageBox').removeClass().addClass('alert alert-danger').text(msg).fadeIn().delay(3000).fadeOut(); }
function clearForm(formId) { $('#' + formId)[0].reset(); }
function formatDate(dateStr) { return dateStr ? new Date(dateStr).toLocaleDateString() : '-'; }
function formatDateForInput(date) { const d = new Date(date); return `${d.getFullYear()}-${(d.getMonth()+1).toString().padStart(2,'0')}-${d.getDate().toString().padStart(2,'0')}`; }
function debounce(fn, delay) { let timer; return function () { clearTimeout(timer); timer = setTimeout(() => fn.apply(this, arguments), delay); }; }
 
// ---------------------------
// Search & Filter
// ---------------------------
 
function filterEmployees() {
    const search = $('#searchEmployee').val().toLowerCase();
    const designation = $('#filterDesignation').val();
    const status = $('#filterStatus').val();
 
    const filtered = allEmployees.filter(emp => {
        const matchesSearch = emp.fullName.toLowerCase().includes(search) || emp.email.toLowerCase().includes(search) || emp.designation.toLowerCase().includes(search);
        const matchesDesignation = designation === '' || emp.designation === designation;
        const matchesStatus = status === '' ||
            (status === 'active' && emp.isActive) ||
            (status === 'inactive' && !emp.isActive);
        return matchesSearch && matchesDesignation && matchesStatus;
    });
 
    displayEmployees(filtered);
}
 
function showActiveEmployeesCount() {
    const activeCount = allEmployees.filter(emp => emp.isActive === true).length;
    const totalCount = allEmployees.length;
   
    // Update the badge with the count
    $('#activeEmployeeCount').text(activeCount);
   
    // Show a message
    showSuccess(`Total Active Employees: ${activeCount} out of ${totalCount}`);
}
 
// Update the active employee count on page load and after any changes
function updateActiveEmployeeCount() {
    const activeCount = allEmployees.filter(emp => emp.isActive === true).length;
    $('#activeEmployeeCount').text(activeCount);
}
 
 
// ---------------------------
// ADD SKILL FUNCTIONS
// ---------------------------
 
// Open Modal + Load Data
function openAddSkillModal(employeeID = null) {
    $("#assignSkillError").text("");
    
    // Reset multi-select
    $(".skill-checkbox").prop("checked", false);
    $("#skillsMultiSelect").val("");
    $("#skillsMultiSelectValue").text("Select Skills").attr("class", "multi-select-placeholder");
    
    $("#addSkillModal").fadeIn();
 
    loadEmployeeDropdown(employeeID);
    loadSkillsDropdown();
}
 
// Close Modal
function closeAddSkillModal() {
    $("#addSkillModal").fadeOut();
}
 
// Load Employees Dropdown (from existing list)
function loadEmployeeDropdown(preSelectId) {
    const dropdown = $("#employeeDropdown");
    dropdown.empty();
    dropdown.append(`<option value="">Select Employee</option>`);
 
    allEmployees.forEach(e => {
        dropdown.append(`<option value="${e.employeeID}">${e.fullName}</option>`);
    });
 
    if (preSelectId) dropdown.val(preSelectId);

    // Add change event listener to fetch employee skills
    dropdown.off('change').on('change', function() {
        const empID = parseInt($(this).val());
        if (empID > 0) {
            fetchEmployeeExistingSkills(empID);
        } else {
            currentEmployeeSkills = [];
            updateSkillsCheckboxState();
        }
    });
}

// Fetch employee's existing skills
function fetchEmployeeExistingSkills(employeeID) {
    $.ajax({
        url: API_BASE_URL + "/api/employee-skill/get-skills?employeeId=" + employeeID,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({}),
        success: function (res) {
            if (res && res.resultCode === 0 && res.employeeSkills && res.employeeSkills.skills) {
                const skills = res.employeeSkills.skills.trim() 
                    ? res.employeeSkills.skills.split(",").map(s => s.trim()).filter(s => s) 
                    : [];
                currentEmployeeSkills = skills;
            } else {
                currentEmployeeSkills = [];
            }
            updateSkillsCheckboxState();
        },
        error: function () {
            currentEmployeeSkills = [];
            updateSkillsCheckboxState();
        }
    });
}

// Update checkbox state based on employee's existing skills
function updateSkillsCheckboxState() {
    $(".multi-select-item").each(function() {
        const checkbox = $(this).find("input[type='checkbox']");
        const skillId = checkbox.val();
        const label = $(this).find("label");
        
        // Check if skill exists in employee's current skills
        const skillName = label.text();
        const isAlreadyAssigned = currentEmployeeSkills.includes(skillName);
        
        if (isAlreadyAssigned) {
            // Disable the checkbox and mark item as disabled
            checkbox.prop("disabled", true);
            $(this).addClass("disabled");
            
            // Add visual indicator if not already present
            if (!label.find(".skill-already-assigned").length) {
                label.append('<span class="skill-already-assigned">(Already Assigned)</span>');
            }
        } else {
            // Enable the checkbox and remove disabled state
            checkbox.prop("disabled", false);
            $(this).removeClass("disabled");
            label.find(".skill-already-assigned").remove();
        }
    });
}
 
// Load Skills
function loadSkillsDropdown() {
    $.ajax({
        url: API_BASE_URL + "/api/Skill/GetAll",
        method: "POST",
        contentType: "application/json",
        data: "{}",
        success: function (res) {
            const skills = res.skills || res.data || res;
            const dropdown = $("#skillsMultiSelectDropdown");
            dropdown.empty();
 
            skills.forEach(s => {
                dropdown.append(`
                    <div class="multi-select-item">
                        <input type="checkbox" id="skill_${s.skillID}" value="${s.skillID}" class="skill-checkbox">
                        <label for="skill_${s.skillID}">${s.skillName}</label>
                    </div>
                `);
            });

            // Attach event listeners to checkboxes
            attachSkillCheckboxListeners();
            // Update checkbox state based on employee's existing skills
            updateSkillsCheckboxState();
        },
        error: function () {
            $("#assignSkillError").text("Failed to load skills.");
        }
    });
}

// Attach listeners to skill checkboxes
function attachSkillCheckboxListeners() {
    $(".skill-checkbox").off("change").on("change", function() {
        // Don't allow disabled checkboxes to be changed
        if ($(this).prop("disabled")) {
            $(this).prop("checked", false);
            return false;
        }
        updateSkillsDisplay();
    });

    // Prevent disabled checkboxes from being clicked
    $(".skill-checkbox:disabled").off("click").on("click", function(e) {
        e.preventDefault();
        return false;
    });
}

// Update the display text and hidden value
function updateSkillsDisplay() {
    const selected = $(".skill-checkbox:checked:not(:disabled)");
    const selectedIds = [];
    const selectedNames = [];

    selected.each(function() {
        selectedIds.push($(this).val());
        const label = $(this).closest(".multi-select-item").find("label");
        const skillName = label.text().replace(/\s*\(Already Assigned\)\s*$/, '');
        selectedNames.push(skillName);
    });

    // Update hidden input with comma-separated IDs
    $("#skillsMultiSelect").val(selectedIds.join(","));

    // Update display text
    const displayText = selectedNames.length > 0 
        ? selectedNames.join(", ") 
        : "Select Skills";
    const displayClass = selectedNames.length > 0 ? "multi-select-value" : "multi-select-placeholder";
    $("#skillsMultiSelectValue").text(displayText).attr("class", displayClass);
}
 
// Assign Skill to Employee
function assignSkill() {
    const employeeID = parseInt($("#employeeDropdown").val());
    
    // Get all selected skill IDs from the hidden input
    const skillIDsString = $("#skillsMultiSelect").val();
    let skillIDs = [];
    
    if (skillIDsString) {
        skillIDs = skillIDsString.split(",").map(id => parseInt(id.trim())).filter(id => id > 0);
    }

    if (!employeeID || employeeID <= 0) {
        $("#assignSkillError").text("⚠ Please select employee");
        return;
    }
    if (skillIDs.length === 0) {
        $("#assignSkillError").text("⚠ Please select at least one skill");
        return;
    }

    // Remove duplicates by converting to Set
    const uniqueSkillIDs = [...new Set(skillIDs)];

    // Assign each unique skill
    let assignedCount = 0;
    let errorCount = 0;

    uniqueSkillIDs.forEach(skillID => {
        $.ajax({
            url: API_BASE_URL + "/api/employee-skill/add-skill",
            method: "POST",
            contentType: "application/json",
            data: JSON.stringify({ employeeID, skillID }),
            success: function (res) {
                assignedCount++;
                if (assignedCount + errorCount === uniqueSkillIDs.length) {
                    if (errorCount === 0) {
                        showSuccess(`${assignedCount} Skill(s) Assigned Successfully!`);
                        closeAddSkillModal();
                    } else {
                        showSuccess(`${assignedCount} skill(s) assigned, ${errorCount} failed.`);
                    }
                }
            },
            error: function (xhr) {
                errorCount++;
                if (assignedCount + errorCount === uniqueSkillIDs.length) {
                    if (assignedCount === 0) {
                        const err = xhr.responseJSON?.errors
                            ? Object.values(xhr.responseJSON.errors).join(" ")
                            : "Error assigning skills!";
                        $("#assignSkillError").text(err);
                    } else {
                        showSuccess(`${assignedCount} skill(s) assigned, ${errorCount} failed.`);
                    }
                }
            }
        });
    });
}
 
// Open Show Skills Modal
$("#btnShowSkills").click(() => {
    $("#showSkillEmployeeId").val("");
    $("#skillList").html("");
    $("#showSkillError").text("");
    $("#btnLoadSkills").show();
    $("#showSkillEmployeeId").show();
    $("#showSkillModal").fadeIn();
});
 
// Close Modal
function closeShowSkillModal() {
    $("#showSkillModal").fadeOut();
}
 
// Fetch Skills for Employee ID
function getEmployeeSkills(employeeID = null) {
    // If called without parameter, get from input (fallback for direct calls)
    if (!employeeID) {
        employeeID = parseInt($("#showSkillEmployeeNameInput").attr('data-employee-id'));
    }

    if (!employeeID || employeeID <= 0) {
        $("#showSkillError").text("⚠ Please enter a valid Employee ID");
        return;
    }
 
    $("#showSkillError").text(""); // clear previous errors
 
    $.ajax({
        url: API_BASE_URL + "/api/employee-skill/get-skills?employeeId=" + employeeID,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({}),
        success: function (res) {
            console.log("Employee Skills API Response:", res);
            
            if (!res || res.resultCode !== 0 || !res.employeeSkills) {
                $("#skillList").html("<p style='color: #999;'>No skills found for this employee.</p>");
                return;
            }
 
            const emp = res.employeeSkills;
            console.log("Employee Data:", emp);
            
            const skills = emp.skills && emp.skills.trim() ? emp.skills.split(",").map(s => s.trim()).filter(s => s) : [];
            console.log("Parsed Skills:", skills);
 
            let html = `<div style="margin-bottom: 15px;"><strong style="font-size: 16px;">👤 ${emp.fullName}</strong></div>`;
            html += `<div style="margin-bottom: 10px;"><strong>Skills:</strong></div>`;
 
            if (skills.length > 0) {
                html += `<div style="background: #f5f5f5; padding: 10px; border-radius: 4px;">`;
                html += skills.map(s => `<div style="margin: 8px 0;">• <strong>${s}</strong></div>`).join("");
                html += `</div>`;
            } else {
                html += `<p style="color: #666; font-style: italic;">No skills assigned yet.</p>`;
            }
 
            $("#skillList").html(html);
        },
        error: function (xhr) {
            console.error("Error fetching skills:", xhr);
            $("#skillList").html("");
            const errorMsg = xhr.responseJSON?.resultMessage || "Failed to load skills";
            $("#showSkillError").text("❌ " + errorMsg);
        }
    });
}

// Edit Employee Skills Modal Functions
function openEditEmployeeSkillsModal() {
    if (!window.currentEmployeeForSkills) {
        showError('No employee selected');
        return;
    }

    const employee = window.currentEmployeeForSkills;
    $('#editSkillsEmployeeName').text(employee.fullName + ' (ID: ' + employee.employeeID + ')');
    $('#editSkillsError').text('');
    $('#employeeSkillsCheckboxList').html('<p style="color: #999; text-align: center;">Loading skills...</p>');
    $('#editEmployeeSkillsModal').fadeIn();

    // Fetch employee skills
    fetchEmployeeSkillsForEdit(employee.employeeID);
}

function closeEditEmployeeSkillsModal() {
    $('#editEmployeeSkillsModal').fadeOut();
    $('#employeeSkillsCheckboxList').html('');
    $('#editSkillsError').text('');
}

function fetchEmployeeSkillsForEdit(employeeId) {
    $.ajax({
        url: API_BASE_URL + "/api/employee-skill/get-skills?employeeId=" + employeeId,
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify({}),
        success: function (response) {
            console.log('Skills response:', response);
            
            if (!response || response.resultCode !== 0 || !response.employeeSkills) {
                $('#employeeSkillsCheckboxList').html('<p style="color: #999;">No skills assigned to this employee.</p>');
                return;
            }

            const emp = response.employeeSkills;
            const skills = emp.skills && emp.skills.trim() ? emp.skills.split(",").map(s => s.trim()).filter(s => s) : [];
            
            if (skills.length === 0) {
                $('#employeeSkillsCheckboxList').html('<p style="color: #999;">No skills assigned to this employee.</p>');
                return;
            }

            // Fetch all skills to get skill IDs for removal
            fetchAllSkillsForMapping(skills, employeeId);
        },
        error: function (xhr) {
            console.error('Error fetching skills:', xhr);
            const errorMsg = xhr.responseJSON?.resultMessage || 'Failed to load skills';
            $('#employeeSkillsCheckboxList').html('<p style="color: red;">Error: ' + errorMsg + '</p>');
        }
    });
}

function fetchAllSkillsForMapping(employeeSkillNames, employeeId) {
    $.ajax({
        url: API_BASE_URL + '/api/Skill/GetAll',
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        success: function (response) {
            const allSkills = Array.isArray(response) ? response : (response.skills || response.data || []);
            
            // Create mapping of skill name to skill ID
            const skillNameToId = {};
            allSkills.forEach(skill => {
                if (skill.skillName) {
                    skillNameToId[skill.skillName.toLowerCase()] = skill.skillID;
                }
            });

            console.log('Skill mapping:', skillNameToId);
            renderEmployeeSkillsCheckboxes(employeeSkillNames, skillNameToId);
        },
        error: function (xhr) {
            console.error('Error fetching all skills:', xhr);
            // Fallback: just use index as ID
            const skillNameToId = {};
            employeeSkillNames.forEach((skill, idx) => {
                skillNameToId[skill.toLowerCase()] = idx;
            });
            renderEmployeeSkillsCheckboxes(employeeSkillNames, skillNameToId);
        }
    });
}

function renderEmployeeSkillsCheckboxes(skillNames, skillNameToId) {
    let html = '<div style="padding: 10px;">';
    skillNames.forEach((skillName, index) => {
        const skillId = skillNameToId[skillName.toLowerCase()] || index;
        html += `
            <div style="margin: 10px 0; display: flex; align-items: center;">
                <input type="checkbox" id="skillCheckbox_${index}" class="skill-to-remove" value="${skillId}" data-skill-name="${skillName}" style="margin-right: 10px; cursor: pointer;">
                <label for="skillCheckbox_${index}" style="cursor: pointer; flex: 1;">${skillName}</label>
            </div>
        `;
    });
    html += '</div>';
    
    $('#employeeSkillsCheckboxList').html(html);
}

function removeSelectedSkills() {
    if (!window.currentEmployeeForSkills) {
        showError('No employee selected');
        return;
    }

    // Get selected skills with their IDs and names
    const selectedSkills = [];
    $('#employeeSkillsCheckboxList input[type="checkbox"].skill-to-remove:checked').each(function() {
        selectedSkills.push({
            skillID: parseInt($(this).val()),
            skillName: $(this).data('skill-name')
        });
    });

    if (selectedSkills.length === 0) {
        $('#editSkillsError').text('⚠️ Please select at least one skill to remove').addClass('show');
        return;
    }

    if (!confirmAction('Remove ' + selectedSkills.length + ' skill(s) from this employee?')) {
        return;
    }

    $('#editSkillsError').text('');
    showLoader(true);

    const employeeId = window.currentEmployeeForSkills.employeeID;
    let successCount = 0;
    let errorCount = 0;
    const totalSkills = selectedSkills.length;

    console.log('=== REMOVING SKILLS ===');
    console.log('Employee ID:', employeeId);
    console.log('Skills to remove:', selectedSkills);
    console.log('======================');

    // Remove each skill
    selectedSkills.forEach(skill => {
        console.log('Removing skill:', skill);
        $.ajax({
            url: API_BASE_URL + '/api/employee-skill/remove-skill',
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify({
                employeeID: employeeId,
                skillID: skill.skillID
            }),
            success: function (response) {
                console.log('Remove skill response:', response);
                if (response && response.resultCode === 0) {
                    successCount++;
                    console.log(`✓ Removed skill: ${skill.skillName}`);
                } else {
                    errorCount++;
                    console.log(`✗ Failed to remove skill: ${skill.skillName} - ${response?.resultMessage || 'Unknown error'}`);
                }
                
                // Check if all requests completed
                if (successCount + errorCount === totalSkills) {
                    handleRemoveSkillsCompletion(successCount, errorCount, employeeId);
                }
            },
            error: function (xhr) {
                const errorMsg = xhr.responseJSON?.resultMessage || xhr.responseJSON?.message || xhr.statusText || 'Unknown error';
                console.error(`Error removing skill '${skill.skillName}':`, errorMsg, xhr);
                $('#editSkillsError').text(`✗ Error removing ${skill.skillName}: ${errorMsg}`).addClass('show');
                errorCount++;
                
                if (successCount + errorCount === totalSkills) {
                    handleRemoveSkillsCompletion(successCount, errorCount, employeeId);
                }
            }
        });
    });
}

function handleRemoveSkillsCompletion(successCount, errorCount, employeeId) {
    showLoader(false);

    if (successCount > 0 && errorCount === 0) {
        showSuccess(`${successCount} skill(s) removed successfully`);
        // Refresh skills display
        fetchEmployeeSkillsForEdit(employeeId);
    } else if (successCount > 0) {
        showWarning(`${successCount} skill(s) removed, ${errorCount} failed`);
        fetchEmployeeSkillsForEdit(employeeId);
    } else {
        showError(`Failed to remove skills: ${errorCount} error(s)`);
    }
}
