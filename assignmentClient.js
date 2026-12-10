
// assignmentClient.js
// ໂຄ້ດກາງເຊື່ອມຕໍ່ຂໍ້ມູນສຳລັບທັງຝັ່ງ User ແລະ Admin
export const DEFAULT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxGOx_FCmoQsndRALMMwl2GOGudFcsDb7Fo8FT0pEHWoMY2_PeALONPRuSEDGbEk4zlvw/exec";


const DEFAULT_API_URL = "https://your-api-endpoint.example.com/submissions";

export const SUBMISSION_STATUS = Object.freeze({
  DRAFT: "draft",
  SUBMITTED: "submitted",
  REVISION: "revision",
  GRADED: "graded"
});

export function createAssignmentClient({
  apiUrl = DEFAULT_API_URL,
  role = "user", // "user" | "admin"
  adminKey = ""
} = {}) {
  const normalizedRole = role === "admin" ? "admin" : "user";

  function buildHeaders(extraHeaders = {}) {
    const headers = {
      "Content-Type": "application/json",
      "X-Client-Role": normalizedRole,
      ...extraHeaders
    };

    if (normalizedRole === "admin" && adminKey) {
      headers["X-Admin-Key"] = adminKey;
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
    const cleanBase = String(apiUrl).replace(/\/+$/, "");
    const cleanPath = path ? (path.startsWith("/") ? path : `/${path}`) : "";
    const url = `${cleanBase}${cleanPath}`;

    const res = await fetch(url, {
      ...options,
      headers: buildHeaders(options.headers || {})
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

  // ດຶງລາຍການສົ່ງວຽກ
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

  // User ສົ່ງວຽກວິດີໂອ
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

  // Admin ກວດວຽກ / ໃຫ້ຄະແນນ / ໃຫ້ແກ້ໄຂ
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

  // Admin ລຶບລາຍການສົ່ງວຽກ
  async function deleteSubmission(submissionId) {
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
    listSubmissions,
    submitVideoAssignment,
    reviewSubmission,
    deleteSubmission
  };
}
