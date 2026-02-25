import { useState, useRef, useEffect } from "react";

const FONT_LINK =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Source+Serif+4:ital,wght@0,300;0,400;0,600;1,400&display=swap";
const BOOTSTRAP_CSS =
  "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
const BOOTSTRAP_ICONS =
  "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css";

function injectLink(href, id) {
  if (!document.getElementById(id)) {
    const l = document.createElement("link");
    l.id = id;
    l.rel = "stylesheet";
    l.href = href;
    document.head.appendChild(l);
  }
}


const EMPLOYEES = {
  EMP001: { id: "EMP001", name: "Sai",     surname: "Karanam", dob: "2004-06-12", department: "Engineering",     designation: "Full Stack Developer",      joiningDate: "2024-07-01", terminationDate: "" },
  EMP002: { id: "EMP002", name: "Arjun",   surname: "Mehta",   dob: "1992-04-15", department: "Engineering",     designation: "Senior Software Engineer",  joiningDate: "2020-06-01", terminationDate: "" },
  EMP003: { id: "EMP003", name: "Priya",   surname: "Sharma",  dob: "1995-09-23", department: "Human Resources", designation: "HR Manager",                joiningDate: "2019-03-15", terminationDate: "" },
  EMP004: { id: "EMP004", name: "Rohan",   surname: "Verma",   dob: "1988-12-10", department: "Finance",         designation: "Finance Analyst",           joiningDate: "2018-01-10", terminationDate: "2024-11-30" },
  EMP005: { id: "EMP005", name: "Sneha",   surname: "Patel",   dob: "1997-07-04", department: "Marketing",       designation: "Marketing Executive",       joiningDate: "2022-08-22", terminationDate: "" },
  EMP006: { id: "EMP006", name: "Kiran",   surname: "Rao",     dob: "1990-02-28", department: "Operations",      designation: "Operations Lead",           joiningDate: "2017-05-14", terminationDate: "" },
  EMP007: { id: "EMP007", name: "Rahul",   surname: "Reddy",   dob: "1996-11-18", department: "Engineering",     designation: "Backend Developer",         joiningDate: "2021-09-10", terminationDate: "" },
  EMP008: { id: "EMP008", name: "Anjali",  surname: "Naidu",   dob: "1998-03-25", department: "Design",          designation: "UI/UX Designer",            joiningDate: "2023-02-01", terminationDate: "" },
  EMP009: { id: "EMP009", name: "Vikram",  surname: "Singh",   dob: "1991-08-09", department: "Sales",           designation: "Sales Manager",             joiningDate: "2018-12-12", terminationDate: "" },
  EMP010: { id: "EMP010", name: "Deepika", surname: "Iyer",    dob: "1994-05-30", department: "Finance",         designation: "Accountant",                joiningDate: "2020-10-05", terminationDate: "" },
};

const LETTER_TYPES = [
  "Offer Letter", "Appointment Letter", "Joining Letter",
  "Relieving Letter", "Experience Letter", "Warning Letter", "Termination Letter",
];

const fmt = (d) =>
  d ? new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" }) : "N/A";
const TODAY = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
const YEAR  = new Date().getFullYear();


function buildPlaceholderMap(emp) {
  return {

    "[Employee First Name]":  emp.name,
    "[First Name]":           emp.name,
    "[Employee Surname]":     emp.surname,
    "[Surname]":              emp.surname,
    "[Employee Name]":        `${emp.name} ${emp.surname}`,
    "[Full Name]":            `${emp.name} ${emp.surname}`,
    "{{Employee First Name}}": emp.name,
    "{{First Name}}":          emp.name,
    "{{Employee Surname}}":    emp.surname,
    "{{Employee Name}}":       `${emp.name} ${emp.surname}`,
    "{{Full Name}}":           `${emp.name} ${emp.surname}`,


    "[EMP-ID]":   emp.id,
    "[Emp ID]":   emp.id,
    "{{EMP-ID}}": emp.id,
    "{{Emp ID}}": emp.id,


    "[Designation]":   emp.designation,
    "{{Designation}}": emp.designation,
    "[Department]":    emp.department,
    "{{Department}}":  emp.department,


    "[Joining Date]":          fmt(emp.joiningDate),
    "[Date of Joining]":       fmt(emp.joiningDate),
    "[DD Month YYYY]":         fmt(emp.joiningDate),   
    "{{Joining Date}}":        fmt(emp.joiningDate),
    "{{Date of Joining}}":     fmt(emp.joiningDate),

    "[Date of Birth]":         fmt(emp.dob),
    "[DOB]":                   fmt(emp.dob),
    "{{Date of Birth}}":       fmt(emp.dob),
    "{{DOB}}":                 fmt(emp.dob),

    "[Termination Date]":      emp.terminationDate ? fmt(emp.terminationDate) : "N/A",
    "[Last Working Day]":      emp.terminationDate ? fmt(emp.terminationDate) : "your last working day",
    "{{Termination Date}}":    emp.terminationDate ? fmt(emp.terminationDate) : "N/A",
    "{{Last Working Day}}":    emp.terminationDate ? fmt(emp.terminationDate) : "your last working day",


    "[Today]":      TODAY,
    "[Date]":       TODAY,
    "{{Today}}":    TODAY,
    "{{Date}}":     TODAY,
    "[Year]":       String(YEAR),
    "{{Year}}":     String(YEAR),
    "[Ref No]":     `HR/${emp.id}/${YEAR}/001`,
    "{{Ref No}}":   `HR/${emp.id}/${YEAR}/001`,


    "[Rs. XX,XX,XXX/-]": "Rs. [To Be Confirmed]",
    "Rs. XX,XX,XXX/-":   "Rs. [To Be Confirmed]",
    "6 Months":          "6 Months",
  };
}


function applyPlaceholders(templateText, emp) {
  if (!templateText) return "";
  const map = buildPlaceholderMap(emp);
  let result = templateText;


  let ddCount = 0;
  result = result.replace(/\[DD Month YYYY\]/g, () => {
    ddCount++;
    return ddCount === 1 ? fmt(emp.joiningDate) : fmt(emp.dob);
  });

  Object.entries(map).forEach(([placeholder, value]) => {
    if (placeholder === "[DD Month YYYY]") return;

    const escaped = placeholder.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    result = result.replace(new RegExp(escaped, "g"), value);
  });

  return result;
}


function loadTemplate(letterType) {
  try {
    const raw = localStorage.getItem("lf_tpl_" + letterType);
    if (!raw) return null;
    const meta = JSON.parse(raw);

    return meta.textContent || null;
  } catch {
    return null;
  }
}

function extractTextFromFile(file, callback) {
  const name = file.name.toLowerCase();

  if (name.endsWith(".txt")) {
    const reader = new FileReader();
    reader.onload = (e) => callback(e.target.result);
    reader.readAsText(file);
    return;
  }

  if (name.endsWith(".pdf")) {

    const script = document.getElementById("pdfjs-script");
    const doExtract = () => {
      const fr = new FileReader();
      fr.onload = async (e) => {
        try {
          const pdfjsLib = window["pdfjs-dist/build/pdf"];
          pdfjsLib.GlobalWorkerOptions.workerSrc =
            "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          const pdf = await pdfjsLib.getDocument({ data: e.target.result }).promise;
          let fullText = "";
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            fullText += content.items.map((item) => item.str).join(" ") + "\n";
          }
          callback(fullText);
        } catch (err) {
          callback("[Could not extract PDF text. Please use .txt format.]");
        }
      };
      fr.readAsArrayBuffer(file);
    };

    if (!script) {
      const s = document.createElement("script");
      s.id = "pdfjs-script";
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
      s.onload = doExtract;
      document.head.appendChild(s);
    } else {
      doExtract();
    }
    return;
  }

  if (name.endsWith(".docx")) {

    const doExtract = () => {
      const fr = new FileReader();
      fr.onload = async (e) => {
        try {
          const result = await window.mammoth.extractRawText({ arrayBuffer: e.target.result });
          callback(result.value);
        } catch {
          callback("[Could not extract DOCX text.]");
        }
      };
      fr.readAsArrayBuffer(file);
    };

    if (!window.mammoth) {
      const s = document.createElement("script");
      s.src = "https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js";
      s.onload = doExtract;
      document.head.appendChild(s);
    } else {
      doExtract();
    }
    return;
  }

  callback("[Unsupported file format. Use .txt, .pdf, or .docx]");
}


function buildFallbackContent(type, emp) {
  const full = `${emp.name} ${emp.surname}`;
  switch (type) {
    case "Offer Letter":
      return `Dear ${full},\n\nWe are pleased to offer you the position of **${emp.designation}** in the **${emp.department}** department at our organization.\n\nAfter reviewing your profile, we believe you will be a great addition to our team. This offer is contingent upon successful completion of background verification.\n\nKindly sign and return a copy of this letter as your acceptance of this offer.\n\nWe look forward to welcoming you aboard.`;
    case "Appointment Letter":
      return `Dear ${full},\n\nWe are happy to confirm your appointment as **${emp.designation}** in the **${emp.department}** department, effective from **${fmt(emp.joiningDate)}**.\n\nYour employment is subject to the terms and conditions outlined in the HR Policy Manual. Please report to the HR department on your joining date with all required documents.\n\nWelcome to the team!`;
    case "Joining Letter":
      return `Dear ${full},\n\nThis is to confirm that you have officially joined our organization as **${emp.designation}** in the **${emp.department}** department on **${fmt(emp.joiningDate)}**.\n\nYour Employee ID is **${emp.id}**. Please use this ID for all official communications.\n\nWe are delighted to have you on board and wish you a successful career with us.`;
    case "Relieving Letter":
      return `Dear ${full},\n\nThis is to confirm that you have been relieved from your duties as **${emp.designation}** in the **${emp.department}** department effective **${emp.terminationDate ? fmt(emp.terminationDate) : "your last working day"}**.\n\nYou joined us on **${fmt(emp.joiningDate)}** and have served the organization diligently. We appreciate your contributions and wish you all the best in your future endeavors.\n\nYour full and final settlement will be processed as per company policy.`;
    case "Experience Letter":
      return `Dear ${full},\n\nThis is to certify that **${full}** (Employee ID: **${emp.id}**), born on **${fmt(emp.dob)}**, was employed with our organization as **${emp.designation}** in the **${emp.department}** department from **${fmt(emp.joiningDate)}**${emp.terminationDate ? ` to **${fmt(emp.terminationDate)}**` : " till date"}.\n\nDuring their tenure, ${emp.name} demonstrated excellent professional skills and was a valued member of the team. We wish them continued success.`;
    case "Warning Letter":
      return `Dear ${full},\n\nThis letter serves as a formal warning regarding your conduct and performance at work. As **${emp.designation}** in the **${emp.department}** department, it is expected that you maintain a high standard of professionalism.\n\nThis is being issued after careful review of the matter. We expect immediate improvement. Failure to comply may result in further disciplinary action, up to and including termination.\n\nPlease treat this as a serious concern and respond in writing within 5 working days.`;
    case "Termination Letter":
      return `Dear ${full},\n\nWe regret to inform you that your employment as **${emp.designation}** in the **${emp.department}** department is being terminated effective **${emp.terminationDate ? fmt(emp.terminationDate) : TODAY}**.\n\nYou joined the organization on **${fmt(emp.joiningDate)}**. Your full and final settlement including all dues will be processed as per company policy within 30 days.\n\nPlease ensure you return all company property before your last working day. This decision is final.`;
    default:
      return "";
  }
}

const renderBody = (text) =>
  text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br/>");

function EmpBadge({ icon, text }) {
  return (
    <span style={S.badge}>
      <i className={`bi ${icon}`} style={{ fontSize: 11 }}></i>
      {text}
    </span>
  );
}

// ─── Letter Preview ───────────────────────────────────────────────────────────
function LetterPreview({ emp, letterType, logoDataUrl, previewRef }) {
  const templateText = loadTemplate(letterType);
  const usingTemplate = !!templateText;


  const bodyHtml = usingTemplate
    ? applyPlaceholders(templateText, emp)
        .replace(/\n/g, "<br/>")
    : renderBody(buildFallbackContent(letterType, emp));

  const handleDownload = () => {
    const el = document.getElementById("lf-letter-body");
    if (!el) return;
    const win = window.open("", "_blank");
    win.document.write(`<!DOCTYPE html><html><head>
      <title>${letterType} – ${emp.name} ${emp.surname}</title>
      <link href="${FONT_LINK}" rel="stylesheet"/>
      <style>
        *{box-sizing:border-box;margin:0;padding:0;}
        body{font-family:'Source Serif 4',Georgia,serif;background:#fff;color:#1a1a1a;}
        .page{max-width:720px;margin:40px auto;padding:56px;border:1px solid #ddd;}
        .lh{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2.5px solid #1a3a2a;padding-bottom:20px;margin-bottom:24px;}
        .cn{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:#1a3a2a;}
        .cs{font-size:10px;letter-spacing:.15em;color:#c8860a;text-transform:uppercase;margin-top:4px;}
        .ca{font-size:11px;color:#6b6b6b;margin-top:6px;}
        .lph{width:64px;height:64px;border:2px dashed #e0dbd0;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#ccc;font-size:11px;}
        .lm{font-size:12px;color:#6b6b6b;display:flex;gap:40px;margin-bottom:24px;}
        .lt{text-align:center;font-size:15px;font-weight:700;color:#1a3a2a;letter-spacing:.12em;margin:0 0 28px;padding:12px 0;border-top:1px solid #e0dbd0;border-bottom:1px solid #e0dbd0;}
        .lb{font-size:13.5px;line-height:1.95;color:#2a2a2a;}
        .ss{height:44px;}
        .sn{font-weight:700;font-size:14px;color:#1a3a2a;}
        .lf{margin-top:40px;padding-top:16px;border-top:1px solid #e0dbd0;font-size:10.5px;color:#aaa;text-align:center;}
        @media print{body{-webkit-print-color-adjust:exact;color-adjust:exact;}}
      </style></head><body>
      <div class="page">${el.innerHTML}</div>
      <script>window.onload=()=>{window.print();window.close();}<\/script>
      </body></html>`);
    win.document.close();
  };

  return (
    <div style={S.card} ref={previewRef}>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div style={S.cardTitle}>Letter Preview</div>
        <div className="d-flex align-items-center gap-3">

          <span style={{
            ...S.sourcePill,
            background: usingTemplate ? "#d4edda" : "#fff3cd",
            color:      usingTemplate ? "#155724" : "#856404",
            border:     `1px solid ${usingTemplate ? "#c3e6cb" : "#ffeeba"}`,
          }}>
            <i className={`bi bi-${usingTemplate ? "file-earmark-check-fill" : "file-earmark-code"} me-1`}></i>
            {usingTemplate ? "Using Uploaded Template" : "Using Default Template"}
          </span>
          <button style={S.btnPrimary} onClick={handleDownload}>
            <i className="bi bi-download me-1"></i> Download PDF
          </button>
        </div>
      </div>

      <div id="lf-letter-body" style={S.letterPage}>

        <div style={S.letterHeader}>
          <div>
            <div style={S.companyName}>Saikaranam Pvt. Ltd.</div>
            <div style={S.companySub}>Human Resources Division</div>
            <div style={S.companyAddr}>
              Plot No. 45, MVP Colony, Visakhapatnam – 530 017, Andhra Pradesh &nbsp;|&nbsp; hr@saikaranam.in
            </div>
          </div>
          {logoDataUrl
            ? <img src={logoDataUrl} alt="Logo" style={{ height: 64, objectFit: "contain" }} />
            : <div style={S.logoPh}>LOGO</div>}
        </div>


        <div style={S.letterMeta}>
          <span><strong>Date:</strong> {TODAY}</span>
          <span><strong>Ref No:</strong> HR/{emp.id}/{YEAR}/001</span>
        </div>


        <div style={S.letterTitle}>{letterType.toUpperCase()}</div>


        <div style={S.letterBody} dangerouslySetInnerHTML={{ __html: bodyHtml }} />

 
        {!usingTemplate && (
          <div style={{ marginTop: 56, fontSize: 13, color: "#333" }}>
            <div>Yours sincerely,</div>
            <div style={{ height: 44 }} />
            <div style={{ fontWeight: 700, fontSize: 14, color: "#1a3a2a" }}>Authorized Signatory</div>
            <div style={{ fontSize: 12, color: "#6b6b6b" }}>Human Resources Department</div>
            <div style={{ fontSize: 12, color: "#6b6b6b" }}>Saikaranam Pvt. Ltd.</div>
          </div>
        )}

        <div style={S.letterFooter}>
          This is a system-generated letter. For queries, contact hr@saikaranam.in
        </div>
      </div>
    </div>
  );
}


function UploadTab({ logoDataUrl, setLogoDataUrl }) {
  const [uploadType,    setUploadType]    = useState(LETTER_TYPES[0]);
  const [uploadMsg,     setUploadMsg]     = useState("");
  const [uploadErr,     setUploadErr]     = useState("");
  const [extracting,    setExtracting]    = useState(false);
  const [templateMeta,  setTemplateMeta]  = useState({});

  useEffect(() => {
    const meta = {};
    LETTER_TYPES.forEach((t) => {
      try {
        const raw = localStorage.getItem("lf_tpl_" + t);
        if (raw) {
          const parsed = JSON.parse(raw);
          meta[t] = parsed;
        }
      } catch {}
    });
    setTemplateMeta(meta);
  }, []);

  const handleLogo = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLogoDataUrl(ev.target.result);
      localStorage.setItem("lf_logo", ev.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleTemplate = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setExtracting(true);
    setUploadErr("");
    setUploadMsg("");

    extractTextFromFile(file, (textContent) => {
      setExtracting(false);

      if (textContent.startsWith("[Could not")) {
        setUploadErr(textContent);
        return;
      }


      const allPlaceholders = Object.keys(buildPlaceholderMap({ id:"X", name:"X", surname:"X", dob:"", department:"X", designation:"X", joiningDate:"", terminationDate:"" }));
      const found = allPlaceholders.filter(p => textContent.includes(p));

      const meta = {
        name: file.name,
        size: file.size,
        textContent,
        placeholdersFound: found,
      };

      try {
        localStorage.setItem("lf_tpl_" + uploadType, JSON.stringify(meta));
      } catch {
        setUploadErr("⚠ Storage quota exceeded. Try a smaller file.");
        return;
      }
      setTemplateMeta((prev) => ({ ...prev, [uploadType]: meta }));
      setUploadMsg(`✓ "${uploadType}" template saved! Found ${found.length} placeholder${found.length !== 1 ? "s" : ""} to auto-fill.`);
      setTimeout(() => setUploadMsg(""), 5000);
    });
  };

  const deleteTemplate = (type) => {
    localStorage.removeItem("lf_tpl_" + type);
    setTemplateMeta((prev) => {
      const n = { ...prev };
      delete n[type];
      return n;
    });
  };

  return (
    <div style={S.card}>
      <div style={S.cardTitle}>Template Management</div>
      <div style={S.cardDesc}>
        Upload your own letter templates (.txt, .pdf, .docx). Placeholders like{" "}
        <code>[Employee First Name]</code>, <code>[Designation]</code>,{" "}
        <code>[Department]</code>, <code>[DD Month YYYY]</code> will be
        automatically replaced with real employee data when generating letters.
      </div>

      <details style={S.placeholderBox}>
        <summary style={{ cursor: "pointer", fontWeight: 600, fontSize: 13, color: "#1a3a2a" }}>
          📋 Supported Placeholders (click to expand)
        </summary>
        <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {[
            "[Employee First Name]","[Employee Surname]","[Employee Name]",
            "[EMP-ID]","[Designation]","[Department]",
            "[Joining Date]","[DD Month YYYY]","[Date of Birth]",
            "[Termination Date]","[Today]","[Ref No]","[Year]",
          ].map(p => (
            <code key={p} style={S.placeholderChip}>{p}</code>
          ))}
        </div>
      </details>


      <div className="mb-3 mt-3">
        <label style={S.label}>Company Logo (shown on all letters)</label>
        <input type="file" accept="image/*" style={S.fileInput} onChange={handleLogo} />
        {logoDataUrl && (
          <img src={logoDataUrl} alt="Logo" style={{ height: 56, marginTop: 10, borderRadius: 6, border: "1px solid #e0dbd0", padding: 4 }} />
        )}
      </div>

      <hr style={S.divider} />

      <div className="mb-3">
        <label style={S.label}>Select Letter Type</label>
        <select style={S.select} value={uploadType} onChange={(e) => setUploadType(e.target.value)}>
          {LETTER_TYPES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <div className="mb-3">
        <label style={S.label}>Upload Template File (.txt / .pdf / .docx)</label>
        <label style={S.dropZone}>
          <i className="bi bi-file-earmark-arrow-up" style={{ fontSize: 32, color: "#aaa" }}></i>
          <div style={{ color: "#888", fontSize: 14, marginTop: 6 }}>
            {extracting ? "⏳ Extracting text from file..." : "Drop your template here or click to browse"}
          </div>
          <input type="file" accept=".txt,.pdf,.docx" style={{ display: "none" }} onChange={handleTemplate} disabled={extracting} />
        </label>
      </div>

      {uploadMsg && <div style={S.successBadge}>{uploadMsg}</div>}
      {uploadErr && <div style={S.errorBadge}>{uploadErr}</div>}

      <div className="row g-2">
        {LETTER_TYPES.map((t) => {
          const meta = templateMeta[t];
          const done = !!meta;
          return (
            <div className="col-md-6" key={t}>
              <div style={{ ...S.tplChip, ...(done ? S.tplChipDone : {}) }}>
                <div className="d-flex align-items-center gap-2">
                  <i className={`bi bi-${done ? "check-circle-fill" : "circle"}`}
                     style={{ color: done ? "#2d6a4f" : "#ccc" }}></i>
                  <strong style={{ fontSize: 13 }}>{t}</strong>
                  {done && (
                    <button onClick={() => deleteTemplate(t)}
                      style={{ marginLeft: "auto", background: "none", border: "none", color: "#c0392b", cursor: "pointer", padding: 0, fontSize: 12 }}
                      title="Remove">
                      <i className="bi bi-x-lg"></i>
                    </button>
                  )}
                </div>
                {done && (
                  <>
                    <div style={{ fontSize: 11, color: "#777", fontStyle: "italic", marginLeft: 22 }}>
                      <i className="bi bi-file-earmark me-1"></i>{meta.name}
                    </div>
                    {meta.placeholdersFound?.length > 0 && (
                      <div style={{ fontSize: 10.5, color: "#2d6a4f", marginLeft: 22, marginTop: 2 }}>
                        <i className="bi bi-check2-all me-1"></i>
                        {meta.placeholdersFound.length} placeholder{meta.placeholdersFound.length > 1 ? "s" : ""} detected
                      </div>
                    )}
                    {meta.placeholdersFound?.length === 0 && (
                      <div style={{ fontSize: 10.5, color: "#856404", marginLeft: 22, marginTop: 2 }}>
                        <i className="bi bi-exclamation-triangle me-1"></i>
                        No known placeholders found — will display as-is
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


export default function HRLetter() {
  useEffect(() => {
    injectLink(FONT_LINK, "lf-fonts");
    injectLink(BOOTSTRAP_CSS, "lf-bootstrap");
    injectLink(BOOTSTRAP_ICONS, "lf-bsicons");
  }, []);

  const [tab,         setTab]         = useState("generate");
  const [empId,       setEmpId]       = useState("");
  const [employee,    setEmployee]    = useState(null);
  const [empError,    setEmpError]    = useState("");
  const [letterType,  setLetterType]  = useState(LETTER_TYPES[0]);
  const [showPreview, setShowPreview] = useState(false);
  const [logoDataUrl, setLogoDataUrl] = useState(() => localStorage.getItem("lf_logo") || null);
  const previewRef = useRef(null);

  const fetchEmployee = () => {
    setEmpError("");
    setEmployee(null);
    setShowPreview(false);
    const emp = EMPLOYEES[empId.trim().toUpperCase()];
    if (!emp) {
      setEmpError("No employee found. Try: EMP001 to EMP010");
      return;
    }
    setEmployee(emp);
  };

  const handleGenerate = () => {
    if (!employee) return;
    setShowPreview(true);
    setTimeout(() => previewRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };


  const hasTemplate = (() => {
    try { return !!localStorage.getItem("lf_tpl_" + letterType); } catch { return false; }
  })();

  return (
    <div style={S.app}>
      <style>{globalCSS}</style>


      <nav style={S.navbar}>
        <div style={S.navInner}>
          <div className="d-flex align-items-center gap-3">
            <div style={S.brandIcon}>HR</div>
            <div>
              <div style={S.brandName}>LetterForge</div>
              <div style={S.brandSub}>HR Document Management · Saikaranam Pvt. Ltd.</div>
            </div>
          </div>
          <div className="d-flex gap-2">
            {[["generate","lightning-charge-fill","Generate Letter"],["upload","folder-fill","Upload Templates"]].map(([id,icon,label]) => (
              <button key={id} style={{ ...S.navBtn, ...(tab===id ? S.navBtnActive : {}) }} onClick={() => setTab(id)}>
                <i className={`bi bi-${icon} me-1`}></i>{label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main style={S.main}>
        {tab === "generate" && (
          <>
            <div style={S.card}>
              <div style={S.cardTitle}>Generate HR Letter</div>
              <div style={S.cardDesc}>
                Enter an Employee ID, select a letter type, and generate a ready-to-download document.
              </div>

              <div className="mb-3">
                <label style={S.label}>Employee ID</label>
                <div className="d-flex gap-2">
                  <input style={S.input} placeholder="e.g. EMP001"
                    value={empId}
                    onChange={(e) => setEmpId(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && fetchEmployee()} />
                  <button style={{ ...S.btnPrimary, whiteSpace: "nowrap" }} onClick={fetchEmployee}>
                    <i className="bi bi-search me-1"></i> Search
                  </button>
                </div>
                {empError && <div style={S.error}>{empError}</div>}
                <div style={S.hint}>Available IDs: EMP001 – EMP010</div>
              </div>

              {employee && (
                <div style={S.empCard}>
                  <div style={S.empAvatar}>{employee.name[0]}{employee.surname[0]}</div>
                  <div className="flex-grow-1">
                    <div style={S.empName}>{employee.name} {employee.surname}</div>
                    <div style={S.empMeta}>{employee.designation} · {employee.department}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 6 }}>
                      <EmpBadge icon="bi-person-badge"    text={`ID: ${employee.id}`} />
                      <EmpBadge icon="bi-calendar-heart"  text={`DOB: ${fmt(employee.dob)}`} />
                      <EmpBadge icon="bi-person-vcard"    text={`Surname: ${employee.surname}`} />
                      <EmpBadge icon="bi-buildings"       text={`Dept: ${employee.department}`} />
                      <EmpBadge icon="bi-briefcase"       text={`Role: ${employee.designation}`} />
                      <EmpBadge icon="bi-calendar-check"  text={`Joined: ${fmt(employee.joiningDate)}`} />
                      {employee.terminationDate && (
                        <EmpBadge icon="bi-calendar-x" text={`Left: ${fmt(employee.terminationDate)}`} />
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-3">
                <label style={S.label}>Letter Type</label>
                <select style={S.select} value={letterType}
                  onChange={(e) => { setLetterType(e.target.value); setShowPreview(false); }}>
                  {LETTER_TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>

                <div style={{ marginTop: 6, fontSize: 12, display: "flex", alignItems: "center", gap: 5,
                  color: hasTemplate ? "#2d6a4f" : "#856404" }}>
                  <i className={`bi bi-${hasTemplate ? "check-circle-fill" : "exclamation-circle"}`}></i>
                  {hasTemplate
                    ? "Uploaded template found — will be used for this letter"
                    : "No template uploaded — default content will be used"}
                </div>
              </div>

              <button style={{ ...S.btnAccent, ...(!employee ? S.btnDisabled : {}) }}
                onClick={handleGenerate} disabled={!employee}>
                Generate Preview →
              </button>
            </div>

            {showPreview && employee && (
              <LetterPreview
                emp={employee}
                letterType={letterType}
                logoDataUrl={logoDataUrl}
                previewRef={previewRef}
              />
            )}
          </>
        )}

        {tab === "upload" && (
          <UploadTab logoDataUrl={logoDataUrl} setLogoDataUrl={setLogoDataUrl} />
        )}
      </main>
    </div>
  );
}


const C = {
  primary: "#1a3a2a", accent: "#c8860a", bg: "#f5f3ef",
  surface: "#ffffff", border: "#e0dbd0", muted: "#6b6b6b",
  serif: "'Source Serif 4', Georgia, serif",
  display: "'Playfair Display', Georgia, serif",
};
const S = {
  app:     { minHeight: "100vh", background: C.bg, fontFamily: C.serif },
  navbar:  { background: C.primary, padding: "0 32px" },
  navInner:{ maxWidth: 1100, margin: "0 auto", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" },
  brandIcon: { width: 38, height: 38, background: C.accent, color: "#fff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, letterSpacing: 1 },
  brandName: { fontFamily: C.display, fontSize: 19, color: "#fff", lineHeight: "1.1" },
  brandSub:  { fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", color: "#8aad96" },
  navBtn:    { padding: "7px 16px", border: "1px solid rgba(255,255,255,.2)", borderRadius: 6, background: "transparent", color: "#c5d9cc", fontSize: 13, cursor: "pointer", fontFamily: C.serif },
  navBtnActive: { background: C.accent, borderColor: C.accent, color: "#fff", fontWeight: 600 },
  main:    { maxWidth: 960, margin: "0 auto", padding: "36px 20px" },
  card:    { background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "36px 40px", marginBottom: 28, boxShadow: "0 2px 12px rgba(0,0,0,.06)" },
  cardTitle: { fontFamily: C.display, fontSize: 22, color: C.primary, fontWeight: 600, marginBottom: 6 },
  cardDesc:  { color: C.muted, fontSize: 14, lineHeight: 1.6, marginBottom: 24 },
  label:  { display: "block", fontSize: 11, fontWeight: 700, color: C.primary, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 7 },
  input:  { flex: 1, padding: "11px 16px", border: `1.5px solid ${C.border}`, borderRadius: 8, fontFamily: C.serif, fontSize: 14, background: "#fafaf8", color: "#1a1a1a", outline: "none" },
  select: { width: "100%", padding: "11px 16px", border: `1.5px solid ${C.border}`, borderRadius: 8, fontFamily: C.serif, fontSize: 14, background: "#fafaf8", color: "#1a1a1a", outline: "none" },
  fileInput: { display: "block", marginTop: 6, fontFamily: C.serif, fontSize: 13, color: C.muted },
  btnPrimary: { padding: "11px 20px", background: C.primary, color: "#fff", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 600, fontFamily: C.serif, cursor: "pointer" },
  btnAccent:  { width: "100%", padding: 14, background: C.accent, color: "#fff", border: "none", borderRadius: 8, fontSize: 15, fontWeight: 600, fontFamily: C.serif, cursor: "pointer", marginTop: 8 },
  btnDisabled: { background: "#ccc", cursor: "not-allowed" },
  error:  { color: "#c0392b", fontSize: 13, marginTop: 6 },
  hint:   { color: C.muted, fontSize: 12, marginTop: 6 },
  divider: { border: "none", borderTop: `1px solid ${C.border}`, margin: "22px 0" },
  successBadge: { background: "#d4edda", color: "#155724", padding: "10px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, marginBottom: 16 },
  errorBadge:   { background: "#f8d7da", color: "#721c24", padding: "10px 16px", borderRadius: 8, fontSize: 13, marginBottom: 16 },
  empCard:   { display: "flex", gap: 18, alignItems: "flex-start", background: "#f0f6f3", border: "1px solid #c8ddd3", borderRadius: 10, padding: "18px 20px", marginBottom: 24 },
  empAvatar: { width: 52, height: 52, background: C.primary, color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 700, flexShrink: 0 },
  empName:   { fontFamily: C.display, fontSize: 17, fontWeight: 600, color: C.primary },
  empMeta:   { fontSize: 13, color: C.muted, marginBottom: 4 },
  badge:     { display: "inline-flex", alignItems: "center", gap: 5, background: "#fff", border: "1px solid #c8ddd3", borderRadius: 20, padding: "3px 10px", fontSize: 11.5, color: "#2a4a3a", margin: "2px 3px 2px 0" },
  dropZone:  { display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: `2px dashed ${C.border}`, borderRadius: 10, padding: 28, cursor: "pointer", background: "#fafaf8" },
  tplChip:     { display: "flex", flexDirection: "column", gap: 4, padding: "10px 14px", border: `1px solid ${C.border}`, borderRadius: 8, background: "#fafaf8" },
  tplChipDone: { borderColor: "#2d6a4f", background: "#f0faf4" },
  sourcePill:  { display: "inline-flex", alignItems: "center", padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 },
  placeholderBox: { background: "#f0f6f3", border: "1px solid #c8ddd3", borderRadius: 8, padding: "10px 14px" },
  placeholderChip: { background: "#1a3a2a", color: "#f0c96e", padding: "2px 8px", borderRadius: 4, fontSize: 11 },
  letterPage:   { border: `1px solid ${C.border}`, borderRadius: 8, padding: "48px 56px", background: "#fff", fontFamily: C.serif },
  letterHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: `2.5px solid ${C.primary}`, paddingBottom: 20, marginBottom: 24 },
  companyName:  { fontFamily: C.display, fontSize: 22, fontWeight: 700, color: C.primary },
  companySub:   { fontSize: 10, letterSpacing: ".15em", color: C.accent, textTransform: "uppercase", marginTop: 4 },
  companyAddr:  { fontSize: 11, color: C.muted, marginTop: 6 },
  logoPh:       { width: 64, height: 64, border: `2px dashed ${C.border}`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#ccc", fontSize: 11 },
  letterMeta:   { fontSize: 12, color: C.muted, display: "flex", gap: 40, marginBottom: 24 },
  letterTitle:  { textAlign: "center", fontSize: 15, fontWeight: 700, color: C.primary, letterSpacing: ".12em", margin: "0 0 28px", padding: "12px 0", borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}` },
  letterBody:   { fontSize: 13.5, lineHeight: 1.95, color: "#2a2a2a" },
  letterFooter: { marginTop: 40, paddingTop: 16, borderTop: `1px solid ${C.border}`, fontSize: 10.5, color: "#aaa", textAlign: "center" },
};

const globalCSS = `
  * { box-sizing: border-box; }
  body { margin: 0; }
  button:hover:not(:disabled) { opacity: 0.88; }
  input:focus, select:focus { border-color: #1a3a2a !important; box-shadow: 0 0 0 3px rgba(26,58,42,.1) !important; }
  details summary::-webkit-details-marker { color: #1a3a2a; }
`;
