export default function KanbanPage() {
  return (
    <div className="h-full p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">投递看板</h1>
        <p className="text-muted-foreground mt-2">
          可视化管理你的求职进度
        </p>
      </div>

      {/* 看板内容将在这里实现 */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        <div className="flex-shrink-0 w-80">
          <div className="bg-zinc-100 rounded-lg p-4">
            <h3 className="font-semibold mb-4">待投递</h3>
            <p className="text-sm text-muted-foreground">看板功能开发中...</p>
          </div>
        </div>

        <div className="flex-shrink-0 w-80">
          <div className="bg-zinc-100 rounded-lg p-4">
            <h3 className="font-semibold mb-4">已投递</h3>
          </div>
        </div>

        <div className="flex-shrink-0 w-80">
          <div className="bg-zinc-100 rounded-lg p-4">
            <h3 className="font-semibold mb-4">面试中</h3>
          </div>
        </div>
      </div>
    </div>
  )
}
