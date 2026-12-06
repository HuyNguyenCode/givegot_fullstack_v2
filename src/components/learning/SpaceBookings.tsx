'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import { ChevronDown, ChevronRight, X } from 'lucide-react'
import type { SpaceBooking } from '@/lib/learning-space-shell'

const modes: Record<NonNullable<SpaceBooking['learningMode']>, string> = {
  LIVE: 'Học trực tiếp', EXERCISE_REVIEW: 'Bài tập và nhận xét', HYBRID: 'Học kết hợp',
}
const statuses: Record<string, string> = {
  PENDING: 'Chờ xác nhận', CONFIRMED: 'Đã xác nhận', CANCELLED: 'Đã hủy',
  COMPLETED: 'Đã hoàn thành', MISSED: 'Vắng mặt', DISPUTED: 'Đang tranh chấp',
}
const date = (value: Date) => new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh',
}).format(new Date(value))
const mode = (booking: SpaceBooking) => booking.learningMode ? modes[booking.learningMode] : null

export function bookingInterval(start: Date, end: Date) {
  const options = { timeZone: 'Asia/Ho_Chi_Minh' }
  const day = new Intl.DateTimeFormat('vi-VN', { ...options, day: '2-digit', month: '2-digit', year: 'numeric' })
  const time = new Intl.DateTimeFormat('vi-VN', { ...options, hour: '2-digit', minute: '2-digit', hour12: false })
  const startDay = day.format(new Date(start))
  const endDay = day.format(new Date(end))
  return startDay === endDay
    ? `${time.format(new Date(start))} – ${time.format(new Date(end))} · ${startDay}`
    : `${time.format(new Date(start))} ${startDay} – ${time.format(new Date(end))} ${endDay}`
}

export function openSpaceBookings(bookings: SpaceBooking[], now: Date) {
  return bookings.filter(booking =>
    ['PENDING', 'CONFIRMED'].includes(booking.status) &&
    (booking.learningMode === 'EXERCISE_REVIEW' || new Date(booking.endTime) >= now),
  ).sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime() || a.id.localeCompare(b.id)
  })
}

export function bookingPage(bookings: SpaceBooking[], requested: number) {
  const pageCount = Math.max(1, Math.ceil(bookings.length / 5))
  const page = Math.max(1, Math.min(requested, pageCount))
  return { page, pageCount, rows: bookings.slice((page - 1) * 5, page * 5) }
}

function BookingDialog({ booking, onClose, returnFocus }: { booking: SpaceBooking; onClose(): void; returnFocus: RefObject<HTMLElement | null> }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    const previous = returnFocus.current
    element?.showModal()
    return () => { element?.close(); previous?.focus() }
  }, [returnFocus])
  return <dialog ref={dialog} onCancel={event => { event.preventDefault(); onClose() }} aria-labelledby="space-booking-dialog-title" className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl bg-white p-0 text-slate-900 shadow-xl backdrop:bg-black/50">
    <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-4">
      <h2 id="space-booking-dialog-title" className="text-lg font-semibold">Chi tiết buổi học</h2>
      <button type="button" autoFocus onClick={onClose} aria-label="Đóng" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-purple-600"><X className="h-5 w-5" /></button>
    </div>
    <dl className="space-y-4 p-5 text-sm">
      {[
        ['Người dạy', booking.mentor.name || 'Thành viên'],
        ['Người học', booking.mentee.name || 'Thành viên'],
        ['Trạng thái', statuses[booking.status] || booking.status],
        ...(booking.learningMode ? [['Hình thức học', modes[booking.learningMode]]] : []),
        ...(booking.learningMode === 'EXERCISE_REVIEW' ? [] : [['Thời gian', bookingInterval(booking.startTime, booking.endTime)]]),
        ['Mục tiêu buổi học', booking.objective || 'Chưa thiết lập'],
        ['Tiêu chí hoàn thành', booking.definitionOfDone || 'Chưa thiết lập'],
        ['Chủ đề hiện tại', booking.topic?.label || 'Chưa chọn'],
        ['Đặt lịch ngày', date(booking.createdAt)],
      ].map(([label, value]) => <div key={label} className="min-w-0"><dt className="font-medium text-slate-500">{label}</dt><dd className="mt-1 whitespace-pre-wrap break-words [overflow-wrap:anywhere] text-slate-900">{value}</dd></div>)}
    </dl>
  </dialog>
}

export function SpaceBookings({ bookings, nextBooking }: { bookings: SpaceBooking[]; nextBooking?: SpaceBooking }) {
  const [expanded, setExpanded] = useState(false)
  const [requestedPage, setRequestedPage] = useState(1)
  const [selected, setSelected] = useState<string | null>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const eligible = openSpaceBookings(bookings, new Date())
  const { page, pageCount, rows } = bookingPage(eligible, requestedPage)
  const selectedBooking = bookings.find(booking => booking.id === selected)
  if (requestedPage !== page) setRequestedPage(page)
  return <>
    {nextBooking ? <button type="button" onClick={event => { trigger.current = event.currentTarget; setSelected(nextBooking.id) }} className="mt-3 flex min-h-16 w-full items-center justify-between gap-3 rounded-xl bg-slate-50 p-4 text-left hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600">
      <span className="min-w-0">
        <span className="block break-words font-medium text-slate-900">{nextBooking.objective || 'Buổi học chưa có mục tiêu'}</span>
        {nextBooking.learningMode !== 'EXERCISE_REVIEW' && <span className="mt-1 block text-sm text-slate-600">{bookingInterval(nextBooking.startTime, nextBooking.endTime)}</span>}
        <span className="mt-1 block text-sm text-slate-600">{[mode(nextBooking), statuses[nextBooking.status] || nextBooking.status].filter(Boolean).join(' · ')}</span>
      </span>
      <span className="flex shrink-0 items-center text-sm font-medium text-purple-700">Chi tiết <ChevronRight className="h-4 w-4" /></span>
    </button> : <p className="mt-3 text-sm leading-6 text-slate-600">Chưa có buổi học nào được liên kết với LearningSpace này.</p>}
    <div className="mt-4 border-t border-slate-200 pt-3">
      <button type="button" aria-expanded={expanded} aria-controls="space-booking-list" onClick={() => setExpanded(!expanded)} className="flex min-h-11 w-full items-center justify-between gap-2 text-left text-sm font-semibold text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600">
        <span>Các buổi học đang mở <span className="ml-1 font-normal text-slate-500">({eligible.length})</span></span>
        <span className="flex items-center gap-1 text-purple-700">{expanded ? 'Thu gọn' : 'Xem danh sách'} <ChevronDown className={`h-4 w-4 ${expanded ? 'rotate-180' : ''}`} /></span>
      </button>
      <div id="space-booking-list" hidden={!expanded}>
        {rows.length ? <ul className="divide-y divide-slate-100">{rows.map(booking => <li key={booking.id}>
          <button type="button" onClick={event => { trigger.current = event.currentTarget; setSelected(booking.id) }} className="flex min-h-16 w-full items-center justify-between gap-3 rounded-lg px-2 py-3 text-left hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600">
            <span className="min-w-0"><span className="block truncate font-medium text-slate-900">{booking.objective || 'Buổi học chưa có mục tiêu'}</span><span className="mt-1 block text-sm text-slate-600">{[mode(booking), booking.learningMode === 'EXERCISE_REVIEW' ? 'Học không đồng bộ' : bookingInterval(booking.startTime, booking.endTime), statuses[booking.status] || booking.status].filter(Boolean).join(' · ')}</span></span><ChevronRight aria-hidden="true" className="h-5 w-5 shrink-0 text-slate-400" />
          </button>
        </li>)}</ul> : <p className="py-3 text-sm text-slate-600">Chưa có buổi học đang mở.</p>}
        {pageCount > 1 && <nav aria-label="Phân trang buổi học" className="mt-3 flex items-center justify-between gap-2 text-sm"><button type="button" disabled={page === 1} onClick={() => setRequestedPage(page - 1)} className="min-h-10 rounded-lg border px-3 disabled:opacity-40">← Trước</button><span>Trang {page} / {pageCount}</span><button type="button" disabled={page === pageCount} onClick={() => setRequestedPage(page + 1)} className="min-h-10 rounded-lg border px-3 disabled:opacity-40">Sau →</button></nav>}
      </div>
    </div>
    {selectedBooking && <BookingDialog booking={selectedBooking} returnFocus={trigger} onClose={() => setSelected(null)} />}
  </>
}
