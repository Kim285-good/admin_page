'use client';

import { format } from 'date-fns';
import Link from 'next/link';

interface Photo {
  photo_id: number;
  user_id: number;
  file_path: string;
  created_at: Date | string;
  user_name: string;
  result_id?: number;
  summary?: string;
  severity?: string;
  ran_at?: Date | string;
}

interface PhotoListProps {
  photos: Photo[];
  currentPage: number;
  totalPages: number;
  patientId?: number | null;
}

const severityColors: Record<string, string> = {
  정상: 'bg-green-100 text-green-800 border-green-300',
  관심: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  심각: 'bg-red-100 text-red-800 border-red-300',
};

export default function PhotoList({
  photos,
  currentPage,
  totalPages,
}: PhotoListProps) {
  return (
    <div className="bg-white rounded-lg shadow border border-gray-200">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.length === 0 ? (
            <div className="col-span-full text-center py-12 text-gray-500">
              촬영 이미지가 없습니다.
            </div>
          ) : (
            photos.map((photo) => {
              const createdDate = typeof photo.created_at === 'string'
                ? new Date(photo.created_at)
                : photo.created_at;
              const severityColor = photo.severity
                ? severityColors[photo.severity] || severityColors['정상']
                : 'bg-gray-100 text-gray-800 border-gray-300';

              return (
                <div
                  key={photo.photo_id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="aspect-video bg-gray-100 flex items-center justify-center">
                    <img
                      src={photo.file_path}
                      alt={`${photo.user_name} 촬영 이미지`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/placeholder-image.png';
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{photo.user_name}</h3>
                      {photo.severity && (
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded border ${severityColor}`}
                        >
                          {photo.severity}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mb-2">
                      {format(createdDate, 'yyyy-MM-dd HH:mm')}
                    </p>
                    {photo.summary && (
                      <p className="text-sm text-gray-700 mb-3 line-clamp-2">
                        {photo.summary}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        {photo.result_id ? 'AI 분석 완료' : 'AI 분석 대기'}
                      </span>
                      <Link
                        href={`/photos/${photo.photo_id}`}
                        className="text-sm text-primary-600 hover:text-primary-900"
                      >
                        상세보기 →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-center space-x-2">
          {currentPage > 1 && (
            <Link
              href={`/photos?page=${currentPage - 1}`}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              이전
            </Link>
          )}
          <span className="px-4 py-2 text-sm text-gray-500">
            {currentPage} / {totalPages}
          </span>
          {currentPage < totalPages && (
            <Link
              href={`/photos?page=${currentPage + 1}`}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              다음
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

