interface HeaderProps {
  campaignName?: string
}

export function Header({ campaignName }: HeaderProps) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
      <div>
        {campaignName ? (
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{campaignName}</h1>
            <p className="text-sm text-gray-500">Campaign Management</p>
          </div>
        ) : (
          <h1 className="text-2xl font-bold text-gray-900">Lead Campaign Manager</h1>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
          <span className="text-white font-bold text-sm">U</span>
        </div>
      </div>
    </header>
  )
}
