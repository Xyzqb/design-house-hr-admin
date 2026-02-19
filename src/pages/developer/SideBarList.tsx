import { useState, useEffect } from 'react';
import {
    Settings2,
    PlusCircle,
    Save,
    RotateCcw,
    Search,
    Edit2,
    Trash2,
    ChevronLeft,
    ChevronRight,
    ChevronDown,
    LayoutList
} from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { FormField, FormInput, FormSelect, FormRadioGroup } from '@/components/common/FormComponents';
import { showSuccessAlert, showDeleteConfirmation, showErrorAlert } from '@/utils/alerts';
import { cn } from '@/lib/utils';
import { sidebarApi } from '@/lib/api';
import { useAuthStore } from '@/stores/authStore';

interface SidebarItem {
    _id: string; // Changed from id to _id for MongoDB
    label: string;
    type: 'heading' | 'item' | 'dropdown';
    path: string;
    icon: string;
    parentId: string | null;
    order: number;
    status: 'active' | 'inactive';
    updatedAt: string;
    updatedBy: string;
}

export function SideBarList() {
    const [items, setItems] = useState<SidebarItem[]>([]);
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        id: '',
        label: '',
        type: 'item' as 'heading' | 'item' | 'dropdown',
        icon: '',
        parentId: 'None',
        path: '',
        order: '',
        status: 'active' as 'active' | 'inactive'
    });

    const [isEditing, setIsEditing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchItems = async () => {
        try {
            const data = await sidebarApi.getAll();
            setItems(data);
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Failed to fetch sidebar items');
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const payload = {
                label: formData.label,
                type: formData.type,
                icon: formData.icon,
                parentId: formData.parentId === 'None' ? null : formData.parentId,
                path: formData.path,
                order: Number(formData.order),
                status: formData.status,
                updatedBy: user?.username || 'Admin'
            };

            if (isEditing) {
                await sidebarApi.update(formData.id, payload);
                showSuccessAlert('Updated', 'Sidebar item updated successfully.');
            } else {
                await sidebarApi.create(payload);
                showSuccessAlert('Success', 'New sidebar item added.');
            }
            fetchItems();
            handleReset();
        } catch (error: any) {
            showErrorAlert('Error', error.message || 'Operation failed');
        }
    };

    const handleReset = () => {
        setFormData({
            id: '',
            label: '',
            type: 'item',
            icon: '',
            parentId: 'None',
            path: '',
            order: '',
            status: 'active'
        });
        setIsEditing(false);
    };

    const handleEdit = (item: SidebarItem) => {
        setIsEditing(true);
        setFormData({
            id: item._id,
            label: item.label,
            type: item.type,
            icon: item.icon || '',
            parentId: item.parentId || 'None',
            path: item.path || '',
            order: item.order.toString(),
            status: item.status
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: string) => {
        const confirmed = await showDeleteConfirmation('this sidebar item');
        if (confirmed) {
            try {
                await sidebarApi.delete(id);
                showSuccessAlert('Deleted', 'Item removed from sidebar list.');
                fetchItems();
            } catch (error: any) {
                showErrorAlert('Delete Failed', error.message || 'Could not delete item');
            }
        }
    };

    const handleStatusChange = async (id: string, newStatus: 'active' | 'inactive') => {
        try {
            const item = items.find(i => i._id === id);
            if (item) {
                await sidebarApi.update(id, { ...item, status: newStatus });
                showSuccessAlert('Status Updated', `Item set to ${newStatus}.`);
                fetchItems();
            }
        } catch (error: any) {
            showErrorAlert('Update Failed', error.message || 'Could not update status');
        }
    };

    return (
        <div className="page-container bg-slate-50/50 min-h-screen pb-10">
            <PageHeader title="SIDE BAR LIST" />

            {/* FORM SECTION (Box Style like Step 2) */}
            <div className="section-card shadow-sm border-slate-200 overflow-hidden mb-8">
                <div className="bg-white px-5 py-3 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="text-[13px] font-bold text-[#0d3c68] flex items-center gap-2 uppercase tracking-tight">
                        <PlusCircle className="h-4 w-4 text-[#0d3c68]" />
                        {isEditing ? 'Edit Sidebar Item' : 'Add New Sidebar Item'}
                    </h2>
                </div>

                <div className="p-5">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                            <FormField label="Label *" required>
                                <FormInput
                                    placeholder="Enter label"
                                    value={formData.label}
                                    onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                                    required
                                />
                            </FormField>
                            <FormField label="Type *">
                                <FormSelect
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                                    options={[
                                        { value: 'item', label: 'Single Item' },
                                        { value: 'heading', label: 'Section Heading' },
                                        { value: 'dropdown', label: 'Dropdown Menu' }
                                    ]}
                                />
                            </FormField>
                            <FormField label="Icon">
                                <FormInput
                                    placeholder="e.g. LayoutDashboard"
                                    value={formData.icon}
                                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                                />
                            </FormField>
                            <FormField label="Parent Item">
                                <FormSelect
                                    value={formData.parentId}
                                    onChange={(e) => setFormData({ ...formData, parentId: e.target.value })}
                                    options={[
                                        { value: 'None', label: 'None (Root)' },
                                        ...items
                                            .filter(i => i.type === 'dropdown' && (!isEditing || i._id !== formData.id))
                                            .sort((a, b) => a.label.localeCompare(b.label))
                                            .map(i => ({
                                                value: i._id,
                                                label: `${i.label} (${items.find(parent => parent._id === i.parentId)?.label || 'Root'})`
                                            }))
                                    ]}
                                />
                            </FormField>
                            <FormField label="Path (URL)">
                                <FormInput
                                    placeholder="/path/to/page"
                                    value={formData.path}
                                    onChange={(e) => setFormData({ ...formData, path: e.target.value })}
                                />
                            </FormField>
                            <FormField label="Menu Order *">
                                <FormInput
                                    type="number"
                                    placeholder="Order number"
                                    value={formData.order}
                                    onChange={(e) => setFormData({ ...formData, order: e.target.value })}
                                    required
                                />
                            </FormField>
                            <FormField label="Status *">
                                <FormSelect
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value as 'active' | 'inactive' })}
                                    options={[
                                        { value: 'active', label: 'Active' },
                                        { value: 'inactive', label: 'Inactive' }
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
                                SAVE SIDEBAR ITEM
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* TABLE SECTION (CRM Table Style like Manage Users) */}
            <div className="bg-[#0d3c68] text-white rounded-t-[4px] p-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-white/10 no-print">
                <div>
                    <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                        <LayoutList size={16} />
                        Sidebar Menu List
                    </h2>
                    <p className="text-[10px] text-slate-300 mt-0.5">Manage your navigation items</p>
                </div>
                <div className="relative w-full sm:w-64">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search menu..."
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
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider w-16">S.No</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">Label</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">Type</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">Parent</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">Order</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">Status</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">Update Date</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider">User</th>
                                <th className="py-3 px-4 text-[10px] font-bold uppercase tracking-wider text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {items.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="py-12 text-center text-slate-400 text-sm">
                                        No data found
                                    </td>
                                </tr>
                            ) : (
                                items.filter(item => item.label.toLowerCase().includes(searchQuery.toLowerCase())).map((item, index) => (
                                    <tr key={item._id} className="hover:bg-slate-50 transition-colors">
                                        <td className="py-4 px-4 text-xs font-semibold text-slate-600">{index + 1}</td>
                                        <td className="py-4 px-4 text-xs font-bold text-[#0d3c68]">{item.label}</td>
                                        <td className="py-4 px-4 text-[10px] uppercase font-bold text-slate-500">{item.type}</td>
                                        <td className="py-4 px-4 text-[11px] font-medium text-slate-500">
                                            {items.find(i => i._id === item.parentId)?.label || 'None'}
                                        </td>
                                        <td className="py-4 px-4 text-xs font-bold text-slate-600">{item.order}</td>
                                        <td className="py-4 px-4 text-xs">
                                            <div className="relative inline-block">
                                                <select
                                                    value={item.status}
                                                    onChange={(e) => handleStatusChange(item._id, e.target.value as 'active' | 'inactive')}
                                                    className={cn(
                                                        "appearance-none cursor-pointer pl-2 pr-7 py-1 rounded-[2px] text-[10px] font-bold uppercase tracking-wider transition-all border outline-none",
                                                        item.status === 'active'
                                                            ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                                                            : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100"
                                                    )}
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                </select>
                                                <ChevronDown size={10} className={cn(
                                                    "absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none",
                                                    item.status === 'active' ? "text-green-700" : "text-red-700"
                                                )} />
                                            </div>
                                        </td>
                                        <td className="py-4 px-4 text-[11px] font-medium text-slate-500">{new Date(item.updatedAt).toLocaleDateString()}</td>
                                        <td className="py-4 px-4 text-[11px] font-bold text-slate-600">{item.updatedBy}</td>
                                        <td className="py-4 px-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 size={14} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item._id)}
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
                        Showing <span className="font-bold">1-{items.length}</span> of <span className="font-bold">{items.length}</span> items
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
