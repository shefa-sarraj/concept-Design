import { lazy, Suspense } from 'react';
import App from './App';

// /admin is the studio's admin page. It is loaded only there, so visitors never download it.
const Admin = lazy(() => import('./admin/Admin'));

export default function Root() {
  if (!/^\/admin\/?$/.test(window.location.pathname)) return <App />;
  return (
    <Suspense fallback={null}>
      <Admin />
    </Suspense>
  );
}
