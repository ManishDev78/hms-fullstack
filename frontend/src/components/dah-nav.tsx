import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";
import { useSidebar } from "./ui/sidebar";

export default function DashNav({ currentTab }: { currentTab: string }) {
  const { open, setOpenMobile } = useSidebar()

  return (
    <div className="border-b border-border bg-card px-4 md:px-8 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setOpenMobile(open)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          {currentTab !== "Dashboard" && (
            <div className="flex items-center gap-2">
              <Link href="/" className="text-sm font-medium text-primary hover:underline">
                Dashboard
              </Link>
              <span className="text-sm text-muted-foreground">/</span>
              <span className="text-sm text-muted-foreground">{currentTab}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
