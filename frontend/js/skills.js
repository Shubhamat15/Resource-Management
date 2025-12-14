let allSkills = [];
 
$(document).ready(function () {
  loadSkills();
 
  $("#btnAddSkill").click(function () {
    openSkillModal();
  });
 
  $(".close, #btnCancelSkill").click(function () {
    closeSkillModal();
  });
 
  $("#skillForm").submit(function (e) {
    e.preventDefault();
    saveSkill();
  });
 
  // Search functionality
  $("#searchSkill").on(
    "keyup",
    debounce(function () {
      filterSkills();
    }, 300)
  );
});
 
function loadSkills() {
  // show loader if available
  try {
    showLoader(true);
  } catch (e) {}
 
  // If mock flag present, load local mock file
  if (typeof getQueryParam === "function" && getQueryParam("mock") === "true") {
    $.getJSON("../mock/skills.json")
      .done(function (res) {
        const arr = Array.isArray(res) ? res : res.data || res.skills || [];
        allSkills = arr;
        try {
          displaySkills(allSkills);
        } catch (e) {
          console.error(e);
        }
      })
      .fail(function () {
        $("#skillTableBody").html(
          '<tr><td colspan="4" class="text-center">Error loading skills (mock)</td></tr>'
        );
      })
      .always(function () {
        try {
          showLoader(false);
        } catch (e) {}
      });
    return;
  }
 
  $.ajax({
    url: API_BASE_URL + API_ENDPOINTS.skills,
    method: "POST",
    contentType: "application/json",
    data: JSON.stringify({}),
    success: function (response) {
      const arr = Array.isArray(response)
        ? response
        : response.data || response.skills || response.result || [];
      allSkills = arr;
      try {
        displaySkills(allSkills);
      } catch (e) {
        console.error(e);
        $("#skillTableBody").html(
          '<tr><td colspan="4" class="text-center">Error rendering skills</td></tr>'
        );
      }
    },
    error: function (xhr, status, err) {
      console.error("Error loading skills", status, err, xhr);
      let msg = "Error loading skills";
      try {
        if (xhr && xhr.responseText) msg += ": " + xhr.responseText;
      } catch (e) {}
      $("#skillTableBody").html(
        '<tr><td colspan="4" class="text-center">' + msg + "</td></tr>"
      );
    },
    complete: function () {
      try {
        showLoader(false);
      } catch (e) {}
    },
  });
}
 
function displaySkills(skills) {
  const tbody = $("#skillTableBody");
  tbody.empty();

  if (skills.length === 0) {
    tbody.html(
      '<tr><td colspan="5" class="text-center">No skills found</td></tr>'
    );
    return;
  }

  const rows = [];
  skills.forEach((skill) => {
    const isActive = skill.isActive === true || skill.IsActive === true;
    const statusBadge = isActive 
      ? '<span style="background: #4caf50; color: white; padding: 4px 8px; border-radius: 3px; font-size: 12px;">Active</span>'
      : '<span style="background: #f44336; color: white; padding: 4px 8px; border-radius: 3px; font-size: 12px;">Inactive</span>';
    
    const row = `
            <tr>
                <td>${skill.skillID}</td>
                <td><strong>${skill.skillName}</strong></td>
                <td>${skill.description || "-"}</td>
                <td>${statusBadge}</td>
                <td class="actions-cell">
                  <div class="table-actions">
                    <button class="btn btn-sm btn-edit" onclick="editSkill(${skill.skillID})" title="Edit">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M12 20h9"/>
                        <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
                      </svg>
                    </button>
                    <button class="btn btn-sm btn-delete" onclick="deleteSkill(${skill.skillID})" title="Delete">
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
  initializePagination('skillTableBody', rows);
}function filterSkills() {
  const searchTerm = $("#searchSkill").val().toLowerCase();
 
  if (!searchTerm) {
    displaySkills(allSkills);
    return;
  }
 
  const filtered = allSkills.filter(
    (skill) =>
      skill.skillName.toLowerCase().includes(searchTerm) ||
      (skill.description &&
        skill.description.toLowerCase().includes(searchTerm))
  );
 
  displaySkills(filtered);
}
 
function openSkillModal(skill = null) {
  if (skill) {
    $("#modalTitle").text("Edit Skill");
    $("#skillId").val(skill.skillID);
    $("#skillName").val(skill.skillName);
    $("#description").val(skill.description || "");
    
    // Set checkbox based on isActive status (default true if not specified)
    const isActive = skill.isActive !== false && skill.IsActive !== false;
    console.log('Loading skill:', skill.skillName, 'ID:', skill.skillID, 'isActive:', isActive);
    $("#isActiveSkill").prop("checked", isActive);
  } else {
    $("#modalTitle").text("Add Skill");
    clearForm("skillForm");
    $("#skillId").val("");
    // Default to active for new skills
    $("#isActiveSkill").prop("checked", true);
    console.log('Creating new skill with isActive: true');
  }
  $("#skillModal").fadeIn();
}
 
function closeSkillModal() {
  $("#skillModal").fadeOut();
  clearForm("skillForm");
}
function saveSkill() {
  const skillId = $("#skillId").val();
  const isEdit = skillId !== "";

  const skillData = {
    SkillName: $("#skillName").val(),
    Description: $("#description").val() || null,
    IsActive: $("#isActiveSkill").is(":checked")
  };

  let url, method, payload;
  if (isEdit) {
    // Backend expects POST /api/Skill/Update with UpdateSkillDto
    url = API_BASE_URL + "/api/Skill/Update";
    method = "POST";
    payload = Object.assign({ SkillId: parseInt(skillId) }, skillData);
  } else {
    // Create - call the backend Add endpoint
    url = API_BASE_URL + "/api/Skill/Add";
    method = "POST";
    payload = skillData;
  }

  $.ajax({
    url: url,
    method: method,
    contentType: "application/json",
    data: JSON.stringify(payload),
    success: function (response) {
      const msg =
        (response &&
          (response.ResultMessage ||
            response.resultMessage ||
            response.Item2 ||
            response.message)) ||
        "Skill saved successfully";
      showSuccess(msg);
      closeSkillModal();
      loadSkills();
    },
    error: function (xhr) {
      console.error("Error saving skill", xhr);
      handleAjaxError(xhr);
    },
  });
}function editSkill(id) {
  // Use local cache if available to avoid depending on a GET endpoint
  const skill = allSkills.find(
    (s) => parseInt(s.skillID || s.SkillID) === parseInt(id)
  );
  if (skill) {
    // normalize field names and include isActive status
    const normalized = {
      skillID: skill.skillID || skill.SkillID,
      skillName: skill.skillName || skill.SkillName,
      description: skill.description || skill.Description,
      isActive: skill.isActive !== undefined ? skill.isActive : (skill.IsActive !== undefined ? skill.IsActive : true)
    };
    openSkillModal(normalized);
    return;
  }

  // Fallback: try GET by id if backend provides it
  $.ajax({
    url: `${API_BASE_URL}/api/Skill/GetById/${id}`,
    method: "GET",
    success: function (response) {
      openSkillModal(response || response.data);
    },
    error: handleAjaxError,
  });
}
 
function deleteSkill(id) {
  if (!confirmAction("Are you sure you want to delete this skill?")) return;
  // Backend expects a POST to /api/Skill/Delete with body { SkillID }
  const url = API_BASE_URL + "/api/Skill/Delete";
  $.ajax({
    url: url,
    method: "POST",
    contentType: "application/json",
    data: JSON.stringify({ SkillID: parseInt(id) }),
    success: function (response) {
      // response may be a tuple or object; try common fields
      const msg =
        (response &&
          (response.ResultMessage ||
            response.resultMessage ||
            response.Item2 ||
            response.message)) ||
        "Skill deleted";
      showSuccess(msg);
      loadSkills();
    },
    error: function (xhr) {
      console.error("Error deleting skill", xhr);
      handleAjaxError(xhr);
    },
  });
}
 