import ManagementDashboard from '../ManagementDashboard/ManagementDashboard'

export default function AdminDashboard({ onRoleChange }) {
  return <ManagementDashboard role="admin" onRoleChange={onRoleChange} />
}
