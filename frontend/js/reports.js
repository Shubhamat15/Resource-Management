let utilizationChart = null;

let skillsChart = null;



$(document).ready(function() {

    // Load initial tab

    loadBenchReport();



    // Tab switching

    $('.tab-button').click(function() {

        const tab = $(this).data('tab');

        switchTab(tab);

    });



    // Employee selection for history

    loadEmployeesForHistory();

    $('#historyEmployeeId').change(function() {

        loadAllocationHistory($(this).val());

    });



    // Project Utilization Report buttons

    $('#btnExportUtilizationCSV').click(function() {

        exportUtilizationToCSV();

    });



    $('#btnRefreshUtilization').click(function() {

        loadProjectUtilizationReport();

    });



    // Bench Prediction button

    $('#btnBenchPrediction').click(function() {

        openBenchPredictionModal();

    });



    // Toggle raw JSON view for bench response

    $(document).on('click', '#btnToggleBenchRaw', function() {

        const pre = $('#benchRawJson');

        if (pre.is(':visible')) {

            pre.hide();

            $(this).text('Show Raw Response');

        } else {

            pre.show();

            $(this).text('Hide Raw Response');

        }

    });



    // Bench skills UI removed; related event handlers cleaned up.

});



function switchTab(tab) {

    // Update tab buttons

    $('.tab-button').removeClass('active');

    $(`.tab-button[data-tab="${tab}"]`).addClass('active');



    // Update tab content

    $('.tab-content').removeClass('active');

    $(`#${tab}Tab`).addClass('active');



    // Load respective data

    switch(tab) {

        case 'bench':

            loadBenchReport();

            break;

        case 'utilization':

            loadProjectUtilizationReport();

            break;

        case 'skills':

            loadSkillAvailabilityReport();

            break;

        case 'history':

            loadEmployeesForHistory();

            break;

    }

}



// ==========================================

// BENCH REPORT

// ==========================================

function loadBenchReport() {

    showLoader(true);



    // Load bench list data (backend returns { resultCode, resultMessage, employees: [...] })

    $.ajax({

        url: API_BASE_URL + API_ENDPOINTS.reports.bench.list,

        method: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({}),

        success: function(response) {

            // If the API uses resultCode/resultMessage shape, handle errors explicitly

                if (response && typeof response.resultCode !== 'undefined') {

                    // store full response for debugging / inspection

                    window.lastBenchResponse = response;



                    if (response.resultCode !== 0) {

                        const msg = response.resultMessage || 'Bench API returned an error';

                        console.warn('Bench list API returned non-zero resultCode:', response.resultCode, msg);

                        // load skills summary for the bench and prepare chart

                        loadBenchSkills();

                        $('#benchTableBody').html(`<tr><td colspan="4" class="text-center">${msg}</td></tr>`);

                        $('#totalBench').text('0');

                        $('#avgDaysBench').text('-');

                        $('#benchPercentage').text('0%');

                        $('#benchStatus').text(`ResultCode: ${response.resultCode} — ${msg}`);

                        $('#benchRawJson').text(JSON.stringify(response, null, 2));

                        showError(msg);

                        showLoader(false);

                        return;

                    } else {

                        // successful resultCode; surface message if present

                        if (response.resultMessage) {

                            $('#benchStatus').text(response.resultMessage);

                        } else {

                            $('#benchStatus').text('');

                        }

                    }

                }



            // Store raw response for inspection (if not already set by resultCode branch)

            try { window.lastBenchResponse = window.lastBenchResponse || response; } catch(e) { /* ignore */ }



            // Support several response shapes; prefer response.employees when present

            let benchData = [];



            if (Array.isArray(response)) {

                benchData = response;

            } else if (response && Array.isArray(response.employees)) {

                benchData = response.employees;

            } else if (response && Array.isArray(response.data)) {

                benchData = response.data;

            } else if (response && Array.isArray(response.summary)) {

                benchData = response.summary;

            }



            console.log('loadBenchReport - benchData length:', benchData.length);



            // Load bench percentage data and then render

            loadBenchPercentageData(function(percentageData) {

                displayBenchReport(benchData, percentageData);

                            // keep a reference for chart filtering and diagnostics

                            try { window.lastNormalizedBench = normalizedData; } catch(e) {}

                // load skills summary for the bench and prepare chart

                loadBenchSkills();

                showLoader(false);

            });

        },

        error: function(xhr) {

            showLoader(false);

            $('#benchTableBody').html('<tr><td colspan="5" class="text-center">Error loading bench report</td></tr>');

            console.error('Bench report error:', xhr);

            handleAjaxError(xhr);

        }

    });

}



function loadBenchPercentageData(callback) {

    // Call the specific bench percentage service (may be hosted on a different port/https)

    $.ajax({

        url: 'https://localhost:5188/api/Bench/percentage',

        method: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({}),

        success: function(response) {

            // Respect resultCode/resultMessage if present

            if (response && typeof response.resultCode !== 'undefined') {

                if (response.resultCode !== 0) {

                    const msg = response.resultMessage || 'Bench percentage API returned an error';

                    console.warn('Bench percentage API error:', response.resultCode, msg);

                    callback(null);

                    return;

                }

            }



            // API returns { percentage: { totalActiveEmployees, benchEmployees, benchPercentage } }

            const percentageData = (response && response.percentage) ? response.percentage : (response.data || response.summary || response || null);

            callback(percentageData);

        },

        error: function(jqXHR, textStatus, errorThrown) {

            console.warn('Bench percentage request failed:', textStatus, errorThrown, jqXHR && jqXHR.responseText);

            callback(null);

        }

    });

}



function displayBenchReport(benchData, percentageData) {

    const tbody = $('#benchTableBody');

    tbody.empty();



    if (!benchData || benchData.length === 0) {

        tbody.html('<tr><td colspan="4" class="text-center">No employees on bench</td></tr>');

        $('#totalBench').text('0');

        $('#avgDaysBench').text('-');

        $('#benchPercentage').text('0%');

        return;

    }



    // Normalize and map API fields (supporting employeeID, experienceYears + experienceMonths)

    const normalizedData = benchData.map((emp, idx) => {

        const experienceYears = emp.experienceYears || emp.experienceInYears || emp.ExperienceYears || emp.ExperienceInYears || 0;

        const experienceMonths = emp.experienceMonths || emp.experienceMonths || emp.ExperienceMonths || 0;

        const expStr = `${experienceYears}y ${experienceMonths}m`;



        return {

            empID: emp.employeeID || emp.empID || emp.id || idx,

            fullName: emp.fullName || emp.FullName || emp.name || 'N/A',

            email: emp.email || emp.Email || emp.emailAddress || 'N/A',

            designation: emp.designation || emp.Designation || emp.jobTitle || 'N/A',

            experience: expStr,

            experienceYears: experienceYears,

            experienceMonths: experienceMonths,

            daysOnBench: emp.daysOnBench || emp.DaysOnBench || emp.benchDays || null,

            skills: emp.skills || emp.Skills || emp.skillSet || 'No skills listed',

            availableFrom: emp.availableFrom || emp.AvailableFrom || emp.startDate || 'N/A'

        };

    });

    // keep a reference for chart filtering and diagnostics

    try { window.lastNormalizedBench = normalizedData; } catch(e) {}



    // Calculate statistics

    const totalBench = normalizedData.length;

    const daysWithValue = normalizedData.filter(e => typeof e.daysOnBench === 'number');

    const totalDays = daysWithValue.reduce((sum, emp) => sum + emp.daysOnBench, 0);

    const avgDays = daysWithValue.length > 0 ? Math.round(totalDays / daysWithValue.length) : null;



    // Update bench percentage (handle the specific API shape safely)

    function setBenchPercentageValue(val) {

        if (typeof val === 'string') val = val.trim();

        const n = Number(val);

        if (Number.isFinite(n)) {

            // show with two decimals

            $('#benchPercentage').text(n.toFixed(2) + '%');

            return true;

        }

        return false;

    }



    if (percentageData) {

        // percentageData may be the nested object { totalActiveEmployees, benchEmployees, benchPercentage }

        const candidate = (typeof percentageData === 'object')

            ? (percentageData.benchPercentage ?? percentageData.bench_percentage ?? percentageData.percentage ?? percentageData.benchPercent ?? null)

            : percentageData;



        if (!setBenchPercentageValue(candidate)) {

            // If parsing failed, try computing from provided totals if available

            const totalActive = Number(percentageData.totalActiveEmployees ?? percentageData.totalEmployees ?? null);

            const benchEmp = Number(percentageData.benchEmployees ?? percentageData.bench ?? null);

            if (Number.isFinite(totalActive) && Number.isFinite(benchEmp) && totalActive > 0) {

                const pct = (benchEmp / totalActive) * 100;

                setBenchPercentageValue(pct);

            } else {

                // fallback to 0 if nothing usable

                $('#benchPercentage').text('0.00%');

            }

        }

    } else {

        // fallback: compute from employees list endpoint (best effort)

        $.ajax({

            url: API_BASE_URL + API_ENDPOINTS.employees,

            method: 'POST',

            contentType: 'application/json',

            data: JSON.stringify({}),

            success: function(response) {

                const employees = Array.isArray(response) ? response : (response.data || response.employees || []);

                const totalEmployees = employees.filter(e => (typeof e.isActive === 'boolean' ? e.isActive : (e.IsActive !== false))).length;

                const percentage = totalEmployees > 0 ? ((totalBench / totalEmployees) * 100) : 0;

                setBenchPercentageValue(percentage);

            },

            error: function() {

                $('#benchPercentage').text('0.00%');

            }

        });

    }



    $('#totalBench').text(totalBench);

    $('#avgDaysBench').text(avgDays !== null ? (avgDays + ' days') : '-');



    // expose raw response / minimal employees object for debugging

    try {

        if (window.lastBenchResponse) {

            $('#benchRawJson').text(JSON.stringify(window.lastBenchResponse, null, 2));

        } else {

            $('#benchRawJson').text(JSON.stringify({ employees: benchData }, null, 2));

        }

    } catch (e) {

        console.warn('Error serializing bench data for raw view', e);

    }



    // Display table rows (include EmployeeID and separate Years/Months)

    normalizedData.forEach((emp, index) => {

        const daysVal = (emp.daysOnBench === null || emp.daysOnBench === undefined) ? '-' : (emp.daysOnBench + ' days');

        const daysClass = (emp.daysOnBench === null || emp.daysOnBench === undefined) ? 'badge-secondary' : (emp.daysOnBench > 90 ? 'badge-danger' : (emp.daysOnBench > 30 ? 'badge-warning' : 'badge-success'));



        const row = `

            <tr class="bench-row" data-emp-id="${emp.empID}" data-index="${index}">

                <td>${emp.empID}</td>

                <td>${emp.fullName}</td>

                <td>${emp.designation}</td>

                <td class="text-center">${emp.experienceYears}</td>

            </tr>

        `;

        tbody.append(row);

    });



    // Add row click handler for details

    $('.bench-row').on('click', function() {

        const index = $(this).data('index');

        const emp = normalizedData[index];

        $(this).toggleClass('highlight');

        showSuccess(`${emp.fullName} - Available: ${emp.availableFrom} - ${emp.designation}`);

    });



    // Render experience distribution chart (years) for this normalized data

    try {

        renderBenchExperienceChart(normalizedData);

    } catch (e) {

        console.warn('Error rendering bench experience chart', e);

    }

}



// Render a Plotly bar chart of experienceYears counts and allow filtering the bench table

function renderBenchExperienceChart(normalizedData) {

    const chartDiv = document.getElementById('benchExperienceChart');

    if (!chartDiv) return;



    // Bucket function: returns bucket label for a year value

    function bucketForYears(y) {

        y = parseInt(y) || 0;

        if (y <= 1) return '0-1 (Junior)';

        if (y <= 3) return '2-3 (Mid)';

        if (y <= 6) return '4-6 (Senior)';

        return '7+ (Lead)';

    }



    // Build buckets

    const buckets = {};

    normalizedData.forEach(emp => {

        const label = bucketForYears(emp.experienceYears);

        if (!buckets[label]) buckets[label] = [];

        buckets[label].push(emp);

    });



    const order = ['0-1 (Junior)', '2-3 (Mid)', '4-6 (Senior)', '7+ (Lead)'];

    const labels = order.filter(l => buckets[l] && buckets[l].length > 0);

    // Ensure we have labels even if some buckets are empty, to keep chart predictable

    const finalLabels = order;

    const counts = finalLabels.map(l => (buckets[l] ? buckets[l].length : 0));

    const hovertext = finalLabels.map(l => (buckets[l] ? buckets[l].map(e => e.fullName).join('\n') : '(none)'));



    const trace = {

        x: finalLabels,

        y: counts,

        type: 'bar',

        marker: { color: ['#74b9ff','#55efc4','#ffeaa7','#ff7675'] },

        hoverinfo: 'text',

        hovertext: hovertext.map((t,i) => `${finalLabels[i]}\nCount: ${counts[i]}\n\n${t}`)

    };



    const layout = {

        title: 'Bench: Employees by Experience Buckets',

        xaxis: { title: 'Experience Bucket' },

        yaxis: { title: 'Number of Employees', dtick: 1 },

        margin: { t: 48, l: 50, r: 20, b: 100 },

        bargap: 0.25

    };



    const config = { responsive: true, displaylogo: false };

    Plotly.newPlot(chartDiv, [trace], layout, config);



    // clicking a bar filters the bench table to show only employees in that bucket

    chartDiv.on('plotly_click', function(ev){

        if (!ev || !ev.points || ev.points.length === 0) return;

        const point = ev.points[0];

        const bucketLabel = point.x;

        // hide rows that don't match

        $('.bench-row').each(function(){

            const idx = $(this).data('index');

            const emp = normalizedData[idx];

            const label = bucketForYears(emp.experienceYears);

            if (label === bucketLabel) {

                $(this).show().addClass('highlight');

            } else {

                $(this).hide().removeClass('highlight');

            }

        });

        const count = buckets[bucketLabel] ? buckets[bucketLabel].length : 0;

        $('#benchStatus').text(`Filtered: ${bucketLabel} (${count} employees)`);

    });



    // Reset filter button

    $(document).off('click', '#btnResetBenchFilter').on('click', '#btnResetBenchFilter', function(){

        $('.bench-row').show().removeClass('highlight');

        $('#benchStatus').text('');

    });

}



// ==========================================

// PROJECT UTILIZATION REPORT

// ==========================================

function loadProjectUtilizationReport() {

    showLoader(true);

    console.log('Loading Project Utilization Report...');

    $.ajax({

        url: API_BASE_URL + '/api/Report/ProjectUtilization',

        method: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({}),

        success: function(response) {

            showLoader(false);

            console.log('Project Utilization Response:', response);

           

            // Handle the actual response format: { resultCode, resultMessage, summary: [...] }

            if (response && response.resultCode === 0) {

                const projectData = response.summary || response.data || [];

                console.log('Project Data extracted:', projectData);

                displayProjectUtilization(projectData);

            } else if (response && Array.isArray(response)) {

                // Fallback for array response

                console.log('Response is array, displaying directly');

                displayProjectUtilization(response);

            } else {

                $('#utilizationTableBody').html('<tr><td colspan="7" class="text-center">No data available</td></tr>');

                console.warn('Invalid response format:', response);

                showError('Invalid response format from server');

            }

        },

        error: function(xhr) {

            showLoader(false);

            $('#utilizationTableBody').html('<tr><td colspan="7" class="text-center">Error loading utilization report</td></tr>');

            console.error('Project utilization error:', xhr);

            handleAjaxError(xhr);

        }

    });

}



function displayProjectUtilization(projectData, employeeData) {

    const tbody = $('#utilizationTableBody');

    tbody.empty();



    // Handle both parameter formats

    let projects = Array.isArray(projectData) ? projectData : [];

    console.log('Projects array:', projects, 'Length:', projects.length);

   

    if (projects.length === 0) {

        console.warn('No projects found in data');

        tbody.html('<tr><td colspan="7" class="text-center">No active projects found</td></tr>');

        return;

    }



    // Prepare chart data for pie and bar charts

    const pieLabels = [];

    const pieData = [];

    const pieColors = [];

   

    const barLabels = [];

    const barAssigned = [];

    const barAvailable = [];



    // Process each project

    projects.forEach((proj, idx) => {

        console.log(`Processing project ${idx}:`, proj);

       

        // Normalize field names (camelCase or PascalCase)

        const projectID = proj.projectID || proj.ProjectID;

        const projectName = proj.projectName || proj.ProjectName || 'Unknown';

        const clientName = proj.clientName || proj.ClientName || '';

        const capacity = parseInt(proj.capacity || proj.Capacity || 0);

        const assignedCount = parseInt(proj.assignedCount || proj.AssignedCount || 0);

        const availableSlots = parseInt(proj.availableSlots || proj.AvailableSlots || (capacity - assignedCount));

       

        console.log(`Project: ${projectName}, Capacity: ${capacity}, Assigned: ${assignedCount}, Available: ${availableSlots}`);

       

        // Calculate utilization percentage

        const utilizationPercent = capacity > 0 ? Math.round((assignedCount / capacity) * 100) : 0;

       

        // Determine utilization level color

        let utilizationClass = 'badge-danger';

        let chartColor = '#ff0000';

       

        if (utilizationPercent >= 80) {

            utilizationClass = 'badge-success';

            chartColor = '#27ae60';

        } else if (utilizationPercent >= 60) {

            utilizationClass = 'badge-warning';

            chartColor = '#f39c12';

        } 
        // else if (utilizationPercent >= 40) {

        //     utilizationClass = 'badge-warning';

        //     chartColor = '#127bf3ff';

        // }



        const row = `

            <tr class="project-row" data-project-id="${projectID}">

                <td><strong>${projectName}</strong></td>

                <td>${clientName}</td>

                <td class="text-center">${capacity}</td>

                <td class="text-center"><span class="badge badge-info">${assignedCount}</span></td>

                <td class="text-center"><span class="badge badge-secondary">${availableSlots}</span></td>

                <td class="text-center">

                    <span class="badge ${utilizationClass}" style="cursor: pointer; font-size: 0.95rem;">

                        ${utilizationPercent}%

                    </span>

                </td>

                <td>

                    <small>${projectName} - ${clientName}</small>

                </td>

            </tr>

        `;

        tbody.append(row);



        // Chart data for pie chart (utilization)

        pieLabels.push(projectName);

        pieData.push(utilizationPercent);

        pieColors.push(chartColor);

       

        // Chart data for bar chart (assigned vs available)

        barLabels.push(projectName);

        barAssigned.push(assignedCount);

        barAvailable.push(availableSlots);

    });



    console.log('Bar Chart Data - Labels:', barLabels, 'Assigned:', barAssigned, 'Available:', barAvailable);



    // Add click event to table rows for interactivity

    $('.project-row').on('click', function() {

        $(this).toggleClass('highlight');

    });



    // Render charts

    console.log('Rendering utilization pie chart with labels:', pieLabels);

    renderUtilizationPieChart(pieLabels, pieData, pieColors);

   

    console.log('Rendering utilization bar chart...');

    setTimeout(function() {

        renderUtilizationBarChart(barLabels, barAssigned, barAvailable);

    }, 100);

}



function renderUtilizationPieChart(labels, data, colors) {

    const ctx = document.getElementById('utilizationChart');

    if (!ctx) return;



    // Destroy existing chart

    if (utilizationChart) {

        utilizationChart.destroy();

    }



    utilizationChart = new Chart(ctx, {

        type: 'doughnut',

        data: {

            labels: labels,

            datasets: [{

                label: 'Utilization %',

                data: data,

                backgroundColor: colors,

                borderColor: '#fff',

                borderWidth: 3,

                hoverOffset: 8,

                hoverBorderWidth: 2

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: true,

            animation: {

                animateRotate: true,

                animateScale: false

            },

            plugins: {

                legend: {

                    position: 'bottom',

                    labels: {

                        padding: 20,

                        font: { size: 13, weight: 'bold' },

                        usePointStyle: true,

                        pointStyle: 'circle'

                    }

                },

                tooltip: {

                    backgroundColor: 'rgba(0, 0, 0, 0.8)',

                    padding: 12,

                    titleFont: { size: 14, weight: 'bold' },

                    bodyFont: { size: 12 },

                    callbacks: {

                        label: function(context) {

                            return context.label + ': ' + context.parsed + '%';

                        }

                    }

                }

            }

        }

    });



    // Add click event for interactivity

    ctx.onclick = function(evt) {

        const points = utilizationChart.getElementsAtEventForMode(evt, 'nearest', { intersect: true }, true);

        if (points.length > 0) {

            const index = points[0].index;

            const label = labels[index];

            showSuccess(`Selected: ${label} (${data[index]}% utilized)`);

            console.log('Clicked on:', label, data[index]);

        }

    };

}



function renderUtilizationBarChart(labels, assigned, available) {

    const barDiv = document.getElementById('utilizationBarChart');

    if (!barDiv) return;



    // Clear previous plot if it exists

    Plotly.purge(barDiv);



    // Prepare data for Plotly

    const assignedTrace = {

        y: labels,

        x: assigned,

        name: 'Assigned',

        type: 'bar',

        orientation: 'h',

        marker: {

            color: '#3498db',

            line: {

                color: '#2980b9',

                width: 1.5

            }

        },

        hovertemplate: '<b>%{y}</b><br>Assigned: %{x} slots<extra></extra>'

    };



    const availableTrace = {

        y: labels,

        x: available,

        name: 'Available',

        type: 'bar',

        orientation: 'h',

        marker: {

            color: '#2ecc71',

            line: {

                color: '#27ae60',

                width: 1.5

            }

        },

        hovertemplate: '<b>%{y}</b><br>Available: %{x} slots<extra></extra>'

    };



    const data = [assignedTrace, availableTrace];



    const layout = {

        barmode: 'stack',

        xaxis: {

            title: 'Number of Slots',

            titlefont: { size: 12, color: '#2c3e50' },

            tickfont: { size: 11, color: '#34495e' }

        },

        yaxis: {

            tickfont: { size: 11, color: '#34495e' }

        },

        legend: {

            orientation: 'h',

            x: 0.5,

            y: 1.1,

            xanchor: 'center',

            yanchor: 'top',

            font: { size: 11 }

        },

        margin: {

            l: 150,

            r: 50,

            t: 60,

            b: 50

        },

        hovermode: 'closest',

        paper_bgcolor: '#fff',

        plot_bgcolor: '#f8f9fa',

        font: { family: 'Arial, sans-serif', size: 11, color: '#2c3e50' }

    };



    const config = {

        responsive: true,

        displayModeBar: true,

        displaylogo: false,

        modeBarButtonsToRemove: ['lasso2d', 'select2d'],

        toImageButtonOptions: {

            format: 'png',

            filename: 'assigned_vs_available.png',

            height: 500,

            width: 1000,

            scale: 1

        }

    };



    Plotly.newPlot(barDiv, data, layout, config);



    // Add click event for interactivity

    barDiv.on('plotly_click', function(data) {

        const point = data.points[0];

        const projectName = point.y;

        const dataIndex = labels.indexOf(projectName);

       

        if (dataIndex !== -1) {

            const totalSlots = assigned[dataIndex] + available[dataIndex];

            const percent = totalSlots > 0 ? Math.round((assigned[dataIndex] / totalSlots) * 100) : 0;

            showSuccess(`${projectName}: ${assigned[dataIndex]} assigned, ${available[dataIndex]} available (${percent}% utilized)`);

        }

    });

}



// ==========================================

// SKILL AVAILABILITY REPORT

// ==========================================

function loadSkillAvailabilityReport() {

    showLoader(true);

    $.ajax({

        url: API_BASE_URL + API_ENDPOINTS.reports.skillAvailability,

        method: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({}),

        success: function(response) {

            showLoader(false);

            const skillData = Array.isArray(response) ? response : (response.data || []);

            displaySkillAvailability(skillData);

        },

        error: function(xhr) {

            showLoader(false);

            $('#skillsTableBody').html('<tr><td colspan="5" class="text-center">Error loading skill report</td></tr>');

            console.error('Skill report error:', xhr);

        }

    });

}



function displaySkillAvailability(skills) {

    const tbody = $('#skillsTableBody');

    tbody.empty();



    if (skills.length === 0) {

        tbody.html('<tr><td colspan="5" class="text-center">No skills data found</td></tr>');

        return;

    }



    // Prepare chart data

    const chartLabels = [];

    const availableData = [];

    const allocatedData = [];



    skills.forEach(skill => {

        const availabilityPercent = skill.totalEmployees > 0

            ? Math.round((skill.availableEmployees / skill.totalEmployees) * 100)

            : 0;



        const row = `

            <tr>

                <td><strong>${skill.skillName}</strong></td>

                <td>${skill.totalEmployees}</td>

                <td><span class="badge badge-success">${skill.availableEmployees}</span></td>

                <td><span class="badge badge-info">${skill.allocatedEmployees}</span></td>

                <td>

                    <span class="badge ${availabilityPercent > 50 ? 'badge-success' : 'badge-warning'}">

                        ${availabilityPercent}%

                    </span>

                </td>

            </tr>

        `;

        tbody.append(row);



        // Chart data

        chartLabels.push(skill.skillName);

        availableData.push(skill.availableEmployees);

        allocatedData.push(skill.allocatedEmployees);

    });



    // Render chart

    renderSkillsChart(chartLabels, availableData, allocatedData);

}



function renderSkillsChart(labels, availableData, allocatedData) {

    const ctx = document.getElementById('skillsChart').getContext('2d');



    // Destroy existing chart

    if (skillsChart) {

        skillsChart.destroy();

    }



    skillsChart = new Chart(ctx, {

        type: 'bar',

        data: {

            labels: labels,

            datasets: [

                {

                    label: 'Available',

                    data: availableData,

                    backgroundColor: '#27ae60',

                    borderColor: '#27ae60',

                    borderWidth: 1

                },

                {

                    label: 'Allocated',

                    data: allocatedData,

                    backgroundColor: '#3498db',

                    borderColor: '#3498db',

                    borderWidth: 1

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: true,

            scales: {

                y: {

                    beginAtZero: true,

                    ticks: {

                        stepSize: 1

                    }

                }

            },

            plugins: {

                title: {

                    display: true,

                    text: 'Skill Availability Overview'

                },

                legend: {

                    display: true,

                    position: 'top'

                }

            }

        }

    });

}



// ==========================================

// ALLOCATION HISTORY

// ==========================================

function loadEmployeesForHistory() {

    $.ajax({

        url: API_BASE_URL + '/api/Employee/GetAllEmployees',

        method: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({}),

        success: function(response) {

            const employees = Array.isArray(response) ? response : (response.employees || response.data || []);

            const select = $('#historyEmployeeId');

            select.empty().append('<option value="">Choose Employee</option>');

           

            const activeEmployees = employees.filter(emp => emp.isActive || emp.IsActive);

            console.log('Active employees for history:', activeEmployees.length);

           

            activeEmployees.forEach(emp => {

                const empID = emp.employeeID || emp.EmployeeID;

                const empName = emp.fullName || emp.FullName;

                const empDesig = emp.designation || emp.Designation;

                select.append(`<option value="${empID}">${empName} - ${empDesig}</option>`);

            });

        },

        error: function(xhr) {

            console.error('Load employees error:', xhr);

            $('#historyEmployeeId').html('<option value="">Error loading employees</option>');

        }

    });

}



function loadAllocationHistory(employeeId) {

    if (!employeeId) {

        $('#historyTableBody').html('<tr><td colspan="7" class="text-center">Select an employee to view history</td></tr>');

        return;

    }



    showLoader(true);

    console.log('Loading allocation history for employee:', employeeId);

    const empId = parseInt(employeeId);

    // The API expects a POST to /api/Allocation/GetAllocationHistory/{employeeId} with an empty body.
    const url = `${API_BASE_URL}${API_ENDPOINTS.reports.allocationHistory}/${empId}`;

    $.ajax({
        url: url,
        method: 'POST',
        contentType: 'application/json',
        // send empty body as the API expects the id in the path
        data: '',
        success: function(response) {
            showLoader(false);

            // Support stored-proc style wrapper: { resultCode, resultMessage, history: [...] }
            if (response && typeof response.resultCode !== 'undefined') {
                if (response.resultCode === 0) {
                    const history = Array.isArray(response.history) ? response.history : [];
                    displayAllocationHistory(history);
                } else {
                    $('#historyTableBody').html('<tr><td colspan="7" class="text-center">No allocation history found</td></tr>');
                    console.warn('Allocation history API returned non-zero resultCode:', response.resultMessage);
                }
                return;
            }

            // Fallback shapes
            const history = Array.isArray(response) ? response : (response.data || response.history || []);
            displayAllocationHistory(Array.isArray(history) ? history : []);
        },
        error: function(xhr) {
            showLoader(false);
            $('#historyTableBody').html('<tr><td colspan="7" class="text-center">Error loading allocation history</td></tr>');
            console.error('All allocation history endpoints failed:', xhr);
            handleAjaxError(xhr);
        }
    });

}



function displayAllocationHistory(history) {

    const tbody = $('#historyTableBody');

    tbody.empty();



    if (history.length === 0) {

        tbody.html('<tr><td colspan="7" class="text-center">No allocation history found</td></tr>');

        return;

    }



    // Fetch projects to get client names

    $.ajax({

        url: API_BASE_URL + API_ENDPOINTS.projects,

        method: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({}),

        success: function(projectsResponse) {

            const projects = Array.isArray(projectsResponse) ? projectsResponse : (projectsResponse.data || []);

           

            // Create a map of projectID to project details

            const projectMap = {};

            projects.forEach(p => {

                const id = p.ProjectID || p.projectID;

                projectMap[id] = {

                    clientName: p.ClientName || p.clientName || 'N/A',

                    projectName: p.ProjectName || p.projectName

                };

            });



            // Render table with normalized data

           history.forEach(alloc => {

    const projectID = alloc.ProjectID || alloc.projectID;

    const projectName = alloc.ProjectName || alloc.projectName || 'Unknown';

    const allocationStartDate = alloc.AllocationStartDate || alloc.allocationStartDate;

    const allocationEndDate = alloc.AllocationEndDate || alloc.allocationEndDate;



    // ⭐ NEW — correct handling of percentage

    const percentage =

        alloc.AllocationPercentage ??

        alloc.allocationPercentage ??

        0;



    const clientName = projectMap[projectID]?.clientName || 'N/A';



    const durationDays = allocationEndDate

        ? calculateDaysBetween(allocationStartDate, allocationEndDate)

        : 'Ongoing';



    const isActive = !allocationEndDate || new Date(allocationEndDate) > new Date();

    const status = isActive ? 'Active' : 'Completed';

    const statusBadge = isActive ? 'badge-success' : 'badge-secondary';



    const row = `

        <tr>

            <td><strong>${projectName}</strong></td>

            <td>${clientName}</td>

            <td>${formatDate(allocationStartDate)}</td>

            <td>${formatDate(allocationEndDate)}</td>

            <td>${durationDays}${typeof durationDays === 'number' ? ' days' : ''}</td>

            <td>${percentage}%</td>

            <td><span class="badge ${statusBadge}">${status}</span></td>

        </tr>

    `;

    tbody.append(row);

});



        },

        error: function() {

            // Display history without client info if projects API fails

            history.forEach(alloc => {

                const projectName = alloc.ProjectName || alloc.projectName || 'Unknown';

                const allocationStartDate = alloc.AllocationStartDate || alloc.allocationStartDate;

                const allocationEndDate = alloc.AllocationEndDate || alloc.allocationEndDate;

                const durationDays = allocationEndDate ? calculateDaysBetween(allocationStartDate, allocationEndDate) : 'Ongoing';

                const isActive = !allocationEndDate || new Date(allocationEndDate) > new Date();

                const status = isActive ? 'Active' : 'Completed';

                const statusBadge = isActive ? 'badge-success' : 'badge-secondary';

               

                const row = `

                    <tr>

                        <td><strong>${projectName}</strong></td>

                        <td>N/A</td>

                        <td>${formatDate(allocationStartDate)}</td>

                        <td>${formatDate(allocationEndDate)}</td>

                        <td>${durationDays}${typeof durationDays === 'number' ? ' days' : ''}</td>

                        <td>100%</td>

                        <td>

                            <span class="badge ${statusBadge}">

                                ${status}

                            </span>

                        </td>

                    </tr>

                `;

                tbody.append(row);

            });

        }

    });

}



// ==========================================

// EXPORT FUNCTIONALITY

// ==========================================

function exportUtilizationToCSV() {

    const table = document.getElementById('utilizationTable');

    if (!table) {

        showError('Table not found');

        return;

    }



    let csv = [];

    const rows = table.querySelectorAll('tr');



    rows.forEach((row, rowIndex) => {

        let csvRow = [];

        const cells = row.querySelectorAll('td, th');



        cells.forEach(cell => {

            // Extract text content and clean it

            let cellText = cell.textContent.trim();

            // Remove extra whitespace and badges

            cellText = cellText.replace(/\n/g, ' ').replace(/\s+/g, ' ');

            // Wrap in quotes if contains comma

            if (cellText.includes(',')) {

                cellText = `"${cellText}"`;

            }

            csvRow.push(cellText);

        });



        csv.push(csvRow.join(','));

    });



    // Create blob and download

    const csvContent = csv.join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });

    const link = document.createElement('a');

    const url = URL.createObjectURL(blob);



    link.setAttribute('href', url);

    link.setAttribute('download', `project-utilization-${new Date().getTime()}.csv`);

    link.style.visibility = 'hidden';



    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);



    showSuccess('Report exported successfully');

}



// ==========================================

// BENCH SKILLS

// ==========================================

function loadBenchSkills() {

    $.ajax({

        url: 'https://localhost:5188/api/Bench/skills',

        method: 'POST',

        contentType: 'application/json',

        data: JSON.stringify({}),

        success: function(response) {

            console.log('Bench skills response:', response);

            if (response && typeof response.resultCode !== 'undefined' && response.resultCode !== 0) {

                console.warn('Bench skills API returned error:', response.resultMessage);

                $('#benchSkills').text('-');

                return;

            }



            let skillsArray = Array.isArray(response) ? response : (response.skills || response.data || []);

            // If API returned empty, fall back to using lastNormalizedBench data

            if ((!Array.isArray(skillsArray) || skillsArray.length === 0) && Array.isArray(window.lastNormalizedBench) && window.lastNormalizedBench.length > 0) {

                skillsArray = window.lastNormalizedBench.map(emp => ({ employeeID: emp.empID, fullName: emp.fullName, skills: emp.skills || '' }));

            }

            displayBenchSkills(skillsArray);

        },

        error: function(jqXHR, textStatus, errorThrown) {

            console.warn('Bench skills request failed:', textStatus, errorThrown, jqXHR && jqXHR.responseText);

            // fallback to using local bench data if available

            if (Array.isArray(window.lastNormalizedBench) && window.lastNormalizedBench.length > 0) {

                const skillsArray = window.lastNormalizedBench.map(emp => ({ employeeID: emp.empID, fullName: emp.fullName, skills: emp.skills || '' }));

                displayBenchSkills(skillsArray);

                return;

            }

            $('#benchSkills').text('-');

        }

    });

}



function displayBenchSkills(skillsArray) {

    if (!Array.isArray(skillsArray) || skillsArray.length === 0) {

        $('#benchSkills').text('No skills');

        return;

    }



    // Aggregate skill counts

    const counts = {};

    skillsArray.forEach(rec => {

        // rec.skills can be comma-separated string

        const raw = rec.skills || rec.Skills || rec.skillSet || '';

        raw.split(',').map(s => s.trim()).filter(Boolean).forEach(skill => {

            counts[skill] = (counts[skill] || 0) + 1;

        });

    });



    const skillEntries = Object.keys(counts).map(k => ({ skill: k, count: counts[k] }));

    skillEntries.sort((a,b) => b.count - a.count);



    // Update small stat: show top 1 skill or number of unique skills

    const uniqueCount = skillEntries.length;

    const top = skillEntries[0];

    if (top) {

        $('#benchSkills').text(`${top.skill} (${top.count})`);

    } else {

        $('#benchSkills').text(`${uniqueCount} skills`);

    }



    // Prepare Plotly chart data (top 10)

    const topN = skillEntries.slice(0, 10);

    const labels = topN.map(e => e.skill);

    const values = topN.map(e => e.count);



    const chartDiv = document.getElementById('benchSkillsChart');

    if (!chartDiv) return;



    const trace = {

        x: values.reverse(),

        y: labels.reverse(),

        type: 'bar',

        orientation: 'h',

        marker: { color: '#00b894' },

        hovertemplate: '%{y}<br>Count: %{x}<extra></extra>'

    };



    const layout = {

        margin: { l: 200, r: 20, t: 30, b: 50 },

        title: 'Top Bench Skills',

        xaxis: { title: 'Number of Employees' },

        yaxis: { automargin: true }

    };



    Plotly.newPlot(chartDiv, [trace], layout, {responsive: true, displaylogo:false});



    // Bench skills chart UI removed; click-to-toggle and close handlers removed.



    // Clicking a bar filters the bench table to employees with that skill

    chartDiv.on('plotly_click', function(ev){

        if (!ev || !ev.points || ev.points.length === 0) return;

        const point = ev.points[0];

        const skill = point.y;

        // Ensure we have lastNormalizedBench available

        const data = window.lastNormalizedBench || [];

        // Map employeeIDs that match

        const matching = new Set();

        data.forEach(emp => {

            const s = (emp.skills || '').toLowerCase();

            if (s.indexOf(skill.toLowerCase()) !== -1) matching.add(String(emp.empID));

        });



        $('.bench-row').each(function(){

            const id = String($(this).data('emp-id'));

            if (matching.has(id)) {

                $(this).show().addClass('highlight');

            } else {

                $(this).hide().removeClass('highlight');

            }

        });

        $('#benchStatus').text(`Filtered skill: ${skill} (${matching.size})`);

    });

}



// ==========================================

// BENCH PREDICTION

// ==========================================



function openBenchPredictionModal() {

    $('#benchPredictionModal').fadeIn();

    $('#predictionSkill').val('');

    $('#predictionExperience').val('');

    $('#predictionError').hide().text('');

    $('#predictionResult').hide();

    $('#predictionResultText').text('');

    $('#predictionSkill').focus();

}



function closeBenchPredictionModal() {

    $('#benchPredictionModal').fadeOut();

    $('#predictionSkill').val('');

    $('#predictionExperience').val('');

    $('#predictionError').hide();

    $('#predictionResult').hide();

}



function predictBenchProbability() {

    const skill = $('#predictionSkill').val().trim();

    const experience = parseInt($('#predictionExperience').val());

   

    // Validation

    $('#predictionError').hide();

    if (!skill) {

        $('#predictionError').text('⚠ Please enter a skill name').fadeIn();

        return;

    }

    if (!experience || experience < 0) {

        $('#predictionError').text('⚠ Please enter valid experience in years').fadeIn();

        return;

    }

   

    // Show loading state

    $('#btnPredict').prop('disabled', true).text('Loading...');

   

    const payload = {

        skill: skill,

        experience: experience

    };

   

    console.log('Sending bench prediction request:', payload);

   

    $.ajax({

        url: 'http://127.0.0.1:5001/bench-probability',

        method: 'POST',

        contentType: 'application/json',

        dataType: 'json',

        data: JSON.stringify(payload),

        crossDomain: true,

        success: function(response) {

            console.log('Bench prediction response:', response);

            $('#btnPredict').prop('disabled', false).text('🔮 Predict Bench');

           

            // Handle response - looking for bench_probability

            let probability = null;

            if (response.bench_probability !== undefined) {

                probability = response.bench_probability;

            } else if (response.probability !== undefined) {

                probability = response.probability;

            } else if (response.benchProbability !== undefined) {

                probability = response.benchProbability;

            }

           

            if (probability !== null) {

                const probabilityPercent = typeof probability === 'string' ? probability : probability.toFixed(2);

                $('#predictionResultText').html(`

                    <div style="font-size: 48px; color: #3498db; font-weight: bold; margin: 10px 0;">${probabilityPercent}</div>

                    <div style="font-size: 16px; color: #555;">Bench Probability for ${skill} (${experience} years experience)</div>

                `);

                $('#predictionResult').fadeIn();

            } else {

                $('#predictionError').text('❌ Invalid response format from server').fadeIn();

            }

        },

        error: function(xhr, status, error) {

            console.error('Bench prediction error:', {

                status: xhr.status,

                statusText: xhr.statusText,

                error: error,

                response: xhr.responseText

            });

            $('#btnPredict').prop('disabled', false).text('🔮 Predict Bench');

           

            let errorMsg = 'Failed to predict bench probability';

            if (xhr.status === 0) {

                errorMsg = 'Cannot connect to prediction server at http://127.0.0.1:5500. Make sure the server is running.';

            } else if (xhr.status === 404) {

                errorMsg = 'Endpoint not found (404). Make sure /bench-probability route exists.';

            } else if (xhr.status === 405) {

                errorMsg = 'Method not allowed (405). The endpoint expects POST requests.';

            } else if (xhr.status === 500) {

                errorMsg = 'Server error (500): ' + (xhr.responseText || 'Internal server error');

            } else {

                errorMsg = xhr.responseJSON?.message || xhr.responseText || errorMsg;

            }

            $('#predictionError').text('❌ ' + errorMsg).fadeIn();

        }

    });





}

