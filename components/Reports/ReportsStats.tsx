'use client';

interface AppointmentStat {
  date: Date | string;
  total: number;
  completed: number;
  cancelled: number;
  noshow: number;
}

interface PatientStat {
  total_patients: number;
  new_patients_30d: number;
  active_patients_90d: number;
}

interface AIStat {
  total_analyses: number;
  normal: number;
  concern: number;
  serious: number;
}

interface ReportsStatsProps {
  appointmentStats: AppointmentStat[];
  patientStats: PatientStat;
  aiStats: AIStat;
}

export default function ReportsStats({
  appointmentStats,
  patientStats,
  aiStats,
}: ReportsStatsProps) {
  const totalAppointments = appointmentStats.reduce((sum, stat) => sum + stat.total, 0);
  const totalCompleted = appointmentStats.reduce((sum, stat) => sum + stat.completed, 0);
  const totalCancelled = appointmentStats.reduce((sum, stat) => sum + stat.cancelled, 0);
  const totalNoshow = appointmentStats.reduce((sum, stat) => sum + stat.noshow, 0);

  const visitRate = totalAppointments > 0
    ? ((totalCompleted / totalAppointments) * 100).toFixed(1)
    : '0';

  return (
    <div className="space-y-6">
      {/* 예약 통계 */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">예약 통계 (최근 30일)</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div>
            <p className="text-sm text-gray-500">전체 예약</p>
            <p className="text-2xl font-bold text-gray-900">{totalAppointments}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">내원 완료</p>
            <p className="text-2xl font-bold text-green-600">{totalCompleted}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">취소</p>
            <p className="text-2xl font-bold text-yellow-600">{totalCancelled}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">노쇼</p>
            <p className="text-2xl font-bold text-red-600">{totalNoshow}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">내원율</p>
            <p className="text-2xl font-bold text-blue-600">{visitRate}%</p>
          </div>
        </div>
      </div>

      {/* 환자 통계 */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">환자 통계</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-500">전체 환자</p>
            <p className="text-2xl font-bold text-gray-900">
              {patientStats.total_patients || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">신규 환자 (30일)</p>
            <p className="text-2xl font-bold text-green-600">
              {patientStats.new_patients_30d || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">활성 환자 (90일)</p>
            <p className="text-2xl font-bold text-blue-600">
              {patientStats.active_patients_90d || 0}
            </p>
          </div>
        </div>
      </div>

      {/* AI 분석 통계 */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">AI 분석 통계</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-500">전체 분석</p>
            <p className="text-2xl font-bold text-gray-900">
              {aiStats.total_analyses || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">정상</p>
            <p className="text-2xl font-bold text-green-600">
              {aiStats.normal || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">관심</p>
            <p className="text-2xl font-bold text-yellow-600">
              {aiStats.concern || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">심각</p>
            <p className="text-2xl font-bold text-red-600">
              {aiStats.serious || 0}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



