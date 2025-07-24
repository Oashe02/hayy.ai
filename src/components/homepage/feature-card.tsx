// import { cn } from "@/lib/utils"
// import type { LucideIcon } from "lucide-react"
// import { Card, CardContent } from "@/components/ui/card"

// interface FeatureCardProps {
//   icon: LucideIcon
//   title: string
//   className?: string
// }

// export default function FeatureCard({ icon: Icon, title, className }: FeatureCardProps) {
//   return (
//     <Card className={cn("flex flex-col items-center justify-center p-6 text-center shadow-xl h-[240px]", className)}>
//       <CardContent className="flex flex-col items-center justify-center p-0">
//         <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
//           <Icon className="h-6 w-6" />
//         </div>
//         <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
//         <div className="mt-2 h-0.5 w-16 bg-blue-600" />
//       </CardContent>
//     </Card>
//   )
// }



import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  className?: string
}

export default function FeatureCard({ icon: Icon, title, className }: FeatureCardProps) {
  return (
    <Card className={cn("flex flex-col items-center justify-center p-6 text-center shadow-xl h-[240px]", className)}>
      <CardContent className="flex flex-col items-center justify-center p-0">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-600">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>
        <div className="mt-2 h-0.5 w-16 bg-blue-600" />
      </CardContent>
    </Card>
  )
}