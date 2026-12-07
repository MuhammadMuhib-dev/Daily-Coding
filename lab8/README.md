# Lab 8 - React Router

## Run
    npm install
    npm run dev

## Structure
- src/App.jsx                      -> routes (Q1), lazy About + Suspense (Q3)
- src/components/Navbar.jsx        -> NavLink navigation bar (Q1)
- src/components/PrivateRoute.jsx  -> protected route wrapper (Q2)
- src/context/AuthContext.jsx      -> login/logout state (React state + localStorage)
- src/pages/                       -> Home, About, Products, Login, Dashboard, NotFound

## Verify lazy loading (Q3)
Open DevTools -> Network -> JS. Reload on "/" - About-*.js is NOT loaded.
Click "About" - About-*.js chunk is downloaded on demand.

## Verify protected route (Q2)
Visit /dashboard while logged out -> redirected to /login. Login -> dashboard opens.
