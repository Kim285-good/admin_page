'use client';

import { format } from 'date-fns';

interface Appointment {
  appoinment_id: number;
  reserve_date: Date | string;
  status: string;
  treatment_type?: string;
  user_name: string;
  phone: string;
  birth: Date | string;
  staff_name?: string;
}

interface TodayScheduleProps {
  appointments: Appointment[];
}

const statusColors: Record<string, string> = {
  예약확정: 'bg-gray-100 text-gray-800 border-gray-300',
  방문완료: 'bg-green-100 text-green-800 border-green-300',
  진료중: 'bg-blue-100 text-blue-800 border-blue-300',
  취소: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  노쇼: 'bg-red-100 text-red-800 border-red-300',
};

export default function TodaySchedule({ appointments }: TodayScheduleProps) {
  const getAge = (birth: Date | string) => {
    const birthDate = typeof birth === 'string' ? new Date(birth) : birth;
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">오늘 진료 스케줄</h2>
      </div>
      <div className="divide-y divide-gray-200">
        {appointments.length === 0 ? (
          <div className="px-6 py-12 text-center text-gray-500">
            오늘 예정된 예약이 없습니다.
          </div>
        ) : (
          appointments.map((appointment) => {
            const reserveDate = typeof appointment.reserve_date === 'string'
              ? new Date(appointment.reserve_date)
              : appointment.reserve_date;
            const age = getAge(appointment.birth);
            const statusColor = statusColors[appointment.status] || statusColors['예약확정'];

            return (
              <div
                key={appointment.appoinment_id}
                className="px-6 py-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-gray-900">
                        {format(reserveDate, 'HH:mm')}
                      </span>
                      <span className="text-lg font-semibold text-gray-900">
                        {appointment.user_name}
                      </span>
                      <span className="text-sm text-gray-500">
                        ({age}세)
                      </span>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded border ${statusColor}`}
                      >
                        {appointment.status}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center space-x-4 text-sm text-gray-600">
                      {appointment.treatment_type && (
                        <span>{appointment.treatment_type}</span>
                      )}
                      {appointment.staff_name && (
                        <span>담당: {appointment.staff_name}</span>
                      )}
                      <span>{appointment.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

