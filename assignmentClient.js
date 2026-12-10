// assignmentClient.js
// ໂຄ້ດກາງເຊື່ອມຕໍ່ຂໍ້ມູນສຳລັບທັງຝັ່ງ User ແລະ Admin
export const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyftey_CiIuPDmKkeSq_pfLVdRW9ASqXi-ELEODDQXdyr3x1cgQ9zDnpXETi4GYXVtGMw/exec";

const DEFAULT_API_URL = DEFAULT_SCRIPT_URL;

export const SUBMISSION_STATUS = Object.freeze({
  DRAFT: "draft",
  SUBMITTED: "submitted",
  REVISION: "revision",
  GRADED: "graded"
});

export function createAssignmentClient({
  apiUrl = DEFAULT_SCRIPT_URL,
  role = "user", // "user" | "admin"
  adminKey = ""
} = {}) {
  const normalizedRole = role === "admin" ? "admin" : "user";
  const targetUrl = apiUrl || DEFAULT_SCRIPT_URL;
  let currentAdminKey = String(adminKey || "").trim();

  function setPassword(nextPass) {
    currentAdminKey = String(nextPass || "").trim();
    return currentAdminKey;
  }

  function getPassword(explicitPass) {
    return String(explicitPass !== undefined ? explicitPass : currentAdminKey).trim();
  }

  function buildHeaders(extraHeaders = {}, useTextPlain = false) {
    const activePass = getPassword();
    const headers = {
      "Content-Type": useTextPlain ? "text/plain;charset=utf-8" : "application/json",
      "X-Client-Role": normalizedRole,
      ...extraHeaders
    };

    if (normalizedRole === "admin" && activePass) {
      headers["X-Admin-Key"] = activePass;
    }

    return headers;
  }

  function normalizeSubmission(raw = {}) {
    const review = raw.review || {};
    const video = raw.video || {};
    const student = raw.student || {};
    const timestamps = raw.timestamps || {};

    return {
      id: raw.id || "",
      assignmentId: raw.assignmentId || "",
      assignmentTitle: raw.assignmentTitle || "",
      student: {
        id: student.id || "",
        name: student.name || "",
        groupOrClass: student.groupOrClass || ""
      },
      video: {
        sourceType: video.sourceType || "url",
        url: video.url || "",
        fileId: video.fileId || "",
        mimeType: video.mimeType || "video/mp4",
        sizeBytes: Number(video.sizeBytes) || 0,
        durationSec: Number(video.durationSec) || 0
      },
      note: raw.note || "",
      status: raw.status || SUBMISSION_STATUS.SUBMITTED,
      review: {
        score: review.score === null || review.score === undefined || review.score === ""
          ? null
          : Number(review.score),
        maxScore: review.maxScore === undefined || review.maxScore === null
          ? 10
          : Number(review.maxScore),
        feedback: review.feedback || "",
        reviewedBy: review.reviewedBy || null,
        reviewedAt: review.reviewedAt || null
      },
      timestamps: {
        createdAt: timestamps.createdAt || raw.createdAt || "",
        updatedAt: timestamps.updatedAt || raw.updatedAt || ""
      }
    };
  }

  async function request(path = "", options = {}) {
    const cleanBase = String(targetUrl).replace(/\/+$/, "");
    const cleanPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
    const url = `${cleanBase}${cleanPath}`;

    const res = await fetch(url, {
      ...options,
      headers: buildHeaders(options.headers || {}, false)
    });

    if (!res.ok) {
      let detail = res.statusText;
      try {
        const errBody = await res.json();
        detail = errBody.message || errBody.error || JSON.stringify(errBody);
      } catch {
        const errText = await res.text().catch(() => "");
        if (errText) detail = errText;
      }
      throw new Error(`Request ບໍ່ສຳເລັດ (${res.status}): ${detail}`);
    }

    if (res.status === 204) {
      return null;
    }

    return res.json();
  }

  // ສົ່ງ action ໄປຫາ Google Apps Script (doPost) ແບບບໍ່ມີ custom headers ເພື່ອຫຼີກລ່ຽງ CORS preflight
  async function postAction(action, payload = {}) {
    const res = await fetch(String(targetUrl), {
      method: "POST",
      body: JSON.stringify({ action, ...payload })
    });

    const text = await res.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`ຕອບກັບຈາກ Server ບໍ່ແມ່ນ JSON: ${text.slice(0, 200)}`);
    }

    if (!res.ok) {
      throw new Error(data?.message || `HTTP ${res.status}`);
    }

    return data;
  }

  // --- Methods ສຳລັບລະບົບສົ່ງວິດີໂອ & ກວດຄະແນນ (Code.gs) ---

  async function checkQuota(senderName, weekKey = "") {
    return postAction("checkQuota", {
      senderName,
      ...(weekKey ? { weekKey } : {})
    });
  }

  async function uploadVideoSubmission({
    senderName,
    taskTitle,
    fileName,
    mimeType,
    fileData,
    weekKey
  }) {
    return postAction("upload", {
      senderName,
      taskTitle,
      fileName,
      mimeType,
      fileData,
      ...(weekKey ? { weekKey } : {})
    });
  }

  async function getUserScores(roomNumber) {
    return postAction("getUserScores", { roomNumber });
  }

  async function getAdminData(password) {
    return postAction("getData", { password: getPassword(password) });
  }

  async function updateGrade({ password, rowIndex, score, remark, id = "" } = {}) {
    return postAction("updateGrade", {
      password: getPassword(password),
      rowIndex,
      score,
      remark,
      ...(id ? { id } : {})
    });
  }

  async function grantExtraSubmit({ password, rowIndex, id = "" } = {}) {
    return postAction("grantExtraSubmit", {
      password: getPassword(password),
      rowIndex,
      ...(id ? { id } : {})
    });
  }

  // ຮອງຮັບທັງ deleteRow({ password, rowIndex, id }) ແລະ deleteRow(rowIndex, password, id)
  async function deleteRow(arg1, arg2, arg3) {
    if (arg1 && typeof arg1 === "object") {
      return postAction("deleteRow", {
        password: getPassword(arg1.password),
        rowIndex: arg1.rowIndex,
        id: arg1.id || ""
      });
    }
    return postAction("deleteRow", {
      password: getPassword(arg2),
      rowIndex: arg1,
      id: arg3 || ""
    });
  }

  // --- Methods ລະບົບຂໍອະນຸມັດແອັດມິນຮອງ (Code.gs) ---

  async function requestApproval({ password, requestActionType, rowIndex, payloadData } = {}) {
    return postAction("requestApproval", {
      password: getPassword(password),
      requestActionType,
      rowIndex,
      payloadData
    });
  }

  async function getApprovals(password) {
    return postAction("getApprovals", { password: getPassword(password) });
  }

  async function reviewApproval(arg1, arg2) {
    if (arg1 && typeof arg1 === "object") {
      return postAction("reviewApproval", {
        password: getPassword(arg1.password),
        approvalRowIndex: arg1.approvalRowIndex,
        decision: arg1.decision
      });
    }
    return postAction("reviewApproval", {
      password: getPassword(),
      approvalRowIndex: arg1,
      decision: arg2
    });
  }

  async function executeApproval(arg1) {
    if (arg1 && typeof arg1 === "object") {
      return postAction("executeApproval", {
        password: getPassword(arg1.password),
        approvalRowIndex: arg1.approvalRowIndex
      });
    }
    return postAction("executeApproval", {
      password: getPassword(),
      approvalRowIndex: arg1
    });
  }

  // --- Methods ແບບ REST ເດີມ ---

  async function listSubmissions({ assignmentId = "", status = "", studentId = "" } = {}) {
    const params = new URLSearchParams();
    if (assignmentId) params.set("assignmentId", assignmentId);
    if (status) params.set("status", status);
    if (studentId) params.set("studentId", studentId);

    const query = params.toString() ? `?${params.toString()}` : "";
    const data = await request(query, { method: "GET" });
    const list = Array.isArray(data) ? data : data?.items || data?.submissions || [];
    return list.map(normalizeSubmission);
  }

  async function submitVideoAssignment({
    assignmentId,
    assignmentTitle = "",
    student = {},
    video = {},
    note = "",
    asDraft = false
  }) {
    if (!assignmentId) {
      throw new Error("ຕ້ອງລະບຸ assignmentId");
    }
    if (!video.url && !video.fileId) {
      throw new Error("ຕ້ອງມີລິ້ງວິດີໂອ (video.url) ຫຼື video.fileId");
    }

    const now = new Date().toISOString();
    const payload = {
      assignmentId,
      assignmentTitle,
      student: {
        id: student.id || "",
        name: student.name || "",
        groupOrClass: student.groupOrClass || ""
      },
      video: {
        sourceType: video.sourceType || "url",
        url: video.url || "",
        fileId: video.fileId || "",
        mimeType: video.mimeType || "video/mp4",
        sizeBytes: Number(video.sizeBytes) || 0,
        durationSec: Number(video.durationSec) || 0
      },
      note,
      status: asDraft ? SUBMISSION_STATUS.DRAFT : SUBMISSION_STATUS.SUBMITTED,
      review: {
        score: null,
        maxScore: 10,
        feedback: "",
        reviewedBy: null,
        reviewedAt: null
      },
      timestamps: {
        createdAt: now,
        updatedAt: now
      }
    };

    const created = await request("", {
      method: "POST",
      body: JSON.stringify(payload)
    });

    return normalizeSubmission(created?.data || created || payload);
  }

  async function reviewSubmission(submissionId, {
    score = null,
    maxScore = 10,
    feedback = "",
    status = SUBMISSION_STATUS.GRADED,
    reviewedBy = "admin"
  } = {}) {
    if (normalizedRole !== "admin") {
      throw new Error("ສະເພາະ Admin ເທົ່ານັ້ນທີ່ສາມາດກວດວຽກໄດ້");
    }
    if (!submissionId) {
      throw new Error("ຕ້ອງລະບຸ submissionId");
    }

    const validReviewStatuses = [
      SUBMISSION_STATUS.GRADED,
      SUBMISSION_STATUS.REVISION,
      SUBMISSION_STATUS.SUBMITTED
    ];
    if (!validReviewStatuses.includes(status)) {
      throw new Error(`ສະຖານະ "${status}" ບໍ່ຖືກຕ້ອງສຳລັບການກວດວຽກ`);
    }

    const now = new Date().toISOString();
    const patchPayload = {
      status,
      review: {
        score: score === null || score === "" ? null : Number(score),
        maxScore: Number(maxScore) || 10,
        feedback,
        reviewedBy,
        reviewedAt: now
      },
      timestamps: {
        updatedAt: now
      }
    };

    const updated = await request(`/${encodeURIComponent(submissionId)}`, {
      method: "PATCH",
      body: JSON.stringify(patchPayload)
    });

    return normalizeSubmission(updated?.data || updated || { id: submissionId, ...patchPayload });
  }

  async function deleteSubmission(arg) {
    if (arg && typeof arg === "object" && "rowIndex" in arg) {
      return deleteRow(arg);
    }

    const submissionId = arg;
    if (normalizedRole !== "admin") {
      throw new Error("ສະເພາະ Admin ເທົ່ານັ້ນທີ່ສາມາດລຶບລາຍການໄດ້");
    }
    if (!submissionId) {
      throw new Error("ຕ້ອງລະບຸ submissionId");
    }

    return request(`/${encodeURIComponent(submissionId)}`, {
      method: "DELETE"
    });
  }

  return {
    role: normalizedRole,
    SUBMISSION_STATUS,
    setPassword,
    postAction,
    checkQuota,
    uploadVideoSubmission,
    getUserScores,
    getAdminData,
    updateGrade,
    grantExtraSubmit,
    deleteRow,
    requestApproval,
    getApprovals,
    reviewApproval,
    executeApproval,
    listSubmissions,
    submitVideoAssignment,
    reviewSubmission,
    deleteSubmission
  };
}
