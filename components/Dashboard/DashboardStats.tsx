interface DashboardStatsProps {
  total: number;
  completed: number;
  cancelled: number;
  noshow: number;
  inProgress: number;
  photosToday: number;
  aiResultsToday: number;
}

export default function DashboardStats({
  total,
  completed,
  cancelled,
  noshow,
  inProgress,
  photosToday,
  aiResultsToday,
}: DashboardStatsProps) {
  const stats = [
    {
      name: '전체 예약',
      value: total,
      color: 'bg-gray-500',
    },
    {
      name: '내원 완료',
      value: completed,
      color: 'bg-green-500',
    },
    {
      name: '진료 중',
      value: inProgress,
      color: 'bg-blue-500',
    },
    {
      name: '취소',
      value: cancelled,
      color: 'bg-yellow-500',
    },
    {
      name: '노쇼',
      value: noshow,
      color: 'bg-red-500',
    },
    {
      name: '오늘 촬영',
      value: photosToday,
      color: 'bg-purple-500',
    },
    {
      name: 'AI 분석',
      value: aiResultsToday,
      color: 'bg-indigo-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="bg-white rounded-lg shadow p-4 border border-gray-200"
        >
          <div className="flex items-center">
            <div className={`${stat.color} w-3 h-3 rounded-full mr-2`} />
            <div>
              <p className="text-sm text-gray-600">{stat.name}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}



