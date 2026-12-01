"use client"

import { useRealtimeRun } from "@trigger.dev/react-hooks"
import { PlayIcon } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { runWorkflowAction } from "@/features/workflows/actions"
import type { helloWorld } from "@/trigger/example"

type RightSidebarProps = {
  workflowId: string
}

type RunHandle = {
  runId: string
  publicAccessToken: string
}

export function RightSidebar({ workflowId }: RightSidebarProps) {
  const [handle, setHandle] = useState<RunHandle | null>(null)
  const [isPending, setIsPending] = useState(false)

  const { run, error } = useRealtimeRun<typeof helloWorld>(handle?.runId, {
    accessToken: handle?.publicAccessToken,
    enabled: !!handle,
    skipColumns: ["payload"],
  })

  async function onRun() {
    setIsPending(true)
    try {
      const result = await runWorkflowAction(workflowId)
      setHandle(result)
    } finally {
      setIsPending(false)
    }
  }

  return (
    <div className="flex size-full flex-col items-center justify-center gap-2 p-4">
      <Button onClick={onRun} disabled={isPending}>
        <PlayIcon />
        Run
      </Button>
      {handle ? (
        error ? (
          <p className="text-sm text-destructive">Error: {error.message}</p>
        ) : run ? (
          <div className="text-center text-sm text-muted-foreground">
            <p>{run.status}</p>
            {run.output ? <p>{run.output.message}</p> : null}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Queued</p>
        )
      ) : null}
    </div>
  )
}
