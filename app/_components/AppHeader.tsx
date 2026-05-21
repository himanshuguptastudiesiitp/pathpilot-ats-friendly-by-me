import { SidebarTrigger } from '@/components/ui/sidebar'
import { ThemeToggle } from './ThemeToggle'
import { UserButton } from '@clerk/nextjs'

function AppHeader() {
    return (
        <div className="flex items-center justify-between p-4 border-b bg-background">
            <div className="flex items-center gap-4">
                <SidebarTrigger />
                <span className="font-medium text-sm">Menu</span>
            </div>
            <div className="flex items-center gap-2">
                <ThemeToggle />
                <UserButton />
            </div>
        </div>
    )
}

export default AppHeader