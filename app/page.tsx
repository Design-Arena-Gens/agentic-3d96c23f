'use client'

import { useEffect, useState } from 'react'

const ASMR_VIDEOS = [
  'dQw4w9WgXcQ', // Satisfying sand cutting
  'jNQXAC9IVRw', // Kinetic sand
  'ZZ5LpwO-An4', // Slime ASMR
  'V-_O7nl0Ii0', // Soap cutting
  'kJQP7kiw5Fk', // Paint mixing
  '9bZkp7q19f0', // Oddly satisfying
  'y6120QOlsfU', // Satisfying compilation
  'oHg5SJYRHA0', // Relaxing ASMR
  'YQHsXMglC9A', // Hello by Adele (satisfying)
  'L_jWHffIx5E', // Smashing things
]

export default function Home() {
  const [currentVideo, setCurrentVideo] = useState('')
  const [timeUntilNext, setTimeUntilNext] = useState('')
  const [showNotification, setShowNotification] = useState(false)
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default')

  const getDailyVideoIndex = () => {
    const today = new Date()
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / 86400000)
    return dayOfYear % ASMR_VIDEOS.length
  }

  const getNextScheduledTime = () => {
    const now = new Date()
    const scheduledTime = new Date()
    scheduledTime.setHours(13, 0, 0, 0) // 1 PM

    if (now >= scheduledTime) {
      scheduledTime.setDate(scheduledTime.getDate() + 1)
    }

    return scheduledTime
  }

  const updateCountdown = () => {
    const now = new Date()
    const nextTime = getNextScheduledTime()
    const diff = nextTime.getTime() - now.getTime()

    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    setTimeUntilNext(`${hours}h ${minutes}m ${seconds}s`)
  }

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission()
      setNotificationPermission(permission)
    }
  }

  const showVideoNotification = () => {
    if (notificationPermission === 'granted') {
      new Notification('Your Daily ASMR Video is Ready! 🎥', {
        body: 'Click to watch your satisfying video for today',
        icon: '/favicon.ico',
        badge: '/favicon.ico'
      })
    }
  }

  useEffect(() => {
    const videoIndex = getDailyVideoIndex()
    setCurrentVideo(ASMR_VIDEOS[videoIndex])

    updateCountdown()
    const countdownInterval = setInterval(updateCountdown, 1000)

    // Check if it's time to show notification
    const checkTime = () => {
      const now = new Date()
      if (now.getHours() === 13 && now.getMinutes() === 0 && !showNotification) {
        setShowNotification(true)
        showVideoNotification()
      } else if (now.getHours() !== 13 || now.getMinutes() !== 0) {
        setShowNotification(false)
      }
    }

    const timeCheckInterval = setInterval(checkTime, 30000) // Check every 30 seconds

    if ('Notification' in window) {
      setNotificationPermission(Notification.permission)
    }

    return () => {
      clearInterval(countdownInterval)
      clearInterval(timeCheckInterval)
    }
  }, [showNotification, notificationPermission])

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Daily ASMR Agent 🎥</h1>
        <p style={styles.subtitle}>Your satisfying video for today</p>

        <div style={styles.videoContainer}>
          <iframe
            width="100%"
            height="315"
            src={`https://www.youtube.com/embed/${currentVideo}?autoplay=0`}
            title="Daily ASMR Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={styles.video}
          ></iframe>
        </div>

        <div style={styles.infoBox}>
          <p style={styles.infoText}>📅 New video daily at 1:00 PM</p>
          <p style={styles.countdown}>Next video in: {timeUntilNext}</p>
        </div>

        {notificationPermission !== 'granted' && (
          <button onClick={requestNotificationPermission} style={styles.notificationButton}>
            🔔 Enable Notifications
          </button>
        )}

        {notificationPermission === 'granted' && (
          <p style={styles.notificationEnabled}>✅ Notifications enabled</p>
        )}

        <p style={styles.footer}>
          Come back daily for a new satisfying experience
        </p>
      </div>
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '40px',
    maxWidth: '700px',
    width: '100%',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '10px',
  },
  subtitle: {
    textAlign: 'center',
    color: '#666',
    marginBottom: '30px',
    fontSize: '1.1rem',
  },
  videoContainer: {
    position: 'relative',
    width: '100%',
    paddingBottom: '56.25%',
    marginBottom: '30px',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    borderRadius: '12px',
  },
  infoBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    padding: '20px',
    marginBottom: '20px',
  },
  infoText: {
    textAlign: 'center',
    fontSize: '1.1rem',
    color: '#333',
    marginBottom: '10px',
  },
  countdown: {
    textAlign: 'center',
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  notificationButton: {
    width: '100%',
    padding: '15px',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'white',
    backgroundColor: '#667eea',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
    marginBottom: '10px',
  },
  notificationEnabled: {
    textAlign: 'center',
    color: '#28a745',
    fontSize: '1.1rem',
    marginBottom: '10px',
  },
  footer: {
    textAlign: 'center',
    color: '#999',
    fontSize: '0.9rem',
    marginTop: '20px',
  },
}
