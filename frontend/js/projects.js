let allProjects = [];
let currentProjectIdForSkill = null;
let currentProjectIdForDeleteSkill = null;
let allSkillsList = []; // cached skills list

$(document).ready(function() {
    // initial load
    getAllProjects();

    // load skills list for selects used in add/remove modals
    fetchAllSkills();

    // open create modal
    $('#btnAddProject').click(function() { openProjectModal('create'); });

    // delegated handlers for edit/delete (buttons rendered with data attributes)
    $('#projectCardsContainer').on('click', '.btn-edit', function() {
        const id = $(this).attr('data-id');
        console.log('Edit clicked for project ID:', id);
        editProject(id);
    });

    $('#projectCardsContainer').on('click', '.btn-delete', function() {
        const id = $(this).attr('data-id');
        console.log('Delete clicked for project ID:', id);
        deleteProject(id);
    });

    // add-skill/remove-skill handlers removed; they now work inline in the View Skills modal

    // view-skills handler
    $('#projectCardsContainer').on('click', '.btn-view-skills', function() {
        const projectId = $(this).attr('data-id');
        viewProjectSkills(projectId);
    });

    // assign employee handler - opens allocation modal prefilled with project
    $('#projectCardsContainer').on('click', '.btn-assign', function() {
        const projectId = $(this).attr('data-id');
        const projectName = $(this).attr('data-name');
        const projStart = $(this).attr('data-start');
        const projEnd = $(this).attr('data-end');
        const projStatus = $(this).attr('data-status') || '';
        if ((projStatus || '').toLowerCase() === 'inactive') {
            showError('Not allowed to assign employees to Inactive project');
            return;
        }
        // Use allocation.js functions to open modal and populate lists
        if (typeof openAllocationModal === 'function') {
            openAllocationModal();

            // ensure employees list refreshed (openAllocationModal already refreshes, but safe to call)
            if (typeof loadEmployeesForDropdown === 'function') loadEmployeesForDropdown();

            // set hidden project id and readonly project name in the modal
            $('#allocationProjectId').val(projectId);
            $('#allocationProjectName').val(projectName);

            // Update capacity info shown inside allocation modal
            if (typeof updateAllocationCapacityInfo === 'function') updateAllocationCapacityInfo(projectId);

            // compute min start date (today or project start, whichever is later)
            const todayStr = formatDateForInput(new Date());
            let minStart = todayStr;
            if (projStart) {
                const ps = formatDateForInput(new Date(projStart));
                if (ps > minStart) minStart = ps;
            }
            $('#allocationStartDate').attr('min', minStart).val(minStart);

            // set max end date to project end if provided
            if (projEnd) {
                const pe = formatDateForInput(new Date(projEnd));
                $('#allocationEndDate').attr('max', pe);
                // if current end date exceeds project end, clamp it
                const curEnd = $('#allocationEndDate').val();
                if (curEnd && curEnd > pe) $('#allocationEndDate').val(pe);
            } else {
                $('#allocationEndDate').removeAttr('max');
            }

            // clear project id when modal closed
            $(document).off('click.assignProj').on('click.assignProj', '#allocationModal .close, #btnCancelAllocation', function() {
                $('#allocationProjectId').val('');
                $('#allocationProjectName').val('');
                $(document).off('click.assignProj');
            });
        } else {
            showError('Allocation module not loaded');
        }
    });

    // inline add skill in skills modal
    $('#skillsModal').on('click', '#btnInlineAddSkill', function() {
        const skillId = $('#inlineAddSkillSelect').val();
        if (!skillId) {
            $('#inlineAddSkillError').text('Please select a skill');
            return;
        }
        showLoader(true);
        addSkillToProject(currentProjectIdForSkill, Number(skillId));
    });

    // inline remove skill in skills modal
    $('#skillsModal').on('click', '#btnInlineRemoveSkill', function() {
        const skillId = $('#inlineRemoveSkillSelect').val();
        if (!skillId) {
            $('#inlineRemoveSkillError').text('Please select a skill to remove');
            return;
        }
        showLoader(true);
        removeSkillFromProject(currentProjectIdForSkill, Number(skillId));
    });

    // close skills modal
    $('#closeSkillsModal').click(function() {
        $('#skillsModal').fadeOut();
        currentProjectIdForSkill = null;
        currentProjectIdForDeleteSkill = null;
    });

    // close modal
    $('.close, #btnCancelProject').click(function() { closeProjectModal(); });

    // form submit
    $('#projectForm').submit(function(e) {
        e.preventDefault();
        if (typeof $('#projectForm').valid === 'function') {
            if (!$('#projectForm').valid()) return;
        }
        saveProject();
    });

    // search + filter
    $('#searchProject').on('keyup', debounce(function() { filterProjects(); }, 300));
    $('#filterStatus').change(function() { filterProjects(); });
});


function getAllProjects() {
    $.ajax({
        url: API_BASE_URL + API_ENDPOINTS.projects,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        success: function(res) {
            // data loaded
            // Backend returns array directly
            allProjects = Array.isArray(res) ? res : (res.projects || res.data || res.result || []);
            if (!Array.isArray(allProjects)) allProjects = [];
            displayProjects(allProjects);
        },
        error: function(xhr) {
            $('#projectTableBody').html('<tr><td colspan="8" class="text-center">Error loading projects</td></tr>');
            handleAjaxError(xhr);
        }
    });
}

function displayProjects(projects) {
    const container = $('#projectCardsContainer');
    container.empty();

    if (!projects || projects.length === 0) {
        container.html('<div class="text-center" style="padding: 2rem; grid-column: 1/-1;">No projects found</div>');
        return;
    }

    projects.forEach(project => {
        // Check if end date has passed and mark as completed
        let displayStatus = normalizeStatus(project.projectStatus);
        
        if (project.endDate) {
            const endDate = new Date(project.endDate);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (endDate < today && project.projectStatus !== 'Completed') {
                displayStatus = 'Completed';
            }
        }

              const statusClass = displayStatus === 'Active' ? 'badge-success' :
            displayStatus === 'NotStarted' ? 'badge-info' :
            displayStatus === 'OnHold' ? 'badge-info' :
            displayStatus === 'Completed' ? 'badge-info' :
            displayStatus === 'Inactive' ? 'badge-danger' : 'badge-secondary';
 

        const card = `
            <div class="project-card">
                <div class="card-header">
                    <h3>${project.projectName ?? 'Untitled'}</h3>
                    <span class="badge ${statusClass}">${displayStatus ?? ''}</span>
                </div>
                <div class="card-body">
                    <div class="card-grid">
                        <div class="card-field">
                            <label>Project ID</label>
                            <p>${project.projectID ?? '-'}</p>
                        </div>
                        <div class="card-field">
                            <label>Client</label>
                            <p>${project.clientName ?? '-'}</p>
                        </div>
                        <div class="card-field">
                            <label>Capacity</label>
                            <p>${project.capacity ?? '-'} members</p>
                        </div>
                        <div class="card-field">
                            <label>Start Date</label>
                            <p>${formatDate(project.startDate) ?? '-'}</p>
                        </div>
                        <div class="card-field">
                            <label>End Date</label>
                            <p>${formatDate(project.endDate) ?? '-'}</p>
                        </div>
                    </div>
                </div>
                <div class="card-footer">
                   <div class="skills-view">
                   <button class="btn btn-sm btn-view-skills" data-id="${project.projectID}" title="View Skills">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg> View Skills
                    </button>
                    <!-- Add/Delete skill buttons were moved to the skills modal -->
                    </div>
                    <div class="secondary-buttons">
                        <button class="btn btn-sm btn-assign ${displayStatus === 'Inactive' ? 'assign-disabled' : ''}" data-id="${project.projectID}" data-status="${displayStatus}" data-name="${escapeHtml(project.projectName)}" data-start="${project.startDate || ''}" data-end="${project.endDate || ''}" title="Assign Employee" aria-label="Assign Employee">
                            <svg width="16" height="16" viewBox="0 0 91 91" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                <g>
                                <path d="M71.619,16.685c-10.5,0-19.045,8.545-19.045,19.051c0,10.504,8.545,19.051,19.045,19.051   c10.508,0,19.055-8.547,19.055-19.051C90.674,25.229,82.127,16.685,71.619,16.685z M79.365,38.407h-5.438v5.439   c0,1.385-1.123,2.506-2.506,2.506s-2.504-1.121-2.504-2.506v-5.439h-5.439c-1.383,0-2.506-1.121-2.506-2.506   c0-1.383,1.123-2.504,2.506-2.504h5.439v-5.436c0-1.383,1.121-2.504,2.504-2.504s2.506,1.121,2.506,2.504v5.436h5.438   c1.383,0,2.504,1.121,2.504,2.504C81.869,37.286,80.748,38.407,79.365,38.407z" fill="#000000"/>

                                <g>

                                <polygon fill="#000000" points="25.506,55.183 21.086,78.269 26.541,82.632 31.99,78.272 27.504,55.183   "/>

                                <path d="M43.961,47.731c-3.236,3.193-7.326,5.506-11.889,6.576l4.76,24.412c0.18,0.859-0.139,1.744-0.82,2.289    l-2.051,1.639c5.709-0.682,11.896-2.17,18.375-4.889V59.64C52.336,54.269,49.566,50.374,43.961,47.731z" fill="#000000"/>

                                <path d="M20.922,54.384c-4.67-1.041-8.855-3.381-12.152-6.635c-5.375,2.635-8.027,6.525-8.027,11.891v18.205    c2.584,1.201,9.234,3.908,18.488,4.896l-2.162-1.73c-0.682-0.547-1.002-1.428-0.826-2.283L20.922,54.384z" fill="#000000"/>

                                <path d="M26.35,50.341c11.309,0,20.506-9.262,20.506-20.648S37.658,9.044,26.35,9.044    c-11.299,0-20.492,9.262-20.492,20.648S15.051,50.341,26.35,50.341z" fill="#000000"/>

                                </g>

                                </g>
                            </svg>
                        </button>
                    <button class="btn btn-sm btn-edit" data-id="${project.projectID}" title="Edit">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M12 20h9"/>
                            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
                        </svg>
                    </button>
                    <button class="btn btn-sm btn-delete" data-id="${project.projectID}" title="Delete Project" aria-label="Delete Project">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                            <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                        </svg>
                    </button></div>
                </div>
            </div>
        `;
        container.append(card);
    });
}

// Normalize various status spellings/aliases to canonical values used in the UI
function normalizeStatus(raw) {
    if (!raw && raw !== '') return raw;
    const s = ('' + raw).trim().toLowerCase();
    if (!s) return raw;
    const onHoldAliases = new Set (['OnHold','on hold','on_hold','on-hold']);
    const inactiveAliases = new Set(['inactive','in-active','in_active','inactive']);
    const completedAliases = new Set(['completed','complete']);
    const notStartedAliases = new Set (['NotStarted','Not Started','notstarted']);
    const activeAliases = new Set(['active']);

    if (inactiveAliases.has(s)) return 'Inactive';
    if (notStartedAliases.has(s)) return 'NotStarted';
    if (onHoldAliases.has(s)) return 'OnHold';
    if (completedAliases.has(s)) return 'Completed';
    if (activeAliases.has(s)) return 'Active';

    // If it's already one of the canonical values (maybe different casing), normalize casing
    if (s === 'active') return 'Active';
    if (s === 'NotStarted') return 'NotStarted';
    if (s === 'OnHold') return 'OnHold';
    if (s === 'inactive') return 'Inactive';
    if (s === 'completed') return 'Completed';

    // Unknown value: return original (will be shown as-is)
    return raw;
}

function filterProjects() {
    const searchTerm = ($('#searchProject').val() || '').toLowerCase();
    const status = $('#filterStatus').val();

    let filtered = allProjects || [];

    if (searchTerm) {
        filtered = filtered.filter(p =>
            (p.projectName || '').toLowerCase().includes(searchTerm) ||
            (p.clientName || '').toLowerCase().includes(searchTerm)
        );
    }

    if (status) {
        filtered = filtered.filter(p => (p.projectStatus) === status);
    }

    displayProjects(filtered);
}

function openProjectModal(mode = 'create', project = null) {
    $('#projectForm')[0].reset();
    if (mode === 'update' && project) {
        $('#modalTitle').text('Edit Project');
        $('#projectId').val(project.projectID ?? '');
        $('#projectName').val(project.projectName ?? '');
        $('#clientName').val(project.clientName ?? '');
        $('#capacity').val(project.capacity ?? '');
        $('#startDate').val(formatDateForInput(project.startDate));
        $('#endDate').val(formatDateForInput(project.endDate));
        
        // Normalize status values for the form dropdown so the user sees a valid option
        let statusValue = normalizeStatus(project.projectStatus) ?? 'Active';
        // Ensure we pick a known option; fallback to 'Inactive' if normalization produced unknown
        const allowed = ['Active','Inactive','Completed','OnHold','NotStarted'];
        if (!allowed.includes(statusValue)) statusValue = 'Inactive';
        $('#projectStatus').val(statusValue);
        
        // set required attributes for create only
        setFormRequired(false);
    } else {
        $('#modalTitle').text('Create Project');
        $('#projectId').val('');
        $('#projectStatus').val('Active');
        $('#startDate').val(formatDateForInput(new Date()));
        setFormRequired(true);
    }

    $('#projectModal').fadeIn();
}

function closeProjectModal() {
    $('#projectModal').fadeOut();
    clearForm('projectForm');
}

function setFormRequired(required) {
    if (required) {
        $('#projectName').attr('required', 'required');
        $('#clientName').attr('required', 'required');
        $('#capacity').attr('required', 'required');
    } else {
        $('#projectName').removeAttr('required');
        $('#clientName').removeAttr('required');
        $('#capacity').removeAttr('required');
    }
}

function saveProject() {
    const projectId = $('#projectId').val();
    const isEdit = projectId !== '' && projectId !== undefined;

    if (!isEdit) {
        // validate required fields for create
        if (!$('#projectName').val() || !$('#clientName').val()) {
            showError('Project name and client name are required.');
            return;
        }
    }

    // Build payload. For updates, send only provided fields (partial update)
    const payload = {};
    if (isEdit) payload.projectID = Number(projectId);

    const name = $('#projectName').val();
    const client = $('#clientName').val();
    const cap = $('#capacity').val();
    const sDate = $('#startDate').val();
    const eDate = $('#endDate').val();
    let status = $('#projectStatus').val();

    if (name) payload.projectName = name;
    if (client) payload.clientName = client;
    if (cap) payload.capacity = Number(cap);
    if (sDate) payload.startDate = sDate;
    if (eDate) payload.endDate = eDate;
    
    // Send the selected status exactly as provided by the form
    if (status) payload.projectStatus = status;

    // Track whether we've retried with alternate status to satisfy API validation
    let statusRetryAttempted = false;

    showLoader(true);

    // Try multiple endpoint variations if first one fails
    const endpoints = isEdit 
        ? [`${API_BASE_URL}/api/Project/Update`, `${API_BASE_URL}/api/Project/UpdateProject`]
        : [`${API_BASE_URL}/api/Project/Add`, `${API_BASE_URL}/api/Project/Create`, `${API_BASE_URL}/api/Project/AddProject`];

    let currentEndpointIndex = 0;

    function attemptSave() {
        const url = endpoints[currentEndpointIndex];
        console.log(`Attempting ${isEdit ? 'update' : 'create'} at: ${url}`);
        console.log('Payload:', payload);

        $.ajax({
            url: url,
            method: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(payload),
            success: function(res) {
                showLoader(false);
                
                // Handle response from stored procedure
                const statusCode = res.statusCode ?? res.resultCode ?? res.code ?? 0;
                const statusMessage = res.statusMessage || res.resultMessage || res.message || 'Action completed successfully';
                
                console.log(`Response: statusCode=${statusCode}, message=${statusMessage}`);
                
                if (statusCode === 0) {
                    showSuccess(statusMessage);
                    closeProjectModal();
                    getAllProjects();
                    
                    // Refresh bench report if it's loaded (project status change affects bench employees)
                    if (typeof loadBenchReport === 'function') {
                        console.log('Refreshing bench report after project status change...');
                        loadBenchReport();
                    }
                } else {
                    // Show validation error from stored procedure
                    showError(statusMessage);
                }
            },
            error: function(xhr) {
                console.log(`Failed at ${url}: ${xhr.status}`);
                console.log('Error response:', xhr.responseJSON || xhr.responseText || xhr);

                // If validation specifically complains about ProjectStatus and we sent 'Inactive',
                // some APIs expect 'OnHold' instead. Retry once with mapped value to be resilient.
                try {
                    const resp = xhr.responseJSON || (xhr.responseText && JSON.parse(xhr.responseText)) || null;
                    const projectStatusErrors = resp && resp.errors && resp.errors.ProjectStatus;
                    const message = resp && resp.title ? resp.title : (resp && resp.message) || '';

                    if (!statusRetryAttempted && payload.projectStatus === 'Inactive' && (projectStatusErrors || /OnHold/i.test(message))) {
                        console.log('API expects OnHold. Retrying once with projectStatus = "OnHold"');
                        statusRetryAttempted = true;
                        payload.projectStatus = 'OnHold';
                        attemptSave();
                        return;
                    }
                } catch (e) {
                    // ignore parse errors
                }

                // Try next endpoint if available
                if (currentEndpointIndex < endpoints.length - 1) {
                    currentEndpointIndex++;
                    attemptSave();
                } else {
                    showLoader(false);
                    handleAjaxError(xhr);
                }
            }
        });
    }

    attemptSave();
}

function editProject(id) {
    // Find the project in the allProjects array
    const project = allProjects.find(p => p.projectID == id);
    if (project) {
        openProjectModal('update', project);
    } else {
        showError('Project not found');
    }
}

function deleteProject(id) {
    if (!confirmAction('Are you sure you want to delete this project?')) return;

    showLoader(true);
    
    // Try multiple endpoint variations
    const endpoints = [
        `${API_BASE_URL}/api/Project/Delete/${id}`,
        `${API_BASE_URL}/api/Project/DeleteProject/${id}`,
        `${API_BASE_URL}/api/Project/${id}/Delete`,
        // fallback patterns: POST with body { projectID }
        `${API_BASE_URL}/api/Project/Delete`,
        `${API_BASE_URL}/api/Project/DeleteProject`
    ];

    let currentEndpointIndex = 0;

    function attemptDelete() {
        const url = endpoints[currentEndpointIndex];
        console.log(`Attempting delete at: ${url}`);

        // If endpoint expects id in body, include it; otherwise send empty object
        const ajaxData = (url.endsWith('/Delete') || url.endsWith('/DeleteProject')) ? JSON.stringify({ projectID: id }) : JSON.stringify({});

        $.ajax({
            url: url,
            method: 'POST',
            contentType: 'application/json',
            data: ajaxData,
            success: function(res) {
                showLoader(false);
                
                // Handle response from stored procedure
                const statusCode = res.statusCode ?? res.resultCode ?? res.code ?? 0;
                const statusMessage = res.statusMessage || res.resultMessage || res.message || 'Deleted successfully';
                
                console.log(`Delete response: statusCode=${statusCode}, message=${statusMessage}`);
                
                if (statusCode === 0) {
                    showSuccess(statusMessage);
                    getAllProjects();
                    
                    // Refresh bench report if it's loaded (project deletion affects bench employees)
                    if (typeof loadBenchReport === 'function') {
                        console.log('Refreshing bench report after project deletion...');
                        loadBenchReport();
                    }
                } else {
                    showError(statusMessage);
                }
            },
            error: function(xhr) {
                console.log(`Failed at ${url}: ${xhr.status}`);
                // Try next endpoint if available
                if (currentEndpointIndex < endpoints.length - 1) {
                    currentEndpointIndex++;
                    attemptDelete();
                } else {
                    showLoader(false);
                    handleAjaxError(xhr);
                }
            }
        });
    }

    attemptDelete();
}

// Add skill to project API call and refresh modal
function addSkillToProject(projectID, skillID) {
    const url = API_BASE_URL + '/api/ProjectSkills/add-skill';
    const payload = { projectID: projectID, skillID: skillID };

    $.ajax({
        url: url,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(payload),
        success: function(res) {
            const statusCode = res.resultCode ?? res.statusCode ?? res.code ?? 0;
            const message = res.resultMessage || res.statusMessage || res.message || 'Skill added to project';
            if (statusCode === 0) {
                showSuccess(message);
                // Clear inline form and refresh modal to show updated skills
                $('#inlineAddSkillSelect').val('');
                $('#inlineAddSkillError').text('');
                viewProjectSkills(projectID);
            } else {
                showLoader(false);
                showError(message);
            }
        },
        error: function(xhr) {
            showLoader(false);
            handleAjaxError(xhr);
        }
    });
}

// Remove skill from project API call and refresh modal
function removeSkillFromProject(projectID, skillID) {
    const url = API_BASE_URL + '/api/ProjectSkills/remove-skill';
    const payload = { projectID: projectID, skillID: skillID };

    $.ajax({
        url: url,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(payload),
        success: function(res) {
            const statusCode = res.resultCode ?? res.statusCode ?? res.code ?? 0;
            const message = res.resultMessage || res.statusMessage || res.message || 'Skill removed from project';
            if (statusCode === 0) {
                showSuccess(message);
                // Clear inline form and refresh modal to show updated skills
                $('#inlineRemoveSkillSelect').val('');
                $('#inlineRemoveSkillError').text('');
                viewProjectSkills(projectID);
            } else {
                showLoader(false);
                showError(message);
            }
        },
        error: function(xhr) {
            showLoader(false);
            handleAjaxError(xhr);
        }
    });
}

// View project skills modal with inline add/remove forms
function viewProjectSkills(projectID) {
    showLoader(true);
    const url = API_BASE_URL + '/api/ProjectSkills/project-skills';
    
    // Ensure projectID is a number
    const numericProjectID = Number(projectID);
    currentProjectIdForSkill = numericProjectID;
    currentProjectIdForDeleteSkill = numericProjectID;

    $.ajax({
        url: url,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(numericProjectID),
        success: function(res) {
            showLoader(false);
            const statusCode = res.resultCode ?? res.statusCode ?? res.code ?? 0;
            
            if (statusCode === 0 && res.projectSkills && res.projectSkills.length > 0) {
                const projectSkill = res.projectSkills[0];
                const projectName = projectSkill.projectName || 'Project';
                const skillsRequired = projectSkill.skillsRequired || 'No skills assigned';
                
                $('#skillsModalTitle').text(projectName + ' - Skills');
                const skillsHtml = `
                    <div style="margin-bottom: 1.5rem;">
                        <h4 style="margin-bottom: 0.5rem; color: #2c3e50;">Skills Required:</h4>
                        <p style="margin: 0; color: #333; line-height: 1.8;">${skillsRequired}</p>
                    </div>
                    
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1.5rem;">
                        <!-- Add Skill Section -->
                        <div style="padding: 1rem; background: white; border-radius: 6px; border: 1px solid #ddd;">
                            <h5 style="margin-top: 0; color: #2c3e50; font-size: 0.95rem;">Add Skill</h5>
                            <div class="form-group" style="margin-bottom: 0.75rem;">
                                <label for="inlineAddSkillSelect" style="font-size: 0.85rem; color: #555; margin-bottom: 0.3rem; display: block;">Select Skill</label>
                                <select id="inlineAddSkillSelect" style="width: 100%; padding: 0.6rem; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem;">
                                    <option value="">Choose skill...</option>
                                </select>
                                <span class="error-message" id="inlineAddSkillError" style="font-size: 0.8rem; color: #e74c3c; display: block; margin-top: 0.25rem;"></span>
                            </div>
                            <button id="btnInlineAddSkill" type="button" class="btn" style="background:#2ecc71;color:#fff;border-radius:6px;padding:8px 12px;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;border:none;cursor:pointer;font-weight:600;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                                <span>Add Skill</span>
                            </button>
                        </div>
                        
                        <!-- Remove Skill Section -->
                        <div style="padding: 1rem; background: white; border-radius: 6px; border: 1px solid #ddd;">
                            <h5 style="margin-top: 0; color: #2c3e50; font-size: 0.95rem;">Remove Skill</h5>
                            <div class="form-group" style="margin-bottom: 0.75rem;">
                                <label for="inlineRemoveSkillSelect" style="font-size: 0.85rem; color: #555; margin-bottom: 0.3rem; display: block;">Select Skill</label>
                                <select id="inlineRemoveSkillSelect" style="width: 100%; padding: 0.6rem; border: 1px solid #ddd; border-radius: 4px; font-size: 0.9rem;">
                                    <option value="">Choose skill...</option>
                                </select>
                                <span class="error-message" id="inlineRemoveSkillError" style="font-size: 0.8rem; color: #e74c3c; display: block; margin-top: 0.25rem;"></span>
                            </div>
                            <button id="btnInlineRemoveSkill" type="button" class="btn" style="background:#ff6b6b;color:#fff;border-radius:6px;padding:8px 12px;width:100%;display:flex;align-items:center;justify-content:center;gap:8px;border:none;cursor:pointer;font-weight:600;">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#ff0000" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /></svg>
                                <span>Remove Skill</span>
                            </button>
                        </div>
                    </div>
                `;
                $('#skillsModalBody').html(skillsHtml);
                // Populate the inline selects with cached skills
                populateInlineSkillSelects();
                $('#skillsModal').fadeIn();
            } else {
                showError(res.resultMessage || 'No skills found for this project');
            }
        },
        error: function(xhr) {
            showLoader(false);
            handleAjaxError(xhr);
        }
    });
}

// Global cache for skills (fetched once on page load)
let cachedSkills = [];

// Fetch list of all skills once on page load
function fetchAllSkills() {
    const url = API_BASE_URL + API_ENDPOINTS.skills;
    $.ajax({
        url: url,
        method: 'POST',
        contentType: 'application/json',
        data: JSON.stringify({}),
        success: function(res) {
            // Expecting array or wrapper
            let skills = Array.isArray(res) ? res : (res.skills || res.data || res.result || []);
            if (!Array.isArray(skills)) skills = [];
            cachedSkills = skills;
            console.log('Skills loaded:', skills.length);
        },
        error: function(xhr) {
            console.warn('Failed to load skills list', xhr);
            cachedSkills = [];
        }
    });
}

function populateInlineSkillSelects() {
    // Populate the inline selects in the skills modal with cached skills
    const skills = cachedSkills || [];
    const options = ['<option value="">Choose skill...</option>'];
    skills.forEach(s => {
        const id = s.skillID ?? s.id ?? s.skillId ?? s.SkillID ?? s.SkillId;
        const name = s.skillName ?? s.name ?? s.SkillName ?? s.Name ?? s.title ?? '';
        if (id != null) options.push(`<option value="${id}">${escapeHtml(name || id)}</option>`);
    });
    if (options.length === 1) {
        options.push('<option value="">No skills available</option>');
    }
    $('#inlineAddSkillSelect').html(options.join(''));
    $('#inlineRemoveSkillSelect').html(options.join(''));
}

function escapeHtml(text) {
    return String(text).replace(/[&<>"'`]/g, function (s) {
        return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;', '`':'&#96;'})[s];
    });
}