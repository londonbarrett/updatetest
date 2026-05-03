"use client"

import { buttonVariants } from "@common/ui/button"
import { Icon } from "@iconify/react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { memo } from "react"

const TermsModal = memo(() => {
  const router = useRouter()

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      router.back()
    }
  }

  return (
    <Dialog
      open
      onOpenChange={handleOpenChange}
    >
      <DialogContent className="sm:max-w-[800px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Icon
              icon="mdi:file-document-outline"
              className="h-5 w-5"
            />
            Terms and Conditions
          </DialogTitle>
          <DialogDescription>
            Please read these terms carefully before using Games of Trades
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">
              Acceptance of Terms
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              By accessing and using Games of Trades, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">
              Use License
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Permission is granted to temporarily use Games of Trades for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
            </p>
            <ul className="text-sm text-muted-foreground space-y-2 ml-6">
              <li className="flex items-start gap-2">
                <Icon icon="mdi:close-circle" className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                Modify or copy the materials
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="mdi:close-circle" className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                Use the materials for any commercial purpose or for any public display
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="mdi:close-circle" className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                Attempt to reverse engineer any software contained on the platform
              </li>
              <li className="flex items-start gap-2">
                <Icon icon="mdi:close-circle" className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                Remove any copyright or other proprietary notations from the materials
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">
              Disclaimer
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Games of Trades is a simulation platform for educational purposes only. The materials and information provided are for training and learning purposes. This platform does not provide financial advice, and any trading decisions made in real markets are at your own risk. Past performance in simulations does not guarantee future results in actual trading.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">
              Limitations
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              In no event shall Games of Trades or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the platform, even if Games of Trades or a Games of Trades authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">
              Privacy Policy
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your privacy is important to us. We collect and use your information in accordance with our Privacy Policy. By using our platform, you consent to the collection and use of information in accordance with this policy.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">
              Revisions and Errata
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The materials appearing on Games of Trades could include technical, typographical, or photographic errors. Games of Trades does not warrant that any of the materials on its platform are accurate, complete, or current. Games of Trades may make changes to the materials contained on its platform at any time without notice.
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-slate-600">
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-1">
                <Icon icon="mdi:calendar" className="h-4 w-4" />
                Last updated: {new Date().toLocaleDateString()}
              </span>
            </div>
            <div className="text-sm text-slate-400">
              <Link
                className={buttonVariants({
                  variant: "link",
                  size: "default",
                  className: "px-1!",
                })}
                href="/about"
              >
                About Us
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
})

TermsModal.displayName = "components.terms-modal"

export default TermsModal

