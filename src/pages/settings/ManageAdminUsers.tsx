import { useState, useEffect } from 'react';
import {
    Shield,
    UserPlus,
    Save,
    ShieldCheck,
    User,
    Lock,
    CheckCircle2,
    XCircle,
    Edit2,
    Trash2,
    Search,
    PlusCircle,
    ChevronLeft,
    ChevronRight,
    ChevronDown
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/common/DataTable';
import {
    FormField,
    FormInput,
    FormSelect
} from '@/components/common/FormComponents';
import { showSuccessAlert, showDeleteConfirmation, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { userApi, roleApi } from '@/lib/api';

interface AdminUser {
    _id: string; // MongoDB ID
    id?: string;
    username: string;
    mobile?: string;
    email?: string;
    role: string;
    status: 'active' | 'inactive';
    createdAt: string;
    lastLogin: string;
}

export function ManageAdminUsers() {
    const [users, setUsers] = useState<AdminUser[]>([]);
    const [availableRoles, setAvailableRoles] = useState<{ value: string, label: string }[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [formData, setFormData] = useState({
        id: '',
        username: '',
        password: '',
        mobile: '',
        email: '',
        role: 'Admin'
    });

    const [isEditing, setIsEditing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchUsers();
        fetchRoles();
    }, []);

    const fetchRoles = async () => {
        try {
            const data = await roleApi.getRoles();

            // System default roles
            const systemRoles = [
                { value: 'Super Admin', label: 'Super Admin' },
                { value: 'Admin', label: 'Admin' },
                { value: 'HR Manager', label: 'HR Manager' }
            ];

            // Filter out any custom roles that duplicate system roles to avoid confusion
            const customRoles = data
                .filter((r: any) => !systemRoles.some(s => s.value === r.roleName))
                .map((r: any) => ({
                    value: r.roleName,
                    label: r.roleName
                }));

            setAvailableRoles([...systemRoles, ...customRoles]);
        } catch (error) {
            console.error('Failed to fetch roles:', error);
            // Fallback to defaults if API fails
            setAvailableRoles([
                { value: 'Super Admin', label: 'Super Admin' },
                { value: 'Admin', label: 'Admin' },
                { value: 'HR Manager', label: 'HR Manager' }
            ]);
        }
    };

    const fetchUsers = async () => {
        try {
            setIsLoading(true);
            const data = await userApi.getUsers();
            setUsers(data);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to fetch users');
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusChange = async (id: string, newStatus: string) => {
        try {
            await userApi.updateStatus(id, newStatus);
            setUsers(prev => prev.map(u => u._id === id ? { ...u, status: newStatus as 'active' | 'inactive' } : u));
            showSuccessAlert('Status Updated', `User status changed to ${newStatus}.`);
        } catch (error: any) {
            showErrorAlert('Error', error.message);
        }
    };

    const handleEdit = (user: AdminUser) => {
        setIsEditing(true);
        setFormData({
            id: user._id,
            username: user.username,
            password: '',
            mobile: user.mobile || '',
            email: user.email || '',
            role: user.role
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (user: AdminUser) => {
        const confirmed = await showDeleteConfirmation('this admin user');
        if (confirmed.isConfirmed) {
            try {
                await userApi.deleteUser(user._id);
                showSuccessAlert('Deleted!', 'User has been removed.');
                fetchUsers();
            } catch (error: any) {
                showErrorAlert('Error', error.message);
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await userApi.updateUser(formData.id, {
                    username: formData.username,
                    role: formData.role,
                    mobile: formData.mobile,
                    email: formData.email,
                    password: formData.password || undefined
                });
                showSuccessAlert('Updated!', 'User information has been updated.');
                fetchUsers();
            } else {
                await userApi.addUser({
                    username: formData.username,
                    password: formData.password,
                    mobile: formData.mobile,
                    email: formData.email,
                    role: formData.role
                });
                showSuccessAlert('Success', 'New user created.');
                fetchUsers();
            }
            setFormData({ id: '', username: '', password: '', mobile: '', email: '', role: 'Admin' });
            setIsEditing(false);
        } catch (error: any) {
            showErrorAlert('Error', error.message);
        }
    };

    return (
        <div className="page-container bg-slate-50/30 min-h-screen pb-10">
            <PageHeader title="MANAGE USERS" />

            {/* CREATE FORM CARD */}
            <div className="bg-white rounded-[4px] shadow-sm border border-slate-200 mb-6 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                    <div className="bg-green-100 p-1.5 rounded-full">
                        <UserPlus size={16} className="text-green-600" />
                    </div>
                    <h2 className="text-[13px] font-bold text-[#0d3c68] uppercase tracking-tight">
                        {isEditing ? 'Edit Existing Admin' : 'Create New Admin'}
                    </h2>
                </div>

                <form onSubmit={handleSubmit} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-end">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-black uppercase tracking-wider block">
                                Username <span className="text-red-500">*</span>
                            </label>
                            <FormInput
                                placeholder="Enter username"
                                className="h-9 border-[#cbd5e1] focus:border-[#0d3c68]"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-black uppercase tracking-wider block">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <FormInput
                                type="password"
                                placeholder="Enter password"
                                className="h-9 border-[#cbd5e1] focus:border-[#0d3c68]"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required={!isEditing}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-black uppercase tracking-wider block">
                                Mobile Number
                            </label>
                            <FormInput
                                placeholder="Enter mobile"
                                className="h-9 border-[#cbd5e1] focus:border-[#0d3c68]"
                                value={formData.mobile}
                                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-black uppercase tracking-wider block">
                                Email ID
                            </label>
                            <FormInput
                                placeholder="Enter email"
                                className="h-9 border-[#cbd5e1] focus:border-[#0d3c68]"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-black uppercase tracking-wider block">
                                Role <span className="text-red-500">*</span>
                            </label>
                            <FormSelect
                                className="h-9 border-[#cbd5e1] focus:border-[#0d3c68]"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                options={availableRoles.length > 0 ? availableRoles : [
                                    { value: 'Admin', label: 'Admin' },
                                    { value: 'Super Admin', label: 'Super Admin' },
                                    { value: 'HR Manager', label: 'HR Manager' },
                                    { value: 'Employee', label: 'Employee' },
                                    { value: 'Recruiter', label: 'Recruiter' }
                                ]}
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between">
                        <div className="text-[10px] text-slate-500 italic">
                            * Fields marked with asterisk are mandatory
                        </div>
                        <div className="flex items-center gap-3">
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsEditing(false);
                                        setFormData({ id: '', username: '', password: '', mobile: '', email: '', role: 'Admin' });
                                    }}
                                    className="px-4 py-2 text-[11px] font-bold text-red-500 hover:bg-red-50 rounded transition-colors uppercase tracking-tight"
                                >
                                    Cancel
                                </button>
                            )}
                            <button
                                type="submit"
                                className={cn(
                                    "h-9 px-8 text-white text-[11px] font-bold rounded-[2px] shadow-sm transition-all flex items-center gap-2 uppercase tracking-wider",
                                    isEditing ? "bg-blue-600 hover:bg-blue-700" : "bg-green-600 hover:bg-green-700"
                                )}
                            >
                                <PlusCircle size={14} />
                                {isEditing ? 'Update Admin' : 'Create Admin'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* ADMIN LIST CARD */}
            <div className="bg-[#0d3c68] text-white rounded-t-[4px] p-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-white/10">
                <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider">Admin List</h2>
                    <p className="text-[10px] text-slate-300 mt-0.5">Showing {users.filter(u => u.username.toLowerCase().includes(searchQuery.toLowerCase())).length} of {users.length} admins</p>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search admins..."
                        className="w-full h-8 bg-transparent border border-white/20 rounded-[2px] pl-9 pr-4 text-[11px] focus:outline-none focus:border-white/50 placeholder:text-slate-400"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="bg-white rounded-b-[4px] shadow-sm border-x border-b border-slate-200 overflow-hidden">
                <DataTable
                    columns={[
                        {
                            key: 'sno',
                            label: 'S.No',
                            width: '60px',
                            align: 'center',
                            render: (_: any, __: any, index: number) => (
                                <span className="text-slate-500 font-medium">{index + 1}</span>
                            )
                        },
                        {
                            key: 'username',
                            label: 'Username',
                            render: (val: any) => <span className="font-bold text-[#0d3c68]">{val}</span>
                        },
                        {
                            key: 'role',
                            label: 'Role',
                            render: (val: any) => (
                                <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-[4px] border border-red-200 uppercase tracking-wider whitespace-nowrap">
                                    {val}
                                </span>
                            )
                        },
                        { key: 'mobile', label: 'Mobile' },
                        { key: 'email', label: 'Email' },
                        {
                            key: 'status',
                            label: 'Status',
                            width: '120px',
                            align: 'center',
                            render: (val: any, row: any) => (
                                <div className="relative inline-block">
                                    <select
                                        className={cn(
                                            "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                            val === 'active'
                                                ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                        )}
                                        value={val}
                                        onChange={(e) => handleStatusChange(row._id, e.target.value)}
                                    >
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                    <ChevronDown size={10} className={cn(
                                        "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                        val === 'active' ? "text-green-700" : "text-red-700"
                                    )} />
                                </div>
                            )
                        },
                        {
                            key: 'createdAt',
                            label: 'Created At',
                            render: (val: any) => new Date(val).toLocaleDateString()
                        },
                        {
                            key: 'lastLogin',
                            label: 'Last Login',
                            render: (val: any) => val ? new Date(val).toLocaleString() : '-'
                        }
                    ]}
                    data={users.filter(u => u.username.toLowerCase().includes(searchQuery.toLowerCase())).map(u => ({ ...u, id: u._id }))}
                    loading={isLoading}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

                <style>{`
                  .data-table td {
                    white-space: nowrap !important;
                    font-size: 11px !important;
                    padding: 10px 16px !important;
                    vertical-align: middle !important;
                    color: #475569 !important;
                  }
                  .data-table th {
                    white-space: nowrap !important;
                    font-size: 11px !important;
                    font-weight: 700 !important;
                    text-transform: uppercase !important;
                    background-color: #000000 !important;
                    color: white !important;
                    padding: 12px 16px !important;
                  }
                  .data-table tr:hover {
                    background-color: #f8fafc !important;
                  }
                `}</style>
            </div>
        </div>
    );
}
