'use client'

import { useState, useEffect, useRef, type RefObject } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Bell, BookOpen, Sparkles, Coins, Settings, Check, CheckCheck } from 'lucide-react'
import {
  getUserNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  resolveBookingSpaceIntroduction,
  type NotificationItem,
} from '@/actions/notifications'
import { NotificationType } from '@prisma/client'
import { parseBookingSpaceIntroduction } from '@/lib/booking-space-introduction'

interface Props {
  userId: string
}

const TYPE_META: Record<NotificationType, { icon: React.ReactNode; color: string; bg: string }> = {
  BOOKING:  { icon: <BookOpen  size={14} />, color: 'text-blue-600',   bg: 'bg-blue-100'   },
  MATCHING: { icon: <Sparkles  size={14} />, color: 'text-purple-600', bg: 'bg-purple-100' },
  POINTS:   { icon: <Coins     size={14} />, color: 'text-amber-600',  bg: 'bg-amber-100'  },
  SYSTEM:   { icon: <Settings  size={14} />, color: 'text-gray-600',   bg: 'bg-gray-100'   },
}

function timeAgo(date: Date): string {
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  if (diff < 60)   return 'vừa xong'
  if (diff < 3600) return `${Math.floor(diff / 60)} phút trước`
  if (diff < 86400) return `${Math.floor(diff / 3600)} giờ trước`
  return `${Math.floor(diff / 86400)} ngày trước`
}

function BookingSpaceIntroduction({ spaceId, onDismiss, returnFocus }: { spaceId: string; onDismiss: () => void; returnFocus: RefObject<HTMLButtonElement | null> }) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const element = dialog.current
    const trigger = returnFocus.current
    element?.showModal()
    return () => {
      element?.close()
      trigger?.focus()
    }
  }, [returnFocus])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="booking-space-introduction-title"
      onCancel={event => { event.preventDefault(); onDismiss() }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-6 shadow-xl backdrop:bg-black/50"
    >
      <h2 id="booking-space-introduction-title" className="text-lg font-semibold text-gray-900">Không gian học của bạn đã sẵn sàng!</h2>
      <p className="mt-2 text-sm text-gray-700">Đây là nơi hai bạn có thể đặt mục tiêu, chia sẻ tài liệu, giao bài tập và nhận phản hồi sau mỗi buổi học. Bạn có thể thiết lập không gian sau.</p>
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={onDismiss} className="rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100">Để sau</button>
        <Link href={`/learning/${encodeURIComponent(spaceId)}`} onClick={onDismiss} className="rounded-lg bg-purple-600 px-3 py-2 text-sm font-medium text-white hover:bg-purple-700">Mở không gian học</Link>
      </div>
    </dialog>
  )
}

export function NotificationBell({ userId }: Props) {
  const router = useRouter()
  const [notifications, setNotifications] = useState<NotificationItem[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [introduction, setIntroduction] = useState<{ userId: string; spaceId: string } | null>(null)
  const clickVersion = useRef(0)

  const unreadCount = notifications.filter(n => !n.isRead).length

  // Initial fetch + polling every 30 seconds for near-realtime feel
  useEffect(() => {
    let active = true
    const fetchNotifications = () => {
      void getUserNotifications(userId).then(data => {
        if (!active) return
        setNotifications(data)
        setIsLoading(false)
      }).catch(() => {
        if (active) setIsLoading(false)
      })
    }
    fetchNotifications()
    const interval = setInterval(fetchNotifications, 30_000)
    return () => {
      active = false
      clearInterval(interval)
    }
  }, [userId])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        !buttonRef.current?.contains(e.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleNotificationClick = async (notification: NotificationItem) => {
    const click = ++clickVersion.current
    if (!notification.isRead) {
      setNotifications(prev =>
        prev.map(n => (n.id === notification.id ? { ...n, isRead: true } : n))
      )
      await markNotificationAsRead(notification.id, userId)
    }
    if (click !== clickVersion.current) return
    setIsOpen(false)
    if (notification.type === 'BOOKING' && parseBookingSpaceIntroduction(notification.link)) {
      const spaceId = await resolveBookingSpaceIntroduction(notification.id).catch(() => null)
      if (spaceId && click === clickVersion.current) setIntroduction({ userId, spaceId })
      return
    }
    if (notification.link) {
      router.push(notification.link)
    }
  }

  const handleMarkAllRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
    await markAllNotificationsAsRead(userId)
  }

  return (
    <div className="relative">
      {introduction?.userId === userId && (
        <BookingSpaceIntroduction spaceId={introduction.spaceId} returnFocus={buttonRef} onDismiss={() => setIntroduction(null)} />
      )}
      {/* Bell button */}
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(prev => !prev)}
        className="relative p-2 rounded-full text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1"
        aria-label={`Thông báo${unreadCount > 0 ? ` (${unreadCount} chưa đọc)` : ''}`}
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-red-500 text-white text-[10px] font-bold leading-none animate-fade-in">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <div
          ref={dropdownRef}
          className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden animate-fade-in"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">Thông báo</h3>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="flex items-center gap-1 text-xs text-purple-600 hover:text-purple-800 font-medium transition-colors"
              >
                <CheckCheck size={13} />
                Đánh dấu đã đọc tất cả
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-[380px] overflow-y-auto divide-y divide-gray-50">
            {isLoading ? (
              <div className="py-10 text-center">
                <div className="inline-block w-5 h-5 border-2 border-purple-400 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : notifications.length === 0 ? (
              <div className="py-10 text-center">
                <Bell size={28} className="mx-auto mb-2 text-gray-300" />
                <p className="text-sm text-gray-400">Chưa có thông báo nào</p>
              </div>
            ) : (
              notifications.map(notification => {
                const meta = TYPE_META[notification.type]
                return (
                  <button
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`w-full text-left px-4 py-3 flex items-start gap-3 hover:bg-gray-50 transition-colors group ${
                      !notification.isRead ? 'bg-purple-50/40' : ''
                    }`}
                  >
                    {/* Type icon */}
                    <span
                      className={`mt-0.5 flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full ${meta.bg} ${meta.color}`}
                    >
                      {meta.icon}
                    </span>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium text-gray-900 truncate ${!notification.isRead ? 'font-semibold' : ''}`}>
                        {notification.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">
                        {notification.message}
                      </p>
                      <p className="text-[11px] text-gray-400 mt-1">
                        {timeAgo(notification.createdAt)}
                      </p>
                    </div>

                    {/* Unread dot */}
                    {!notification.isRead && (
                      <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-purple-500" />
                    )}
                    {notification.isRead && (
                      <Check
                        size={13}
                        className="mt-1.5 flex-shrink-0 text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    )}
                  </button>
                )
              })
            )}
          </div>

          {/* Footer */}
          {notifications.length > 0 && (
            <div className="border-t border-gray-100 px-4 py-2">
              <p className="text-[11px] text-gray-400 text-center">
                Hiển thị {notifications.length} thông báo mới nhất
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
