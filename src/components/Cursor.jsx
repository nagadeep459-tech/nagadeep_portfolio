import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current

    const onMouseMove = (e) => {
      cursor.style.left = e.clientX + 'px'
      cursor.style.top = e.clientY + 'px'
      follower.style.left = e.clientX + 'px'
      follower.style.top = e.clientY + 'px'
    }

    const onMouseEnterLink = () => {
      cursor.style.width = '20px'
      cursor.style.height = '20px'
      follower.style.width = '56px'
      follower.style.height = '56px'
    }

    const onMouseLeaveLink = () => {
      cursor.style.width = '12px'
      cursor.style.height = '12px'
      follower.style.width = '36px'
      follower.style.height = '36px'
    }

    document.addEventListener('mousemove', onMouseMove)

    const addLinkListeners = () => {
      document.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('mouseenter', onMouseEnterLink)
        el.addEventListener('mouseleave', onMouseLeaveLink)
      })
    }

    addLinkListeners()
    // Re-attach on DOM changes (page navigation)
    const observer = new MutationObserver(addLinkListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} style={styles.cursor} />
      <div ref={followerRef} style={styles.follower} />
    </>
  )
}

const styles = {
  cursor: {
    position: 'fixed',
    width: '12px',
    height: '12px',
    background: '#4fffb0',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9999,
    transform: 'translate(-50%, -50%)',
    transition: 'width 0.2s, height 0.2s, background 0.2s',
    mixBlendMode: 'exclusion',
    top: 0,
    left: 0,
  },
  follower: {
    position: 'fixed',
    width: '36px',
    height: '36px',
    border: '1.5px solid #4fffb0',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9998,
    transform: 'translate(-50%, -50%)',
    transition: 'left 0.15s ease, top 0.15s ease, width 0.3s, height 0.3s',
    opacity: 0.5,
    top: 0,
    left: 0,
  },
}
