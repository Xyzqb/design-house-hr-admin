import { Users, UserCheck, UserX, Clock, Briefcase, TrendingUp, Calendar } from 'lucide-react';
import { StatCard } from '@/components/common/StatCard';
import { PageHeader } from '@/components/common/PageHeader';
import { DashboardStats } from '@/types';

// Mock data - in real app, this would come from API
const mockStats: DashboardStats = {
  totalEmployees: 248,
  totalCandidates: 156,
  hiringInProgress: 42,
  selectedCandidates: 89,
  rejectedCandidates: 25,
};

// Mock activity logs
const mockActivityLogs = [
  { id: 1, user: 'Admin User', avatar: 'AU', action: 'Approved Offer Letter', module: 'Hiring', status: 'success', time: '10:45 AM', ip: '192.168.1.1' },
  { id: 2, user: 'HR Manager', avatar: 'HM', action: 'Updated CTC Breakup', module: 'Payroll', status: 'success', time: '10:30 AM', ip: '192.168.1.5' },
  { id: 3, user: 'Admin User', avatar: 'AU', action: 'Deleted Draft Application', module: 'Hiring', status: 'warning', time: '09:15 AM', ip: '192.168.1.1' },
  { id: 4, user: 'System', avatar: 'S', action: 'Monthly Backup Completed', module: 'System', status: 'success', time: '01:00 AM', ip: 'Local' },
  { id: 5, user: 'Finance Lead', avatar: 'FL', action: 'Verified Salary Ledger', module: 'Accounts', status: 'success', time: 'Yesterday', ip: '192.168.1.12' },
];

export function DashboardPage() {
  return (
    <div className="page-container">
      <PageHeader title="DASHBOARD OVERVIEW" />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatCard
          title="Total Employees"
          value={mockStats.totalEmployees}
          icon={Users}
          variant="primary"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Total Candidates"
          value={mockStats.totalCandidates}
          icon={Briefcase}
          variant="info"
        />
        <StatCard
          title="Hiring In Progress"
          value={mockStats.hiringInProgress}
          icon={Clock}
          variant="warning"
        />
        <StatCard
          title="Selected"
          value={mockStats.selectedCandidates}
          icon={UserCheck}
          variant="success"
        />
        <StatCard
          title="Rejected"
          value={mockStats.rejectedCandidates}
          icon={UserX}
          variant="default"
        />
      </div>


           {/* Activity Logs Table */}
      <div className="section-card mt-6">
        <div className="section-header">
          <h2 className="section-title flex items-center gap-2">
            <Clock className="w-4 h-4 text-primary" />
            Activity Logs
          </h2>
          <button className="text-xs text-primary hover:underline">Download Report</button>
        </div>
        <div className="section-body p-0 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-5 py-3 text-xs font-bold text-[#0d3c68] uppercase tracking-wider border-b border-border">User</th>
                <th className="px-5 py-3 text-xs font-bold text-[#0d3c68] uppercase tracking-wider border-b border-border">Action</th>
                <th className="px-5 py-3 text-xs font-bold text-[#0d3c68] uppercase tracking-wider border-b border-border">Module</th>
                <th className="px-5 py-3 text-xs font-bold text-[#0d3c68] uppercase tracking-wider border-b border-border">Time</th>
                <th className="px-5 py-3 text-xs font-bold text-[#0d3c68] uppercase tracking-wider border-b border-border">IP Address</th>
                <th className="px-5 py-3 text-xs font-bold text-[#0d3c68] uppercase tracking-wider border-b border-border">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {mockActivityLogs.map((log) => (
                <tr key={log.id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-5 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary border border-primary/20">
                        {log.avatar}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-600">{log.action}</td>
                  <td className="px-5 py-3">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-600 uppercase">
                      {log.module}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-sm text-slate-500">{log.time}</td>
                  <td className="px-5 py-3 text-sm font-mono text-slate-400">{log.ip}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase ${log.status === 'success' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                      }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Recent Hiring Activity */}
        <div className="section-card">
          <div className="section-header">
            <h2 className="section-title">Recent Hiring Activity</h2>
            <button className="text-xs text-primary hover:underline">View All</button>
          </div>
          <div className="section-body p-0">
            <div className="divide-y divide-border">
              {[
                { name: 'John Smith', action: 'Application submitted', time: '2 hours ago', status: 'pending' },
                { name: 'Sarah Johnson', action: 'Interview completed', time: '4 hours ago', status: 'in-progress' },
                { name: 'Michael Brown', action: 'Offer letter sent', time: '1 day ago', status: 'completed' },
                { name: 'Emily Davis', action: 'Background check started', time: '2 days ago', status: 'in-progress' },
                { name: 'Robert Wilson', action: 'Documents verified', time: '3 days ago', status: 'completed' },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between px-5 py-3 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 bg-muted flex items-center justify-center text-sm font-medium text-muted-foreground"
                      style={{ borderRadius: 'var(--radius)' }}
                    >
                      {activity.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{activity.name}</p>
                      <p className="text-xs text-muted-foreground">{activity.action}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`badge-${activity.status}`}>
                      {activity.status === 'in-progress' ? 'In Progress' : activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                    </span>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hiring Pipeline */}
        <div className="section-card">
          <div className="section-header">
            <h2 className="section-title">Hiring Pipeline</h2>
            <div className="flex items-center gap-1 text-xs text-success">
              <TrendingUp className="h-3 w-3" />
              <span>18% conversion</span>
            </div>
          </div>
          <div className="section-body space-y-4">
            {[
              { stage: 'Application', count: 45, percentage: 100, color: 'bg-info' },
              { stage: 'Interview', count: 32, percentage: 71, color: 'bg-primary' },
              { stage: 'Selection', count: 18, percentage: 40, color: 'bg-warning' },
              { stage: 'Offer', count: 12, percentage: 27, color: 'bg-info' },
              { stage: 'Joined', count: 8, percentage: 18, color: 'bg-success' },
            ].map((stage, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-medium text-foreground">{stage.stage}</span>
                  <span className="text-sm font-semibold text-foreground">{stage.count}</span>
                </div>
                <div className="h-2 bg-muted overflow-hidden" style={{ borderRadius: 'var(--radius)' }}>
                  <div
                    className={`h-full ${stage.color} transition-all duration-500`}
                    style={{ width: `${stage.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

 

      {/* Department Distribution */}
      <div className="section-card mt-6">
        <div className="section-header">
          <h2 className="section-title">Department-wise Employee Distribution</h2>
        </div>
        <div className="section-body">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { dept: 'Engineering', count: 86, icon: '💻' },
              { dept: 'Sales', count: 42, icon: '📈' },
              { dept: 'Marketing', count: 28, icon: '📣' },
              { dept: 'HR', count: 15, icon: '👥' },
              { dept: 'Finance', count: 22, icon: '💰' },
              { dept: 'Operations', count: 55, icon: '⚙️' },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-4 bg-muted/50 border border-border hover:border-primary/30 hover:bg-accent/50 transition-all cursor-pointer"
                style={{ borderRadius: 'var(--radius)' }}
              >
                <div className="text-2xl mb-2">{item.icon}</div>
                <p className="text-2xl font-bold text-foreground">{item.count}</p>
                <p className="text-xs text-muted-foreground mt-1">{item.dept}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
