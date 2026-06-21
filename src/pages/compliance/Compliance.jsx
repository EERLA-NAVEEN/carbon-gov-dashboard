import { useState } from 'react'
import PageHeader from '../../components/ui/PageHeader'
import RegistrationApproval from './RegistrationApproval'
import ViolationTracker from './ViolationTracker'
import DeadlineList from './DeadlineList'
import NoticeModal from './NoticeModal'

export default function Compliance() {
  const [noticeFor, setNoticeFor] = useState(null)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Compliance & Violations"
        subtitle="Manage registrations, penalties, and compliance deadlines"
      />

      <RegistrationApproval />

      <ViolationTracker onIssueNotice={setNoticeFor} />

      <DeadlineList />

      {noticeFor && (
        <NoticeModal penalty={noticeFor} onClose={() => setNoticeFor(null)} />
      )}
    </div>
  )
}