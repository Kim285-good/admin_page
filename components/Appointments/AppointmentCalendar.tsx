'use client';

import { useState } from 'react';
import { format, startOfWeek, addDays, isSameDay, parseISO } from 'date-fns';

interface Appointment {
  appoinment_id: number;
  reserve_date: Date | string;
  status: string;
  treatment_type?: string;
  chair_id?: string;
  user_id: number;
  user_name: string;
  phone: string;
  birth: Date | string;
  staff_id?: number;
  staff_name?: string;
}

interface AppointmentCalendarProps {
  appointments: Appointment[];
}

export default function AppointmentCalendar({ appointments }: AppointmentCalendarProps) {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('week');

  const weekStart = startOfWeek(selectedDate, { weekStartsOn: 0 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const getAppointmentsForDate = (date: Date) => {
    return appointments.filter((apt) => {
      const aptDate = typeof apt.reserve_date === 'string'
        ? parseISO(apt.reserve_date)
        : apt.reserve_date;
      return isSameDay(aptDate, date);
    });
  };

  const statusColors: Record<string, string> = {
    예약확정: 'bg-gray-100 text-gray-800 border-gray-300',
    방문완료: 'bg-green-100 text-green-800 border-green-300',
    진료중: 'bg-blue-100 text-blue-800 border-blue-300',
    취소: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    노쇼: 'bg-red-100 text-red-800 border-red-300',
  };

  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {format(selectedDate, 'yyyy년 M월')}
          </h2>
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1 text-sm rounded ${
                viewMode === 'day'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              일간
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1 text-sm rounded ${
                viewMode === 'week'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              주간
            </button>
            <button
              onClick={() => setViewMode('month')}
              className={`px-3 py-1 text-sm rounded ${
                viewMode === 'month'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              월간
            </button>
          </div>
        </div>
        <button className="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700">
          + 새 예약
        </button>
      </div>

      {viewMode === 'week' && (
        <div className="p-6">
          <div className="grid grid-cols-7 gap-4">
            {weekDays.map((day, index) => {
              const dayAppointments = getAppointmentsForDate(day);
              const isToday = isSameDay(day, new Date());
              const isSelected = isSameDay(day, selectedDate);

              return (
                <div
                  key={index}
                  className={`border rounded-lg p-3 ${
                    isToday ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                  } ${isSelected ? 'ring-2 ring-primary-500' : ''}`}
                  onClick={() => setSelectedDate(day)}
                >
                  <div className="text-center mb-2">
                    <div className="text-xs text-gray-500">
                      {format(day, 'EEE')}
                    </div>
                    <div
                      className={`text-lg font-semibold mt-1 ${
                        isToday ? 'text-primary-700' : 'text-gray-900'
                      }`}
                    >
                      {format(day, 'd')}
                    </div>
                  </div>
                  <div className="space-y-1">
                    {dayAppointments.slice(0, 3).map((apt) => {
                      const aptDate = typeof apt.reserve_date === 'string'
                        ? parseISO(apt.reserve_date)
                        : apt.reserve_date;
                      const statusColor = statusColors[apt.status] || statusColors['예약확정'];

                      return (
                        <div
                          key={apt.appoinment_id}
                          className={`text-xs p-1 rounded border ${statusColor} cursor-pointer hover:opacity-80`}
                          title={`${apt.user_name} - ${apt.treatment_type || '진료'}`}
                        >
                          <div className="font-medium truncate">{apt.user_name}</div>
                          <div className="text-xs opacity-75">
                            {format(aptDate, 'HH:mm')}
                          </div>
                        </div>
                      );
                    })}
                    {dayAppointments.length > 3 && (
                      <div className="text-xs text-gray-500 text-center">
                        +{dayAppointments.length - 3}개 더
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {viewMode === 'day' && (
        <div className="p-6">
          <div className="space-y-4">
            {getAppointmentsForDate(selectedDate).map((apt) => {
              const aptDate = typeof apt.reserve_date === 'string'
                ? parseISO(apt.reserve_date)
                : apt.reserve_date;
              const statusColor = statusColors[apt.status] || statusColors['예약확정'];

              return (
                <div
                  key={apt.appoinment_id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-gray-900">
                          {format(aptDate, 'HH:mm')}
                        </span>
                        <span className="text-lg font-semibold text-gray-900">
                          {apt.user_name}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded border ${statusColor}`}
                        >
                          {apt.status}
                        </span>
                      </div>
                      <div className="mt-2 flex items-center space-x-4 text-sm text-gray-600">
                        {apt.treatment_type && (
                          <span>{apt.treatment_type}</span>
                        )}
                        {apt.staff_name && (
                          <span>담당: {apt.staff_name}</span>
                        )}
                        <span>{apt.phone}</span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="px-3 py-1 text-sm text-primary-700 bg-primary-50 rounded hover:bg-primary-100">
                        상세
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

