import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, ChevronDown, Users } from "lucide-react";

import { FormField, FormInput, FormSelect } from "@/components/common/FormComponents";
import { PageHeader } from "@/components/common/PageHeader";
import { PrintButton } from "@/components/common/PrintButton";
import { DataTable } from "@/components/common/DataTable";

import { DEPARTMENTS } from "@/utils/constants";
import { showSuccessAlert, showDeleteConfirmation } from "@/utils/alerts";
import { cn } from "@/lib/utils";

const INITIAL_FORM_DATA = {
  candidateName: "",
  department: "",
  position: "",
  joiningDate: "",
  status: "active",
  reportingTo: "",
  effectiveDate: "",
};

export function Step21TeamIntro() {
  const navigate = useNavigate();

  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);

  // ✅ Local Dummy Records (NO API)
  const [records, setRecords] = useState<any[]>([
    {
      _id: "1",
      candidateName: "Vansh Chaudhary",
      department: "IT DEPARTMENT",
      position: "FULL STACK DEVELOPER",
      joiningDate: "2026-02-17",
      effectiveDate: "2026-02-17",
      reportingTo: "MOHIT SIR",
      status: "active",
      createdBy: "Admin",
      updatedAt: new Date().toISOString(),
    },
  ]);

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setIsEditing(false);
    setCurrentId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ EDIT
    if (isEditing && currentId) {
      setRecords((prev) =>
        prev.map((rec) =>
          rec._id === currentId
            ? {
                ...rec,
                ...formData,
                updatedAt: new Date().toISOString(),
              }
            : rec
        )
      );

      showSuccessAlert("Updated", "Team intro record updated successfully.");
      setShowForm(false);
      handleReset();
      return;
    }

    // ✅ CREATE
    const newRecord = {
      _id: String(Date.now()),
      ...formData,
      createdBy: "Admin",
      updatedAt: new Date().toISOString(),
    };

    setRecords((prev) => [newRecord, ...prev]);
    showSuccessAlert("Saved", "Team intro record saved successfully.");
    setShowForm(false);
    handleReset();
  };

  const handleEdit = (record: any) => {
    setFormData({
      ...INITIAL_FORM_DATA,
      ...record,
      joiningDate: record.joiningDate ? record.joiningDate.split("T")[0] : "",
      effectiveDate: record.effectiveDate ? record.effectiveDate.split("T")[0] : "",
    });

    setIsEditing(true);
    setCurrentId(record._id);
    setShowForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    const confirmed = await showDeleteConfirmation();
    if (!confirmed) return;

    setRecords((prev) => prev.filter((rec) => rec._id !== id));
    showSuccessAlert("Deleted", "Record deleted successfully.");
  };

  const handleStatusChange = (id: string, newStatus: string) => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec._id === id
          ? { ...rec, status: newStatus, updatedAt: new Date().toISOString() }
          : rec
      )
    );
  };

  const filteredRecords = records.filter(
    (rec) =>
      rec.candidateName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.department?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.position?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const deptOptions = DEPARTMENTS.map((dept) => ({ value: dept, label: dept }));

  return (
    <div className="page-container bg-slate-50/50 min-h-full pb-10">
      <PageHeader
        title="TEAM INTRODUCTION NOTE"
        rightElement={
          <div className="flex items-center gap-2">
            {!showForm && (
              <button
                onClick={() => {
                  handleReset();
                  setShowForm(true);
                }}
                className="btn btn-sm bg-green-700 text-white hover:bg-green-800 rounded-[2px] font-bold h-8 px-4 flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                <span>NEW TEAM INTRO</span>
              </button>
            )}
            <PrintButton />
          </div>
        }
      />

      <div className="section-card shadow-sm border-slate-200 overflow-hidden mb-6">
        {/* TAB / HEADER BAR */}
        <div className="bg-slate-50 px-2 pt-2 border-b border-slate-200 flex items-center gap-1">
          <div className="flex items-center gap-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0d3c68] border-b-2 border-[#0d3c68] bg-white rounded-t-[4px]">
            <Users className="h-4 w-4" />
            TEAM INTRODUCTION RECORDS
          </div>

          <div className="flex-1" />

          {showForm && (
            <button
              onClick={() => setShowForm(false)}
              className="px-4 py-1.5 text-[10px] font-bold text-red-500 hover:bg-red-50 rounded uppercase transition-colors"
            >
              Cancel
            </button>
          )}
        </div>

        {/* FORM */}
        {showForm ? (
          <div className="p-4">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-2 uppercase tracking-wide">
                    <span className="bg-[#0d3c68] text-white w-4 h-4 flex items-center justify-center text-[10px] rounded-full">
                      A
                    </span>
                    Employee Details
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <FormField label="Candidate / Employee Name:" required>
                      <FormInput
                        value={formData.candidateName}
                        onChange={(e) => handleChange("candidateName", e.target.value)}
                        placeholder="Mr. / Ms. Full Name"
                        required
                      />
                    </FormField>

                    <FormField label="Position / Designation:" required>
                      <FormInput
                        value={formData.position}
                        onChange={(e) => handleChange("position", e.target.value)}
                        placeholder="e.g. Full Stack Developer"
                        required
                      />
                    </FormField>

                    <FormField label="Department:" required>
                      <FormSelect
                        options={deptOptions}
                        value={formData.department}
                        onChange={(e) => handleChange("department", e.target.value)}
                        required
                      />
                    </FormField>

                    <FormField label="Reporting To:">
                      <FormInput
                        value={formData.reportingTo}
                        onChange={(e) => handleChange("reportingTo", e.target.value)}
                        placeholder="e.g. Mohit Sir"
                      />
                    </FormField>

                    <FormField label="Date of Joining:" required>
                      <FormInput
                        type="date"
                        value={formData.joiningDate}
                        onChange={(e) => handleChange("joiningDate", e.target.value)}
                        required
                      />
                    </FormField>

                    <FormField label="Effective Date (Note Date):">
                      <FormInput
                        type="date"
                        value={formData.effectiveDate}
                        onChange={(e) => handleChange("effectiveDate", e.target.value)}
                      />
                    </FormField>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-2 text-xs font-bold text-white bg-red-600 rounded-[2px]"
                  >
                    RESET FORM
                  </button>

                  <button
                    type="submit"
                    className="px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white shadow-md rounded-[2px]"
                  >
                    {isEditing ? "UPDATE RECORD" : "SAVE RECORD"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        ) : (
          /* TABLE */
          <div className="p-0">
            <div className="toolbar px-5 py-3 bg-slate-50/30 flex items-center justify-between border-b border-slate-100">
              <div className="search-input flex-1 max-w-sm">
                <Search className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400"
                  placeholder="Search team intro records..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="text-xs text-slate-500 font-medium">
                Showing {filteredRecords.length} of {records.length} records
              </div>
            </div>

            <DataTable
              columns={[
                {
                  key: "sno",
                  label: "S.No",
                  width: "60px",
                  align: "center",
                  render: (_: any, __: any, index: number) => (
                    <span className="text-slate-500 font-medium">{index + 1}</span>
                  ),
                },
                { key: "candidateName", label: "Candidate Name", width: "180px" },
                { key: "position", label: "Position", width: "150px" },
                { key: "department", label: "Department", width: "130px" },
                {
                  key: "joiningDate",
                  label: "Joining Date",
                  width: "120px",
                  render: (val: any) => (
                    <span className="text-slate-600 text-[11px]">
                      {val ? new Date(val).toLocaleDateString("en-GB") : "N/A"}
                    </span>
                  ),
                },
                { key: "reportingTo", label: "Reporting To", width: "130px" },
                {
                  key: "status",
                  label: "Status",
                  width: "100px",
                  align: "center",
                  render: (val: any, row: any) => (
                    <div className="relative inline-block">
                      <select
                        value={val}
                        onChange={(e) => handleStatusChange(row._id, e.target.value)}
                        className={cn(
                          "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                          val === "active"
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-red-50 text-red-700 border-red-200"
                        )}
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </select>

                      <ChevronDown
                        size={10}
                        className={cn(
                          "absolute right-2 top-1/2 -translate-y-1/2",
                          val === "active" ? "text-green-700" : "text-red-700"
                        )}
                      />
                    </div>
                  ),
                },
                {
                  key: "createdBy",
                  label: "Created By",
                  width: "120px",
                  render: (val: any) => (
                    <span className="text-red-600 font-bold text-[10px] uppercase">
                      {val || "Admin"}
                    </span>
                  ),
                },
                {
                  key: "updatedAt",
                  label: "Last Update",
                  width: "160px",
                  render: (val: any) => (
                    <span className="text-slate-500 font-medium text-[10px]">
                      {val
                        ? new Date(val)
                            .toLocaleString("en-GB", {
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            })
                            .replace(",", "")
                        : "N/A"}
                    </span>
                  ),
                },
              ]}
              data={filteredRecords}
              onEdit={handleEdit}
              onDelete={(row) => handleDelete(row._id)}
              onView={(row) =>
                navigate("/hiring/step-21/print", { state: { record: row } })
              }
              loading={false}
            />

            <style>{`
              .data-table td {
                white-space: nowrap !important;
                font-size: 11px !important;
                padding: 8px 12px !important;
                vertical-align: middle !important;
              }
              .data-table th {
                white-space: nowrap !important;
                font-size: 11px !important;
                font-weight: 700 !important;
                text-transform: uppercase !important;
                background-color: #0d3c68 !important;
                color: white !important;
              }
            `}</style>
          </div>
        )}
      </div>
    </div>
  );
}
