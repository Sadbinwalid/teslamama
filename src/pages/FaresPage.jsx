import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'

const popularRoutes = [
  { from: 'Mirpur 10',       to: 'Farmgate',       avg: 30, min: 25, max: 35, count: 47  },
  { from: 'Dhanmondi 27',    to: 'Shahbag',        avg: 20, min: 15, max: 25, count: 31  },
  { from: 'Gulshan 2',       to: 'Banani',         avg: 15, min: 12, max: 20, count: 58  },
  { from: 'Mohammadpur',     to: 'Azimpur',        avg: 25, min: 20, max: 30, count: 22  },
  { from: 'Uttara Sector 7', to: 'Abdullahpur',    avg: 18, min: 15, max: 22, count: 14  },
  { from: 'Rayer Bazar',     to: 'Dhanmondi 32',   avg: 22, min: 18, max: 28, count: 19  },
]

function RouteCard({ route }) {
  return (
    <Card className="p-4 flex items-center gap-4">
      <div className="flex flex-col items-center gap-1 shrink-0">
        <span className="w-2.5 h-2.5 rounded-full bg-primary-500" />
        <span className="w-px h-5 bg-gray-200" />
        <span className="w-2.5 h-2.5 rounded-full border-2 border-primary-500" />
      </div>
      <div className="flex-1 flex flex-col gap-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 truncate">{route.from}</p>
        <p className="text-sm text-gray-500 truncate">{route.to}</p>
      </div>
      <div className="flex flex-col items-end shrink-0">
        <p className="text-lg font-extrabold text-primary-600">৳{route.avg}</p>
        <p className="text-[11px] text-gray-400">avg fare</p>
        <Badge variant="default" className="mt-1">{route.count} reports</Badge>
      </div>
    </Card>
  )
}

export default function FaresPage() {
  return (
    <div className="flex flex-col gap-5">
      <div className="pt-1">
        <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-0.5">Community</p>
        <h1 className="text-2xl font-extrabold text-gray-900">Popular Fares</h1>
        <p className="text-sm text-gray-400 mt-0.5">Most looked-up routes in Dhaka</p>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { value: '1,240', label: 'Submissions' },
          { value: '186',   label: 'Routes'      },
          { value: '৳22',   label: 'Avg Fare'    },
        ].map(({ value, label }) => (
          <Card key={label} className="px-3 py-4 flex flex-col items-center gap-0.5">
            <p className="text-lg font-extrabold text-primary-600">{value}</p>
            <p className="text-[11px] text-gray-400 text-center">{label}</p>
          </Card>
        ))}
      </div>

      {/* Route list */}
      <div className="flex flex-col gap-3">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">Community Routes</p>
        {popularRoutes.map((route) => (
          <RouteCard key={`${route.from}-${route.to}`} route={route} />
        ))}
      </div>

      <p className="text-center text-xs text-gray-400 pb-2">
        Data improves as more people submit fares
      </p>
    </div>
  )
}
