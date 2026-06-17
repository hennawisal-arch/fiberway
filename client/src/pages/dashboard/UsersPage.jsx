import React, { useEffect, useState } from 'react';
import DashboardTopbar from '../../components/dashboard/shared/DashboardTopbar.jsx';
import DataTable from '../../components/dashboard/shared/DataTable.jsx';
import Badge from '../../components/common/Badge.jsx';
import { usersApi } from '../../api/index.js';
import '../../components/dashboard/DashboardLayout.css';

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    usersApi
      .list()
      .then((res) => setUsers(res.data))
      .catch(() => setUsers([]))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role', render: (u) => <Badge tone={u.role === 'admin' ? 'success' : u.role === 'agent' ? 'sage' : 'info'}>{u.role}</Badge> },
    { key: 'company', label: 'Company', render: (u) => u.company || '—' },
    { key: 'country', label: 'Country', render: (u) => u.country || '—' },
    { key: 'isActive', label: 'Status', render: (u) => <Badge tone={u.isActive ? 'success' : 'danger'}>{u.isActive ? 'Active' : 'Inactive'}</Badge> },
  ];

  return (
    <>
      <DashboardTopbar title="Team & Buyers" />
      <div className="dash-layout__body">
        <DataTable columns={columns} rows={users} loading={loading} emptyMessage="No users yet — run the seed script." />
      </div>
    </>
  );
}
