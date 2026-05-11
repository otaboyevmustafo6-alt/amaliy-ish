/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import TripPlan from './pages/TripPlan';
import TripDetails from './pages/TripDetails';
import SavedTrips from './pages/SavedTrips';
import { TripProvider } from './context/TripContext';

export default function App() {
  return (
    <TripProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/plan" element={<TripPlan />} />
            <Route path="/trip/:id" element={<TripDetails />} />
            <Route path="/saved" element={<SavedTrips />} />
          </Routes>
        </Layout>
      </Router>
    </TripProvider>
  );
}

