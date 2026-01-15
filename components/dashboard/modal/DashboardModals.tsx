'use client'
import AuthRequiredModal from '@/components/dashboard/modal/AuthRequiredModal'
import CreateTaskModal from '@/components/createTask/CreateTaskModal'
import DeleteTaskModal from '@/components/dashboard/modal/DeleteTaskModal'

export const DashboardModals = ({ state, actions }: any) => (
  <>
    <AuthRequiredModal
      isOpen={state.isAuthModalOpen}
      onClose={() => actions.setIsAuthModalOpen(false)}
    />
    <CreateTaskModal
      isOpen={state.isCreateModalOpen}
      onClose={() => actions.setIsCreateModalOpen(false)}
      isEdit={state.isEditingTask}
    />
    <DeleteTaskModal
      isOpen={state.deleteModal.isOpen}
      taskTitle={state.deleteModal.taskTitle}
      onClose={() =>
        actions.setDeleteModal({ ...state.deleteModal, isOpen: false })
      }
      onConfirm={() => console.log('Deleted')}
    />
  </>
)
