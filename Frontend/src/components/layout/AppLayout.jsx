import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const defaultAvatar =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsZu7627RHnJ-PMBEN8hHXvOcevWPw2ve6ew&s'

function AppLayout({ children, nav, className = '' }) {
  const { profile, user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleClick = (event) => {
      if (!menuRef.current) return
      if (!menuRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const displayName =
    profile?.fullName || user?.fullName || user?.email || 'Thành viên'
  const avatarUrl = profile?.avatar || user?.avatar || defaultAvatar

  const year = new Date().getFullYear()

  return (
    <div className={`app-layout ${className}`.trim()}>
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-brand">
            <p className="app-brand__eyebrow">Gia dụng An Tâm</p>
            <h1 className="app-brand__title">Cửa hàng thành viên</h1>
          </div>
          <div className="app-nav">
            <Link className="app-nav__link" to="/home">
              Trang chủ
            </Link>
            <Link className="app-nav__link" to="/products">
              Sản phẩm
            </Link>
            {nav}
          </div>
          <div className="app-actions" ref={menuRef}>
            <button
              className="app-user"
              type="button"
              onClick={() => setOpen((prev) => !prev)}
            >
              <span className="app-user__avatar">
                <img src={avatarUrl} alt="User avatar" />
              </span>
              <span className="app-user__name">{displayName}</span>
              <span className={`app-user__chevron ${open ? 'is-open' : ''}`}>
                ▾
              </span>
            </button>
            {open ? (
              <div className="app-menu">
                <Link className="app-menu__item" to="/profile">
                  Hồ sơ
                </Link>
              </div>
            ) : null}
            <button className="app-logout" type="button" onClick={logout}>
              Đăng xuất
            </button>
          </div>
        </div>
      </header>
      <main className="app-content">{children}</main>
      <footer className="app-footer">
        <div className="app-footer__inner">
          <p>Câu lạc bộ Gia dụng An Tâm</p>
          <p>Ưu đãi thành viên • Giao nhanh • Hỗ trợ 24/7</p>
          <p>© {year} Gia dụng An Tâm. Mọi quyền được bảo lưu.</p>
        </div>
      </footer>
    </div>
  )
}

export default AppLayout
