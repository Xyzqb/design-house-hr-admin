import { useState, useEffect } from 'react';
import {
    PlusCircle,
    Save,
    RotateCcw,
    Search,
    Edit2,
    Trash2,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    Shield
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { FormField, FormInput, FormSelect } from '@/components/common/FormComponents';
import { showSuccessAlert, showDeleteConfirmation, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { roleApi } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

interface UserRoleItem {
    _id: string;
    roleName: string;
    status: 'Active' | 'Inactive';
    updatedDate: string;
    user: string;
}

export function UserRole() {
    const { user } = useAuthStore();
    const [roles, setRoles] = useState<UserRoleItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [formData, setFormData] = useState({
        id: '',
        roleName: '',
        status: 'Active' as 'Active' | 'Inactive'
    });

    const [isEditing, setIsEditing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchRoles();
    }, []);

    const fetchRoles = async () => {
        try {
            setIsLoading(true);
            const data = await roleApi.getRoles();
            setRoles(data);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to fetch roles');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const currentUserName = user?.username || 'Admin';

            if (isEditing) {
                await roleApi.update(formData.id, {
                    roleName: formData.roleName,
                    status: formData.status,
                    user: currentUserName
                });
                showSuccessAlert('Success', 'User role updated successfully.');
                fetchRoles();
            } else {
                await roleApi.create({
                    roleName: formData.roleName,
                    status: formData.status,
                    user: currentUserName
                });
                showSuccessAlert('Success', 'New user role added.');
                fetchRoles();
            }
            handleReset();
        } catch (error: any) {
            showErrorAlert('Error', error.message);
        }
    };

    const handleReset = () => {
        setFormData({
            id: '',
            roleName: '',
            status: 'Active'
        });
        setIsEditing(false);
    };

    const handleEdit = (role: UserRoleItem) => {
        setIsEditing(true);
        setFormData({
            id: role._id,
            roleName: role.roleName,
            status: role.status
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        const confirmed = await showDeleteConfirmation('this user role');
        if (confirmed.isConfirmed) {
            try {
                await roleApi.delete(id);
                showSuccessAlert('Deleted', 'Role removed successfully.');
                fetchRoles();
            } catch (error: any) {
                showErrorAlert('Error', error.message);
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            const currentUserName = user?.username || 'Admin';
            await roleApi.update(id, {
                status: newStatus as 'Active' | 'Inactive',
                user: currentUserName
            });
            showSuccessAlert('Success', 'Status updated successfully.');
            fetchRoles();
        } catch (error: any) {
            showErrorAlert('Error', error.message);
        }
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader title="USER ROLE" />

            {/* FORM SECTION */}
            <div className="section-card shadow-sm border-slate-200 overflow-hidden mb-8">
                <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                        <PlusCircle className="h-4 w-4 text-[#0d3c68]" />
                        {isEditing ? 'Edit User Role' : 'Add New User Role'}
                    </h2>
                </div>

                <div className="p-5">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl">
                            <FormField label="Role Name *" required>
                                <FormInput
                                    placeholder="Enter role name"
                                    value={formData.roleName}
                                    onChange={(e) => setFormData({ ...formData, roleName: e.target.value })}
                                    required
                                />
                            </FormField>
                            <FormField label="Status *">
                                <FormSelect
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'Active' | 'Inactive' })}
                                    options={[
                                        { value: 'Active', label: 'Active' },
                                        { value: 'Inactive', label: 'Inactive' }
                                    ]}
                                />
                            </FormField>
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={handleReset}
                                className="group flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all rounded-[2px]"
                            >
                                <RotateCcw className="h-3.5 w-3.5 transition-transform group-hover:-rotate-45" />
                                RESET FORM
                            </button>
                            <button
                                type="submit"
                                className="flex items-center gap-2 px-8 py-2 text-xs font-bold bg-[#0d3c68] text-white hover:bg-[#0a2e50] shadow-md hover:shadow-lg transition-all rounded-[2px] tracking-wide"
                            >
                                <Save className="h-4 w-4" />
                                SAVE USER ROLE
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* TABLE SECTION */}
            <div className="bg-[#0d3c68] text-white rounded-t-[4px] p-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-white/10 no-print">
                <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                        <Shield size={16} />
                        User Role Management
                    </h2>
                    <p className="text-[10px] text-slate-300 mt-0.5">Manage system access roles</p>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search roles..."
                        className="w-full h-8 bg-transparent border border-white/20 rounded-[2px] pl-9 pr-4 text-[11px] focus:outline-none focus:border-white/50 placeholder:text-slate-400"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-b-[4px] shadow-sm border-x border-b border-slate-200 overflow-hidden no-print">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-black text-white">
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider w-16">S.NO.</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">User Role Name</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-center">STATUS</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-center">USER</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-center">UPDATED DATE</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-right">ACTION</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {isLoading ? (
                                <tr>
                                    <td colSpan={6} className="py-12 text-center text-slate-400 text-sm">
                                        Loading roles...
                                    </td>
                                </tr>
                            ) : roles.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-12 text-center text-slate-400 text-sm">
                                        No roles found
                                    </td>
                                </tr>
                            ) : (
                                roles.filter(role => role.roleName.toLowerCase().includes(searchQuery.toLowerCase())).map((role, index) => (
                                    <tr key={role._id} className="hover:bg-slate-50 transition-colors">
                                        <td className="py-4 px-4 text-xs font-semibold text-slate-600">{index + 1}</td>
                                        <td className="py-4 px-4 text-xs font-bold text-[#0d3c68]">{role.roleName}</td>
                                        <td className="py-4 px-4 text-xs text-center">
                                            <div className="relative inline-block">
                                                <select
                                                    value={role.status}
                                                    onChange={(e) => handleStatusChange(role._id, e.target.value)}
                                                    className={cn(
                                                        "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                        role.status === 'Active'
                                                            ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                            : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                                    )}
                                                >
                                                    <option value="Active">Active</option>
                                                    <option value="Inactive">Inactive</option>
                                                </select>
                                                <ChevronDown size={10} className={cn(
                                                    "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                    role.status === 'Active' ? "text-green-700" : "text-red-700"
                                                )} />
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-[11px] font-bold text-slate-600 text-center">{role.user}</td>
                                        <td className="py-4 px-4 text-[11px] font-medium text-slate-500 text-center">{new Date(role.updatedDate).toLocaleDateString()}</td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(role)}
                                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 size={14} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(role._id)}
                                                    className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION */}
                <div className="p-4 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between">
                    <p className="text-[11px] text-slate-500">
                        Showing <span className="font-bold">1-{roles.length}</span> of <span className="font-bold">{roles.length}</span> items
                    </p>
                    <div className="flex items-center gap-2">
                        <button className="p-1 border border-slate-200 rounded hover:bg-white text-slate-400 disabled:opacity-50" disabled>
                            <ChevronLeft size={16} />
                        </button>
                        <button className="p-1 border border-blue-200 rounded bg-white text-blue-600 shadow-sm">
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
