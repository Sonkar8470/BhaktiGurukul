import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/api/index";
import { toast } from "@/hooks/use-toast";

/** Runs one change at a time, then reloads the lesson lists. Returns true when it worked. */
export function useLearningAction() {
  const qc = useQueryClient();
  const [isBusy, setIsBusy] = useState(false);

  const run = async (action: () => Promise<unknown>, done?: string) => {
    if (isBusy) return false;
    setIsBusy(true);
    let ok = true;
    try {
      await action();
      if (done) toast({ title: done });
    } catch (error) {
      ok = false;
      toast({ title: "Not saved", description: (error as ApiError).message, variant: "destructive" });
    }
    // Also after an error: the list on screen may be out of date.
    await qc.invalidateQueries({ queryKey: ["admin", "learning"] });
    setIsBusy(false);
    return ok;
  };

  return { run, isBusy };
}
