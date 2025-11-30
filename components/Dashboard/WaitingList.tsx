'use client';

interface Appointment {
  appoinment_id: number;
  reserve_date: Date | string;
  status: string;
  treatment_type?: string;
  user_name: string;
  phone: string;
  staff_name?: string;
}

interface WaitingListProps {
  appointments: Appointment[];
}

export default function WaitingList({ appointments }: WaitingListProps) {
  // 대기 중인 환자 (예약확정 상태이면서 현재 시간 이후)
  const now = new Date();
  const waiting = appointments.filter((apt) => {
    const reserveDate = typeof apt.reserve_date === 'string'
      ? new Date(apt.reserve_date)
      : apt.reserve_date;
    return apt.status === '예약확정' && reserveDate >= now;
  });

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">대기열</h2>
      </div>
      <div className="divide-y divide-gray-200">
        {waiting.length === 0 ? (
          <div className="px-6 py-12 text-center text-gray-500">
            대기 중인 환자가 없습니다.
          </div>
        ) : (
          waiting.map((appointment) => (
            <div
              key={appointment.appoinment_id}
              className="px-6 py-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {appointment.user_name}
                  </p>
                  {appointment.treatment_type && (
                    <p className="text-xs text-gray-500 mt-1">
                      {appointment.treatment_type}
                    </p>
                  )}
                </div>
                <button className="px-3 py-1 text-xs font-medium text-primary-700 bg-primary-50 rounded hover:bg-primary-100">
                  체크인
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}



