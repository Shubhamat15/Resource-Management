// ==========================================
// TABLE PAGINATION UTILITY
// ==========================================

const ROWS_PER_PAGE = 10;

/**
 * Initialize pagination for a table
 * @param {string} tableBodyId - ID of the tbody element
 * @param {Array} allRows - Array of all row HTML elements or data
 */
function initializePagination(tableBodyId, allRows) {
    if (!allRows || allRows.length === 0) return;

    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    // Store all rows in a data attribute for later use
    tbody.dataset.allRows = JSON.stringify(allRows);
    tbody.dataset.currentPage = 1;
    tbody.dataset.totalRows = allRows.length;
    tbody.dataset.totalPages = Math.ceil(allRows.length / ROWS_PER_PAGE);

    // Display first page
    displayPage(tableBodyId, 1);

    // Add pagination controls after table if needed
    if (allRows.length > ROWS_PER_PAGE) {
        addPaginationControls(tableBodyId);
    }
}

/**
 * Display a specific page of the table
 * @param {string} tableBodyId - ID of the tbody element
 * @param {number} pageNumber - Page number to display
 */
function displayPage(tableBodyId, pageNumber) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    const allRows = JSON.parse(tbody.dataset.allRows || '[]');
    const totalPages = Math.ceil(allRows.length / ROWS_PER_PAGE);

    // Validate page number
    if (pageNumber < 1) pageNumber = 1;
    if (pageNumber > totalPages) pageNumber = totalPages;

    // Calculate start and end indices
    const startIdx = (pageNumber - 1) * ROWS_PER_PAGE;
    const endIdx = Math.min(startIdx + ROWS_PER_PAGE, allRows.length);

    // Clear tbody
    tbody.innerHTML = '';

    // Add rows for current page
    for (let i = startIdx; i < endIdx; i++) {
        const rowHTML = allRows[i];
        if (typeof rowHTML === 'string') {
            tbody.innerHTML += rowHTML;
        } else {
            tbody.appendChild(rowHTML);
        }
    }

    // Update current page
    tbody.dataset.currentPage = pageNumber;

    // Update pagination controls
    updatePaginationControls(tableBodyId, pageNumber, totalPages);
}

/**
 * Add pagination controls after the table
 * @param {string} tableBodyId - ID of the tbody element
 */
function addPaginationControls(tableBodyId) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    const table = tbody.closest('table');
    if (!table) return;

    // Check if pagination controls already exist
    const container = table.parentElement;
    if (container.querySelector('.pagination-controls')) return;

    // Create pagination controls
    const paginationDiv = document.createElement('div');
    paginationDiv.className = 'pagination-controls';
    paginationDiv.style.cssText = `
        margin-top: 15px;
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 10px;
        padding: 10px;
    `;

    paginationDiv.innerHTML = `
        <button class="btn btn-sm btn-outline-secondary" id="prevBtn_${tableBodyId}" onclick="goToPreviousPage('${tableBodyId}')" style="padding: 5px 10px;">← Previous</button>
        <span id="pageInfo_${tableBodyId}" style="margin: 0 15px; font-weight: bold; min-width: 100px; text-align: center;">Page 1</span>
        <button class="btn btn-sm btn-outline-secondary" id="nextBtn_${tableBodyId}" onclick="goToNextPage('${tableBodyId}')" style="padding: 5px 10px;">Next →</button>
    `;

    container.appendChild(paginationDiv);
}

/**
 * Update pagination control states
 * @param {string} tableBodyId - ID of the tbody element
 * @param {number} currentPage - Current page number
 * @param {number} totalPages - Total number of pages
 */
function updatePaginationControls(tableBodyId, currentPage, totalPages) {
    const pageInfo = document.getElementById(`pageInfo_${tableBodyId}`);
    const prevBtn = document.getElementById(`prevBtn_${tableBodyId}`);
    const nextBtn = document.getElementById(`nextBtn_${tableBodyId}`);

    if (pageInfo) {
        pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    }

    if (prevBtn) {
        prevBtn.disabled = currentPage === 1;
    }

    if (nextBtn) {
        nextBtn.disabled = currentPage === totalPages;
    }
}

/**
 * Go to next page
 * @param {string} tableBodyId - ID of the tbody element
 */
function goToNextPage(tableBodyId) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    const currentPage = parseInt(tbody.dataset.currentPage) || 1;
    const totalPages = parseInt(tbody.dataset.totalPages) || 1;

    if (currentPage < totalPages) {
        displayPage(tableBodyId, currentPage + 1);
        scrollToTable(tableBodyId);
    }
}

/**
 * Go to previous page
 * @param {string} tableBodyId - ID of the tbody element
 */
function goToPreviousPage(tableBodyId) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    const currentPage = parseInt(tbody.dataset.currentPage) || 1;

    if (currentPage > 1) {
        displayPage(tableBodyId, currentPage - 1);
        scrollToTable(tableBodyId);
    }
}

/**
 * Scroll to table when changing pages
 * @param {string} tableBodyId - ID of the tbody element
 */
function scrollToTable(tableBodyId) {
    const tbody = document.getElementById(tableBodyId);
    if (tbody) {
        const table = tbody.closest('table');
        if (table) {
            table.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

/**
 * Reinitialize pagination after data changes
 * @param {string} tableBodyId - ID of the tbody element
 */
function reinitializePagination(tableBodyId) {
    const tbody = document.getElementById(tableBodyId);
    if (!tbody) return;

    // Collect all current rows
    const rows = [];
    const rowElements = tbody.querySelectorAll('tr');
    rowElements.forEach(row => {
        rows.push(row.outerHTML);
    });

    // Remove old pagination controls
    const table = tbody.closest('table');
    if (table) {
        const oldControls = table.parentElement.querySelector('.pagination-controls');
        if (oldControls) {
            oldControls.remove();
        }
    }

    // Reinitialize with new data
    if (rows.length > 0) {
        initializePagination(tableBodyId, rows);
    }
}
