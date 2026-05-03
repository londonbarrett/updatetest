import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/dialog"

export const ResultsDialog = ({ children }: { children: React.ReactNode }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Results</DialogTitle>
          <DialogDescription>
            This is the results of the game.
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}