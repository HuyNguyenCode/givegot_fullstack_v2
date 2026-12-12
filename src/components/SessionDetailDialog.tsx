'use client'

/**
 * SessionDetailDialog — shared "click-to-inspect" panel used by both
 * MentorCalendarManager (role = mentor/owner) and MenteeScheduleCalendar
 * (role = mentee). It reads role + time state and renders the correct set of
 * actions, calling server actions internally.
 */

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, useTransition } from 'react'
import { resolveDashboardBookingSpace } from '@/actions/notifications'
import {
  acceptBooking,
  declineBooking,
  reportMentorAbsence,
} from '@/actions/booking'
import { deleteMentorSlot } from '@/actions/slots'
import BlindReviewSection from '@/components/reviews/BlindReviewSection'
import CancellationImpactDialog from '@/components/CancellationImpactDialog'
import CancellationReceiptDetails from '@/components/CancellationReceiptDetails'
import NoShowImpactDialog from '@/components/NoShowImpactDialog'
import SessionPolicyTimeline from '@/components/SessionPolicyTimeline'

// ── Types ─────────────────────────────────────────────────────────────────────

export type SessionRole = 'mentor' | 'mentee' | 'owner'

export interface SessionInfo {
  /** 'booking' = has a booking record; 'slot' = bare available slot with no booking */
  type: 'booking' | 'slot'
  role: SessionRole
  bookingId?: string
  slotId?: string
  bookingStatus?: string
  meetingUrl?: string | null
  note?: string | null
  /** Independent twin of the mentee's no-show report — set once the mentor has
   *  already filed an absence report against the mentee for this booking. */
  mentorReportedAbsence?: boolean
  isPast: boolean
  partner: {
    name: string | null
    email: string
    avatarUrl: string | null
  }
  startTime: Date
  endTime: Date
  sessionLabel: string
}

interface SessionDetailDialogProps {
  open: boolean
  session: SessionInfo | null
  currentUserId: string
  onClose: () => void
  /** Called after any mutation so the parent calendar can reload its data. */
  onMutate: () => void
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const STATUS_BADGE: Record<string, string> = {
  PENDING:   'bg-amber-100 text-amber-700',
  CONFIRMED: 'bg-blue-100  text-blue-700',
  COMPLETED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100   text-red-700',
  MISSED:    'bg-slate-100 text-slate-600',
  DISPUTED:  'bg-indigo-100 text-indigo-700',
}

const ROLE_GRADIENT: Record<SessionRole, string> = {
  mentor: 'from-purple-600 to-blue-600',
  mentee: 'from-orange-500 to-amber-400',
  owner:  'from-emerald-500 to-teal-500',
}

const ROLE_LABEL: Record<SessionRole, string> = {
  mentor: 'Buổi dạy',
  mentee: 'Buổi học',
  owner:  'Khung giờ trống',
}

// ── Main Component ────────────────────────────────────────────────────────────

function BookingSpaceEntry({ bookingId }: { bookingId: string }) {
  const [spaceId, setSpaceId] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    resolveDashboardBookingSpace(bookingId).then(id => {
      if (active) setSpaceId(id)
    }).catch(() => {
      if (active) setSpaceId(null)
    })
    return () => { active = false }
  }, [bookingId])

  return spaceId ? <Link href={`/learning/${encodeURIComponent(spaceId)}`} className="inline-flex rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-700">
    Mở không gian học
  </Link> : null
}

export default function SessionDetailDialog({
  open,
  session: s,
  currentUserId,
  onClose,
  onMutate,
}: SessionDetailDialogProps) {
  const [isLoading, setIsLoading]               = useState(false)
  const [feedback, setFeedback]                 = useState<{ ok: boolean; msg: string } | null>(null)
  const [cancellationBookingId, setCancellationBookingId] = useState<string | null>(null)
  const [noShowBookingId, setNoShowBookingId] = useState<string | null>(null)

  // Isolated pending state for the Mentor Absence Report button — kept on its
  // own `useTransition` instead of the shared `isLoading`/`run()` helper below,
  // so it can never interfere with any existing mentor/mentee action.
  const [isReportingAbsence, startReportAbsence] = useTransition()

  // Reset internal state whenever a new session is shown
  useEffect(() => {
    if (open) {
      setFeedback(null)
      setCancellationBookingId(null)
      setNoShowBookingId(null)
    }
  }, [open, s?.bookingId, s?.slotId])

  if (!open || !s) return null

  // Derived timing flags
  const now              = Date.now()
  const isNearSession    = !s.isPast
    && s.bookingStatus === 'CONFIRMED'
    && now >= new Date(s.startTime).getTime() - 15 * 60 * 1000
    && now <= new Date(s.endTime).getTime()
  const isWithin48h      = s.isPast
    && now <= new Date(s.endTime).getTime() + 48 * 60 * 60 * 1000
  /** Mentee: CONFIRMED session ended but still inside post-session actions window */
  const menteeGraceConfirmed =
    s.type === 'booking' &&
    s.role === 'mentee' &&
    s.bookingStatus === 'CONFIRMED' &&
    s.isPast &&
    isWithin48h
  /** Mentor: CONFIRMED ended; mentee may still complete review within 48h */
  const mentorGraceConfirmed =
    s.type === 'booking' &&
    s.role === 'mentor' &&
    s.bookingStatus === 'CONFIRMED' &&
    s.isPast &&
    isWithin48h

  // ── Action helpers ──────────────────────────────────────────────────────────

  const run = async (fn: () => Promise<{ success: boolean; message: string }>) => {
    setIsLoading(true); setFeedback(null)
    try {
      const r = await fn()
      if (r.success) { setFeedback({ ok: true, msg: r.message }); onMutate(); onClose() }
      else             setFeedback({ ok: false, msg: r.message })
    } catch {
      setFeedback({ ok: false, msg: 'Đã có lỗi xảy ra. Vui lòng thử lại.' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAccept      = ()  => run(() => acceptBooking(s.bookingId!, currentUserId))
  const handleDecline     = ()  => {
    if (!window.confirm('Từ chối buổi học này? Mentee sẽ được hoàn lại điểm.')) return
    run(() => declineBooking(s.bookingId!, currentUserId))
  }
  const handleCancel      = ()  => setCancellationBookingId(s.bookingId ?? null)
  const handleReportNoShow = () => setNoShowBookingId(s.bookingId ?? null)
  const handleReportMentorAbsence = () => {
    if (!window.confirm('Báo cáo Mentee vắng mặt? Admin sẽ xem xét trường hợp này.')) return
    setFeedback(null)
    startReportAbsence(async () => {
      try {
        const r = await reportMentorAbsence(s.bookingId!, currentUserId)
        if (r.success) { setFeedback({ ok: true, msg: r.message }); onMutate(); onClose() }
        else             setFeedback({ ok: false, msg: r.message })
      } catch {
        setFeedback({ ok: false, msg: 'Đã có lỗi xảy ra. Vui lòng thử lại.' })
      }
    })
  }
  const handleDeleteSlot  = ()  => {
    if (!window.confirm(`Xóa khung giờ này?\n${s.sessionLabel}`)) return
    run(() => deleteMentorSlot(s.slotId!, currentUserId))
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <>
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Dialog card */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">

        {/* ── Colored header ──────────────────────────────────────────────── */}
        <div className={`bg-gradient-to-r ${ROLE_GRADIENT[s.role]} px-5 py-4 text-white`}>
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 pr-3">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-80">
                  {ROLE_LABEL[s.role]}
                </span>
                {s.isPast && (
                  menteeGraceConfirmed ? (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-400 text-amber-950 shadow-sm">
                      Đang chờ đánh giá 
                    </span>
                  ) : mentorGraceConfirmed ? (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-amber-400 text-amber-950 shadow-sm">
                      Đang chờ Mentee đánh giá 
                    </span>
                  ) : (
                    <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full bg-white/20">
                      Khung giờ đã qua
                    </span>
                  )
                )}
              </div>
              {/* Partner info */}
              {s.type === 'booking' && s.partner.name ? (
                <div className="flex items-center gap-2.5 mt-1">
                  {s.partner.avatarUrl ? (
                    <Image
                      src={s.partner.avatarUrl}
                      alt={s.partner.name}
                      width={36} height={36}
                      className="rounded-full ring-2 ring-white/40 shrink-0"
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-base font-bold shrink-0">
                      {s.partner.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="font-bold text-base leading-tight truncate">{s.partner.name}</p>
                    <p className="text-xs opacity-70 truncate">{s.partner.email}</p>
                  </div>
                </div>
              ) : (
                <p className="font-bold text-base mt-1">{s.sessionLabel}</p>
              )}
            </div>
            <button onClick={onClose} className="text-white/70 hover:text-white transition mt-0.5 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Body ────────────────────────────────────────────────────────── */}
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">

          {/* Session meta */}
          <div className="bg-gray-50 rounded-xl p-3.5 space-y-2 text-sm">
            <MetaRow label="Thời gian" value={s.sessionLabel} />
            {s.type === 'booking' && s.bookingStatus && (
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Trạng thái</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${STATUS_BADGE[s.bookingStatus] ?? 'bg-gray-100 text-gray-600'}`}>
                  {s.bookingStatus}
                </span>
              </div>
            )}
            {s.note && (
              <div className="pt-2 border-t border-gray-200">
                <p className="text-xs text-gray-500 italic">&quot;{s.note}&quot;</p>
              </div>
            )}
          </div>

          {s.type === 'booking' && (s.role === 'mentor' || s.role === 'mentee') && s.bookingStatus && s.bookingStatus !== 'PENDING' && (
            <SessionPolicyTimeline
              key={s.bookingId ?? s.sessionLabel}
              endTime={s.endTime}
              bookingStatus={s.bookingStatus}
              role={s.role}
            />
          )}

          {/* Both the teaching and learning calendars use this shared dialog.
              A cancelled item therefore exposes the recorded point/Trust
              outcome to either participant when they open it again. */}
          {s.type === 'booking' && s.bookingId && (
            <BookingSpaceEntry key={`${currentUserId}:${s.bookingId}`} bookingId={s.bookingId} />
          )}
          {s.type === 'booking' && s.bookingStatus === 'CANCELLED' && s.bookingId && (
            <CancellationReceiptDetails key={s.bookingId} bookingId={s.bookingId} userId={currentUserId} />
          )}

          {/* Feedback banner */}
          {feedback && (
            <div className={`rounded-xl px-4 py-3 text-sm font-medium border ${
              feedback.ok
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}>
              {feedback.ok ? '✅ ' : '❌ '}{feedback.msg}
            </div>
          )}

          {/* ── Join Meeting (always shown when near session) ───────────── */}
          {isNearSession && s.meetingUrl && (
            <a
              href={s.meetingUrl} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-green-600 text-white rounded-xl text-sm font-bold hover:bg-green-700 transition shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Tham gia buổi học ngay
            </a>
          )}

          {/* ── Role: owner (available slot) ─────────────────────────────── */}
          {s.type === 'slot' && s.role === 'owner' && (
            s.isPast ? (
              <Info icon="⏰">Khung giờ này đã qua - không thể thực hiện thao tác nào.</Info>
            ) : (
              <DangerButton onClick={handleDeleteSlot} loading={isLoading}>
                Xóa khung giờ
              </DangerButton>
            )
          )}

          {/* ── Role: mentor ─────────────────────────────────────────────── */}
          {s.type === 'booking' && s.role === 'mentor' && (
            <div className="space-y-2">
              {/* Future PENDING → Accept / Decline */}
              {!s.isPast && s.bookingStatus === 'PENDING' && (
                <div className="flex gap-2">
                  <PrimaryButton
                    color="purple"
                    onClick={handleAccept}
                    loading={isLoading}
                    className="flex-1"
                  >
                    Chấp nhận
                  </PrimaryButton>
                  <DangerButton onClick={handleDecline} loading={isLoading} className="flex-1">
                    Từ chối
                  </DangerButton>
                </div>
              )}

              {/* Future CONFIRMED → Cancel + Chat */}
              {!s.isPast && s.bookingStatus === 'CONFIRMED' && (
                <div className="flex gap-2">
                  {s.bookingId && (
                    <ChatLink bookingId={s.bookingId} className="flex-1" />
                  )}
                  <DangerButton onClick={handleCancel} loading={isLoading} className="flex-1">
                    Hủy buổi học
                  </DangerButton>
                </div>
              )}

              {/* Past PENDING → expired */}
              {s.isPast && s.bookingStatus === 'PENDING' && (
                <Info icon="⚠️">Yêu cầu đặt lịch này đã hết hạn - đã qua giờ bắt đầu buổi học.</Info>
              )}

              {/* Past CONFIRMED → grace window (message mentee) vs after 48h */}
              {s.isPast && s.bookingStatus === 'CONFIRMED' && (
                <>
                  {isWithin48h ? (
                    <>
                      <Info icon="⭐">
                        Buổi học đã kết thúc. Mentee vẫn có thể gửi đánh giá trong vòng 48 giờ - nhắn tin cho họ nếu cần.
                      </Info>
                      {s.bookingId && (
                        <BlindReviewSection
                          booking={{ id: s.bookingId }}
                          currentUserId={currentUserId}
                        />
                      )}
                      {/* Mentor Absence Report — independent twin of the mentee's
                          "Report No-Show" button below; own state, own action. */}
                      {s.mentorReportedAbsence ? (
                        <Info icon="🚨">Bạn đã báo cáo Mentee vắng mặt cho buổi học này. Admin sẽ xem xét.</Info>
                      ) : (
                        <DangerButton
                          onClick={handleReportMentorAbsence}
                          loading={isReportingAbsence}
                          className="!bg-red-600 hover:!bg-red-700 text-white"
                        >
                          🚨 Báo cáo Mentee vắng mặt
                        </DangerButton>
                      )}
                      {s.bookingId && <ChatLink bookingId={s.bookingId} />}
                    </>
                  ) : (
                    <>
                      <Info icon="⏰">Buổi học đã xác nhận này giờ đã ở trong quá khứ. Xem lại lịch sử chat.</Info>
                      {s.bookingId && <ChatLink bookingId={s.bookingId} />}
                    </>
                  )}
                </>
              )}

              {/* COMPLETED — blind review may still be pending/revealed even
                  though the booking itself is no longer CONFIRMED (the
                  mentee's review submission is what flips this status). */}
              {s.bookingStatus === 'COMPLETED' && s.bookingId && (
                <div className="space-y-2">
                  <BlindReviewSection
                    booking={{ id: s.bookingId }}
                    currentUserId={currentUserId}
                  />
                  <ChatLink bookingId={s.bookingId} label="🎓 Xem lịch sử chat" />
                </div>
              )}

              {/* MISSED */}
              {s.bookingStatus === 'MISSED' && s.bookingId && (
                <ChatLink bookingId={s.bookingId} label="🎓 Xem lịch sử chat" />
              )}

              {/* DISPUTED */}
              {s.bookingStatus === 'DISPUTED' && (
                <Info icon="⚖️">Buổi học này đang được admin xem xét. Điểm đang được tạm giữ.</Info>
              )}
            </div>
          )}

          {/* ── Role: mentee ─────────────────────────────────────────────── */}
          {s.type === 'booking' && s.role === 'mentee' && (
            <div className="space-y-2">
              {/* Future PENDING → Cancel */}
              {!s.isPast && s.bookingStatus === 'PENDING' && (
                <DangerButton onClick={handleCancel} loading={isLoading}>
                  Hủy lịch đặt
                </DangerButton>
              )}

              {/* Future CONFIRMED → Review / Cancel / Chat */}
              {!s.isPast && s.bookingStatus === 'CONFIRMED' && (
                <div className="flex gap-2">
                  {s.bookingId && <ChatLink bookingId={s.bookingId} className="flex-1" />}
                  <DangerButton onClick={handleCancel} loading={isLoading} className="flex-1">
                    Hủy buổi học
                  </DangerButton>
                </div>
              )}


              {/* {!s.isPast && s.bookingStatus === 'CONFIRMED' && (
                <>
                  {!showReview ? (
                    <PrimaryButton color="orange" onClick={() => setShowReview(true)} className="w-full">
                      Submit review &amp; complete
                    </PrimaryButton>
                  ) : (
                    <ReviewForm
                      rating={reviewRating}
                      hover={hoverRating}
                      comment={reviewComment}
                      submitting={isSubmitting}
                      onRating={setReviewRating}
                      onHover={setHoverRating}
                      onComment={setReviewComment}
                      onSubmit={handleSubmitReview}
                      onCancel={() => setShowReview(false)}
                    />
                  )}
                  <div className="flex gap-2">
                    {s.bookingId && <ChatLink bookingId={s.bookingId} className="flex-1" />}
                    <DangerButton onClick={handleCancel} loading={isLoading} className="flex-1">
                      Cancel session
                    </DangerButton>
                  </div>
                </>
              )} */}

              {/* Past CONFIRMED — Review + Report No-Show (within 48 h, mentee) */}
              {s.isPast && s.bookingStatus === 'CONFIRMED' && (
                <div className="space-y-2">
                  {isWithin48h ? (
                    <>
                      <Info icon="⚠️">
                        Mentor không xuất hiện? Bạn có thể báo cáo trong vòng 48 giờ sau buổi học.
                      </Info>
                      <div className="flex flex-col sm:flex-row gap-2" style={{ display: "flex", flexDirection: "column" }}>
                        <div className="flex-1">
                          {s.bookingId && (
                            <BlindReviewSection
                              booking={{ id: s.bookingId }}
                              currentUserId={currentUserId}
                            />
                          )}
                        </div>
                        <DangerButton
                          onClick={handleReportNoShow}
                          loading={isLoading}
                          className="flex-1 !bg-red-600 hover:!bg-red-700 text-white"
                        >
                          🚨 Báo cáo vắng mặt
                        </DangerButton>
                      </div>
                    </>
                  ) : (
                    <Info icon="🔒">Thời hạn báo cáo 48 giờ đã kết thúc.</Info>
                  )}
                  {s.bookingId && <ChatLink bookingId={s.bookingId} />}
                </div>
              )}

              {/* COMPLETED — blind review may still be pending/revealed even
                  though the booking itself is no longer CONFIRMED (the
                  mentee's own review submission is what flips this status). */}
              {s.bookingStatus === 'COMPLETED' && s.bookingId && (
                <div className="space-y-2">
                  <BlindReviewSection
                    booking={{ id: s.bookingId }}
                    currentUserId={currentUserId}
                  />
                  <ChatLink bookingId={s.bookingId} label="🎓 Xem lịch sử chat" />
                </div>
              )}

              {/* MISSED */}
              {s.bookingStatus === 'MISSED' && s.bookingId && (
                <ChatLink bookingId={s.bookingId} label="🎓 Xem lịch sử chat" />
              )}

              {/* DISPUTED */}
              {s.bookingStatus === 'DISPUTED' && (
                <>
                  <Info icon="⚖️">Tranh chấp này đang được admin xem xét. Điểm đang được tạm giữ.</Info>
                  {s.bookingId && <ChatLink bookingId={s.bookingId} />}
                </>
              )}

              {/* Past PENDING */}
              {s.isPast && s.bookingStatus === 'PENDING' && (
                <Info icon="⚠️">Yêu cầu đặt lịch này đã hết hạn - mentor không phản hồi.</Info>
              )}
            </div>
          )}

          {/* Close */}
          <button
            onClick={onClose}
            className="w-full py-2 text-xs text-gray-400 hover:text-gray-600 transition font-medium"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
    <CancellationImpactDialog
      open={Boolean(cancellationBookingId)}
      bookingId={cancellationBookingId}
      userId={currentUserId}
      onClose={() => setCancellationBookingId(null)}
      onMutate={onMutate}
      onComplete={onClose}
    />
    <NoShowImpactDialog
      open={Boolean(noShowBookingId)}
      bookingId={noShowBookingId}
      userId={currentUserId}
      onClose={() => setNoShowBookingId(null)}
      onMutate={onMutate}
      onComplete={onClose}
    />
    </>
  )
}

// ── Small helper sub-components ───────────────────────────────────────────────

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-gray-500 shrink-0">{label}</span>
      <span className="font-semibold text-gray-800 text-right">{value}</span>
    </div>
  )
}

export function Info({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-700">
      <span className="shrink-0 text-base">{icon}</span>
      <span>{children}</span>
    </div>
  )
}

export function PrimaryButton({
  children,
  color,
  onClick,
  loading,
  className = '',
}: {
  children: React.ReactNode
  color: 'purple' | 'orange' | 'blue'
  onClick?: () => void
  loading?: boolean
  className?: string
}) {
  const colors = {
    purple: 'bg-purple-600 hover:bg-purple-700',
    orange: 'bg-orange-500 hover:bg-orange-600',
    blue:   'bg-blue-600 hover:bg-blue-700',
  }
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`py-2.5 text-sm font-semibold text-white rounded-xl transition disabled:opacity-50 ${colors[color]} ${className}`}
    >
      {loading ? '…' : children}
    </button>
  )
}

function DangerButton({
  children,
  onClick,
  loading,
  className = '',
}: {
  children: React.ReactNode
  onClick?: () => void
  loading?: boolean
  className?: string
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className={`py-2.5 text-sm font-semibold rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition disabled:opacity-50 ${className}`}
      style={{ width: "100%"}}
>
      {loading ? '…' : children}
    </button>
  )
}

function ChatLink({
  bookingId,
  label = '💬 Nhắn tin',
  className = 'w-full',
}: {
  bookingId: string
  label?: string
  className?: string
}) {
  return (
    <Link
      href={`/chat?bookingId=${bookingId}`}
      className={`block py-2.5 text-sm font-semibold text-center rounded-xl bg-blue-50 border border-blue-200 text-blue-700 hover:bg-blue-100 transition ${className}`}
    >
      {label}
    </Link>
  )
}

/**
 * Exported (not just used internally) so it can be reused by
 * `BlindReviewSection` for both the mentee and mentor blind-review forms —
 * same star-rating + comment UI, just with different title/submit copy.
 */
export function ReviewForm({
  rating, hover, comment, submitting,
  onRating, onHover, onComment, onSubmit, onCancel,
  title = 'Đánh giá buổi học',
  submitLabel = 'Gửi đánh giá & hoàn thành (1 điểm cho mentor)',
}: {
  rating: number; hover: number; comment: string; submitting: boolean
  onRating: (n: number) => void; onHover: (n: number) => void
  onComment: (s: string) => void; onSubmit: () => void; onCancel: () => void
  title?: string; submitLabel?: string
}) {
  return (
    <div className="border border-orange-200 rounded-xl p-4 space-y-3 bg-orange-50">
      <p className="text-xs font-bold text-orange-900">{title}</p>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star} type="button"
            onClick={() => onRating(star)}
            onMouseEnter={() => onHover(star)}
            onMouseLeave={() => onHover(0)}
            className="text-2xl leading-none transition-transform hover:scale-110"
          >
            {star <= (hover || rating) ? '⭐' : '☆'}
          </button>
        ))}
      </div>
      <textarea
        rows={2}
        value={comment}
        onChange={e => onComment(e.target.value)}
        placeholder="Chia sẻ trải nghiệm của bạn (không bắt buộc)..."
        className="w-full text-xs px-3 py-2 border border-orange-200 rounded-lg resize-none focus:outline-none focus:ring-1 focus:ring-orange-400 bg-white"
        maxLength={300}
      />
      <div className="flex gap-2">
        <button
          onClick={onCancel}
          className="flex-1 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition"
        >
          Hủy
        </button>
        <button
          onClick={onSubmit}
          disabled={submitting || rating === 0}
          className="flex-1 py-1.5 text-xs font-bold text-white bg-orange-500 rounded-lg hover:bg-orange-600 disabled:opacity-50 transition"
        >
          {submitting ? 'Đang gửi…' : submitLabel}
        </button>
      </div>
    </div>
  )
}
