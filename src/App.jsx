import { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import { RoutePage } from './app/RoutePage';
import { EditorBridge } from './features/storefront/EditorBridge';
import { fetchStorefrontThunk } from './features/storefront/storefrontSlice';
import { Layout } from './components/layout/Layout';
import { ErrorBoundary } from './components/ui/ErrorBoundary';

export default function App() {
  useEffect(() => {
    store.dispatch(fetchStorefrontThunk());
  }, []);

  return (
    <Provider store={store}>
      {/* useTransitions={false} keeps router location updates synchronous so
          View Transition commits can capture the new route in one paint. */}
      <BrowserRouter useTransitions={false}>
        <EditorBridge />
        <ErrorBoundary>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<RoutePage key="home" routeKey="home" />} />
              <Route path="menu" element={<RoutePage key="menu" routeKey="menu" />} />
              <Route path="offers" element={<RoutePage key="offers" routeKey="offers" />} />
              <Route path="cart" element={<RoutePage key="cart" routeKey="cart" />} />
              <Route path="checkout" element={<RoutePage key="checkout" routeKey="checkout" />} />
              <Route
                path="order-confirmation"
                element={<RoutePage key="confirmation" routeKey="confirmation" />}
              />
              <Route path="about" element={<RoutePage key="about" routeKey="about" />} />
              <Route path="contact" element={<RoutePage key="contact" routeKey="contact" />} />
              <Route path="account" element={<RoutePage key="account" routeKey="account" />} />
              <Route path="*" element={<RoutePage key="notFound" routeKey="notFound" />} />
            </Route>
          </Routes>
        </ErrorBoundary>
      </BrowserRouter>
    </Provider>
  );
}
